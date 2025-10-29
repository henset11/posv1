<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductStockRequest;
use App\Models\Product;
use App\Models\StockProduct;
use App\Models\StockTotal;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductStockController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $productStocks = StockProduct::with(['product', 'supplier'])
            ->when($request->q, function ($query) use ($request) {
                $query->whereHas('supplier', function ($q) use ($request) {
                    $q->where('name', 'like', '%' . $request->q . '%');
                });
            })
            ->latest()
            ->paginate(10);

        $suppliers = Supplier::all();

        $productStocks->appends(['q' => $request->q]);

        return inertia('Admin/ProductStocks/Index', compact('productStocks', 'suppliers'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $products = Product::all();
        $suppliers = Supplier::all();

        return inertia('Admin/ProductStocks/Create', compact('products', 'suppliers'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductStockRequest $request)
    {
        DB::beginTransaction();

        try {
            $stockProduct = StockProduct::create($request->validated());

            $stockTotal = StockTotal::firstOrCreate(
                ['product_id' => $stockProduct->product_id],
                ['total_stock' => 0],
            );

            $stockTotal->total_stock += $stockProduct->stock_quantity;
            $stockTotal->save();

            DB::commit();

            return redirect()->route('admin.stocks.index')->with('success', 'Product stock created successfully');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->route('admin.stocks.index')->with('error', 'Product stock creation failed');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(StockProduct $stock)
    {
        DB::beginTransaction();

        try {
            $stockTotal = StockTotal::where('product_id', $stock->product_id)->first();

            if($stockTotal) {
                $stockTotal->total_stock -= $stock->stock_quantity;

                if($stockTotal->total_stock < 0) {
                    $stockTotal->total_stock = 0;
                }

                $stockTotal->save();
            }

            $stock->delete();

            DB::commit();

            return redirect()->route('admin.stocks.index')->with('success', 'Product stock deleted successfully');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->route('admin.stocks.index')->with('error', 'Product stock deletion failed');
        }
    }
}

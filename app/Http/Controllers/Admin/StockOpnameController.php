<?php

namespace App\Http\Controllers\Admin;

use App\Exports\StockOpnamesExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\StockOpnameRequest;
use App\Models\Product;
use App\Models\StockOpname;
use App\Models\StockTotal;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class StockOpnameController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $stockOpnames = StockOpname::latest()->paginate(10);

        return inertia('Admin/StockOpnames/Index', compact('stockOpnames'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $products = Product::all();

        return inertia('Admin/StockOpnames/Create', compact('products'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StockOpnameRequest $request)
    {
        $validatedData = $request->validated();

        $opnameDate = Carbon::parse($validatedData['opname_date'])->format('Y-m-d');

        $stockOpname = StockOpname::create([
            'opname_date' => $opnameDate,
            'status' => 'pending',
        ]);

        foreach($validatedData['products'] as $productData) {
            $stockTotal = StockTotal::where('product_id', $productData['product_id'])->first();

            if(!$stockTotal) {
                $productName = Product::find($productData['product_id'])?->name ?? 'Product tidak ditemukan';

                return redirect()->back()->withErrors([
                    'products' => "Stok untuk produk {$productName} tidak ditemukan"]);
            }

            $quantityDifference = $productData['physical_quantity'] - $stockTotal->total_stock;

            $stockOpname->details()->create([
                'product_id' => $productData['product_id'],
                'stock_total_id' => $stockTotal->id,
                'physical_quantity' => $productData['physical_quantity'],
                'quantity_difference' => $quantityDifference,
            ]);
        }

        return redirect()->route('admin.stock-opnames.index')->with('success', 'Stock opname created successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(StockOpname $stockOpname)
    {
        $stockOpname->load('details.product', 'details.stockTotal');

        return inertia('Admin/StockOpnames/Show', compact('stockOpname'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $stockOpname = StockOpname::with(['details.product', 'details.stockTotal'])->findOrFail($id);

        $products = Product::all();

        return inertia('Admin/StockOpnames/Edit', compact('stockOpname', 'products'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StockOpnameRequest $request, StockOpname $stockOpname)
    {
        $validatedData = $request->validated();

        $opnameDate = Carbon::parse($validatedData['opname_date'])->format('Y-m-d');

        $stockOpname->update([
            'opname_date' => $opnameDate,
            'status' => $validatedData['status'],
        ]);

        $stockOpname->details()->delete();

        foreach($validatedData['products'] as $productData) {
            $stockTotal = StockTotal::where('product_id', $productData['product_id'])->first();

            if(!$stockTotal) {
                return redirect()->back()->withErrors([
                    'products' => "Stok produk dengan ID {$productData['product_id']} tidak ditemukan",
                ]);
            }

            $quantityDifference = $productData['physical_quantity'] - $stockTotal->total_stock;

            $stockOpname->details()->create([
                'product_id' => $productData['product_id'],
                'stock_total_id' => $stockTotal->id,
                'physical_quantity' => $productData['physical_quantity'],
                'quantity_difference' => $quantityDifference,
            ]);
        }

        return redirect()->route('admin.stock-opnames.index')->with('success', 'Stock opname updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function export(StockOpname $stockOpname)
    {
        $stockOpname->load('details.product', 'details.stockTotal');

        return Excel::download(new StockOpnamesExport($stockOpname), 'stock-opnames-'.$stockOpname->id.'.xlsx');
    }
}

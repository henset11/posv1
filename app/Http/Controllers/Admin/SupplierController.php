<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SupplierRequest;
use App\Models\City;
use App\Models\Province;
use App\Models\Supplier;
use Illuminate\Http\Request;

class SupplierController extends Controller
{
    public function index(Request $request)
    {
        $suppliers = Supplier::when($request->q, function ($query) use ($request) {
            $query->where('name', 'like', '%' . $request->q . '%');
        })->latest()->paginate(10);

        $suppliers->appends(['q' => $request->q]);

        return inertia('Admin/Suppliers/Index', compact('suppliers'));
    }

    public function create()
    {
        $provinces = Province::all();

        $cities = [];

        return inertia('Admin/Suppliers/Create', compact('provinces', 'cities'));
    }

    public function store(SupplierRequest $request)
    {
        Supplier::create($request->validated());

        return redirect()->route('admin.suppliers.index')->with('success', 'Supplier created successfully');
    }

    public function edit(Supplier $supplier)
    {
        $provinces = Province::all();

        $cities = City::where('province_id', $supplier->province_id)->get();

        return inertia('Admin/Suppliers/Edit', compact('supplier', 'provinces', 'cities'));
    }

    public function update(SupplierRequest $request, Supplier $supplier)
    {
        $supplier->update($request->validated());

        return redirect()->route('admin.suppliers.index')->with('success', 'Supplier updated successfully');
    }

    public function destroy(Supplier $supplier)
    {
        $supplier->delete();

        return redirect()->route('admin.suppliers.index')->with('success', 'Supplier deleted successfully');
    }

    public function getCitiesByProvince($provinceId)
    {
        $cities = City::where('province_id', $provinceId)->get();

        return response()->json($cities);
    }
}

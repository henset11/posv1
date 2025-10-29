<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\UnitController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\SupplierController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\StockOpnameController;
use App\Http\Controllers\Admin\TransactionController;
use App\Http\Controllers\Admin\ProductStockController;

Route::redirect('/login', '/');

Route::middleware('guest')->group(function () {
    Route::get('/', [LoginController::class, 'index'])->name('login');
    Route::post('/login', [LoginController::class, 'store'])->name('login.store');
});

Route::middleware('auth')->post('/logout', [LogoutController::class, '__invoke'])->name('logout');

Route::prefix('admin')->middleware(['auth', 'role:admin'])->name('admin.')->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard')->middleware('permission:dashboard.index');

    Route::get('roles', [RoleController::class, 'index'])->name('roles.index')->middleware('permission:roles.index');
    Route::get('roles/create', [RoleController::class, 'create'])->name('roles.create')->middleware('permission:roles.create');
    Route::post('roles', [RoleController::class, 'store'])->name('roles.store')->middleware('permission:roles.create');
    Route::get('roles/{role}/edit', [RoleController::class, 'edit'])->name('roles.edit')->middleware('permission:roles.edit');
    Route::put('roles/{role}', [RoleController::class, 'update'])->name('roles.update')->middleware('permission:roles.edit');
    Route::delete('roles/{role}', [RoleController::class, 'destroy'])->name('roles.destroy')->middleware('permission:roles.delete');

    Route::get('users', [UserController::class, 'index'])->name('users.index')->middleware('permission:users.index');
    Route::get('users/create', [UserController::class, 'create'])->name('users.create')->middleware('permission:users.create');
    Route::post('users', [UserController::class, 'store'])->name('users.store')->middleware('permission:users.create');
    Route::get('users/{user}/edit', [UserController::class, 'edit'])->name('users.edit')->middleware('permission:users.edit');
    Route::put('users/{user}', [UserController::class, 'update'])->name('users.update')->middleware('permission:users.edit');
    Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy')->middleware('permission:users.delete');

    Route::get('suppliers', [SupplierController::class, 'index'])->name('suppliers.index')->middleware('permission:suppliers.index');
    Route::get('suppliers/create', [SupplierController::class, 'create'])->name('suppliers.create')->middleware('permission:suppliers.create');
    Route::post('suppliers', [SupplierController::class, 'store'])->name('suppliers.store')->middleware('permission:suppliers.create');
    Route::get('suppliers/{supplier}/edit', [SupplierController::class, 'edit'])->name('suppliers.edit')->middleware('permission:suppliers.edit');
    Route::put('suppliers/{supplier}', [SupplierController::class, 'update'])->name('suppliers.update')->middleware('permission:suppliers.edit');
    Route::delete('suppliers/{supplier}', [SupplierController::class, 'destroy'])->name('suppliers.destroy')->middleware('permission:suppliers.delete');
    Route::get('get-cities/{province_id}', [SupplierController::class, 'getCitiesByProvince'])->name('suppliers.getcities');

    Route::get('customers', [CustomerController::class, 'index'])->name('customers.index')->middleware('permission:customers.index');
    Route::get('customers/create', [CustomerController::class, 'create'])->name('customers.create')->middleware('permission:customers.create');
    Route::post('customers', [CustomerController::class, 'store'])->name('customers.store')->middleware('permission:customers.create');
    Route::get('customers/{customer}/edit', [CustomerController::class, 'edit'])->name('customers.edit')->middleware('permission:customers.edit');
    Route::put('customers/{customer}', [CustomerController::class, 'update'])->name('customers.update')->middleware('permission:customers.edit');
    Route::delete('customers/{customer}', [CustomerController::class, 'destroy'])->name('customers.destroy')->middleware('permission:customers.delete');

    Route::get('categories', [CategoryController::class, 'index'])->name('categories.index')->middleware('permission:categories.index');
    Route::get('categories/create', [CategoryController::class, 'create'])->name('categories.create')->middleware('permission:categories.create');
    Route::post('categories', [CategoryController::class, 'store'])->name('categories.store')->middleware('permission:categories.create');
    Route::get('categories/{category}/edit', [CategoryController::class, 'edit'])->name('categories.edit')->middleware('permission:categories.edit');
    Route::put('categories/{category}', [CategoryController::class, 'update'])->name('categories.update')->middleware('permission:categories.edit');
    Route::delete('categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy')->middleware('permission:categories.delete');

    Route::get('units', [UnitController::class, 'index'])->name('units.index')->middleware('permission:units.index');
    Route::get('units/create', [UnitController::class, 'create'])->name('units.create')->middleware('permission:units.create');
    Route::post('units', [UnitController::class, 'store'])->name('units.store')->middleware('permission:units.create');
    Route::get('units/{unit}/edit', [UnitController::class, 'edit'])->name('units.edit')->middleware('permission:units.edit');
    Route::put('units/{unit}', [UnitController::class, 'update'])->name('units.update')->middleware('permission:units.edit');
    Route::delete('units/{unit}', [UnitController::class, 'destroy'])->name('units.destroy')->middleware('permission:units.delete');

    Route::get('products', [ProductController::class, 'index'])->name('products.index')->middleware('permission:products.index');
    Route::get('products/create', [ProductController::class, 'create'])->name('products.create')->middleware('permission:products.create');
    Route::post('products', [ProductController::class, 'store'])->name('products.store')->middleware('permission:products.create');
    Route::get('products/{product}/edit', [ProductController::class, 'edit'])->name('products.edit')->middleware('permission:products.edit');
    Route::put('products/{product}', [ProductController::class, 'update'])->name('products.update')->middleware('permission:products.edit');
    Route::delete('products/{product}', [ProductController::class, 'destroy'])->name('products.destroy')->middleware('permission:products.delete');

    Route::get('stocks', [ProductStockController::class, 'index'])->name('stocks.index')->middleware('permission:stocks.index');
    Route::get('stocks/create', [ProductStockController::class, 'create'])->name('stocks.create')->middleware('permission:stocks.create');
    Route::post('stocks', [ProductStockController::class, 'store'])->name('stocks.store')->middleware('permission:stocks.create');
    Route::delete('stocks/{stock}', [ProductStockController::class, 'destroy'])->name('stocks.destroy')->middleware('permission:stocks.delete');

    Route::prefix('sales')->name('sales.')->middleware('permission:transaction.index')->group(function () {
        Route::get('/', [TransactionController::class, 'index'])->name('index');
        Route::post('/add-product', [TransactionController::class, 'addProductToCart'])->name('add-product');
        Route::delete('/delete-from-cart/{id}', [TransactionController::class, 'deleteFromCart'])->name('delete-from-cart');
        Route::post('/process-payment', [TransactionController::class, 'processPayment'])->name('process-payment');
        Route::post('/get-snap-token', [TransactionController::class, 'getSnapToken'])->name('get-snap-token');
    });

    Route::prefix('report')->name('report.')->middleware('permission:reports.index')->group(function () {
        Route::get('/', [ReportController::class, 'index'])->name('index');
        Route::get('/generate', [ReportController::class, 'generate'])->name('generate');
    });

    Route::get('stock-opnames', [StockOpnameController::class, 'index'])->name('stock-opnames.index')->middleware('permission:stock-opnames.index');
    Route::get('stock-opnames/create', [StockOpnameController::class, 'create'])->name('stock-opnames.create')->middleware('permission:stock-opnames.create');
    Route::post('stock-opnames', [StockOpnameController::class, 'store'])->name('stock-opnames.store')->middleware('permission:stock-opnames.create');
    Route::get('stock-opnames/{stockOpname}/edit', [StockOpnameController::class, 'edit'])->name('stock-opnames.edit')->middleware('permission:stock-opnames.edit');
    Route::put('stock-opnames/{stockOpname}', [StockOpnameController::class, 'update'])->name('stock-opnames.update')->middleware('permission:stock-opnames.edit');
    Route::get('stock-opnames/{stockOpname}', [StockOpnameController::class, 'show'])->name('stock-opnames.show')->middleware('permission:stock-opnames.show');
    Route::get('stock-opnames/{stockOpname}/export', [StockOpnameController::class, 'export'])->name('stock-opnames.export')->middleware('permission:stock-opnames.show');
});

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Category;
use App\Models\Customer;
use App\Models\Product;
use App\Models\StockTotal;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Midtrans\Config;
use Midtrans\Snap;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $userId = Auth::id();

        $orderId = $request->input('order_id');
        $statusCode = $request->input('status_code');
        $transactionStatus = $request->input('transaction_status');

        if ($orderId && $statusCode && $transactionStatus) {
            $transaction = Transaction::where('invoice', $orderId)->first();

            if($transaction) {
                if($statusCode === 200 && $transactionStatus === 'settlement') {
                    $transaction->status = 'success';
                } elseif ($transactionStatus === 'pending') {
                    $transaction->status = 'pending';
                } elseif ($transactionStatus === 'failed') {
                    $transaction->status = 'failed';
                }
                $transaction->save();
            }

            return redirect()->route('admin.sales.index');
        }

        $customers = Customer::all();
        $products = Product::all();
        $categories = Category::all();

        $carts = Cart::with('product')
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'name' => $item->product->name,
                    'quantity' => $item->quantity,
                    'total_price' => $item->total_price,
                    'selling_price' => $item->product->selling_price,
                ];
            });

        $payment_link_url = $request->input('payment_link_url', null);

        return inertia('Admin/Transactions/Index', compact('carts', 'customers', 'products', 'categories', 'payment_link_url'));
    }

    public function addProductToCart(Request $request)
    {
        $validatedData = $request->validate([
            'customer_id' => ['nullable', 'exists:customers,id'],
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
            'total_price' => ['required', 'numeric', 'min:1000'],
        ]);

        $userId = Auth::id();
        $customerId = $validatedData['customer_id'] ?? null;

        if(!$userId) {
            return redirect()->route('login');
        }

        $productStock = StockTotal::where('product_id', $validatedData['product_id'])->value('total_stock');
        if($productStock === 0) {
            return redirect()->back()->withErrors(['quantity' => 'Stok produk masih 0.']);
        }

        $cartQuantity = Cart::where('user_id', $userId)
            ->where('product_id', $validatedData['product_id'])
            ->sum('quantity');
        $newQuantity = $cartQuantity + $validatedData['quantity'];

        if($newQuantity > $productStock) {
            return redirect()->back()->withErrors(['quantity' => 'Kuantitas melebihi stok yang tersedia. Stok saat ini: ' . $productStock]);
        }

        $cartItem = Cart::where('user_id', $userId)
            ->where('product_id', $validatedData['product_id'])
            ->first();

        if($cartItem) {
            if($customerId && $cartItem->customer_id !== $customerId) {
                $cartItem->customer_id = $customerId;
            }
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price += $validatedData['total_price'];
            $cartItem->save();
        } else {
            Cart::create([
                'user_id' => $userId,
                'customer_id' => $customerId,
                'product_id' => $validatedData['product_id'],
                'quantity' => $validatedData['quantity'],
                'total_price' => $validatedData['total_price'],
            ]);
        }

        return redirect()->back();
    }

    public function processPayment(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => ['nullable', 'exists:customers,id'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'cash' => ['nullable', 'numeric', 'min:0'],
            'change' => ['nullable', 'numeric', 'min:0'],
            'cart_items' => ['required', 'array'],
            'cart_items.*.product_id' => ['required', 'exists:products,id'],
            'cart_items.*.quantity' => ['required', 'integer', 'min:1'],
            'discount' => ['nullable', 'numeric', 'min:0'],
            'payment_method' => ['required', 'in:cash,online'],
        ]);

        $discount = $validated['discount'] ?? 0;
        $totalAmount = $validated['total_amount'];

        if($discount > $totalAmount) {
            return redirect()->back()->withErrors(['discount' => 'Diskon tidak boleh melebihi total belanja.']);
        }

        $snapToken = null;
        $userId = Auth::id();

        DB::transaction(function () use ($validated, $snapToken, $userId) {
            $transaction = Transaction::create([
                'customer_id' => $validated['customer_id'],
                'user_id' => $userId,
                'total_amount' => $validated['total_amount'],
                'cash' => $validated['payment_method'] === 'cash' ? $validated['cash'] : null,
                'change' => $validated['payment_method'] === 'cash' ? $validated['change'] : null,
                'discount' => $validated['discount'] ?? 0,
                'payment_method' => $validated['payment_method'],
                'status' => $validated['payment_method'] === 'online' ? 'pending' : 'success',
            ]);

            foreach($validated['cart_items'] as $item) {
                $product = Product::find($item['product_id']);
                $stockTotal = StockTotal::where('product_id', $product->id)->first();

                if(!$stockTotal || $stockTotal->total_stock < $item['quantity']) {
                    return redirect()->back()->withErrors([
                        'quantity' => "Stok produk untuk {$product->name} tidak mencukupi. Stok saat ini: " . ($stockTotal->total_stock ?? 0)
                    ]);
                }

                $stockTotal->total_stock -= $item['quantity'];
                $stockTotal->save();

                $transaction->transactionDetails()->create([
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'quantity' => $item['quantity'],
                    'subtotal' => $item['quantity'] * $product->selling_price,
                ]);
            }

            if ($validated['customer_id']) {
                Cart::where('user_id', $userId)
                    ->whereNull('customer_id')
                    ->update(['customer_id' => $validated['customer_id']]);

                Cart::where('customer_id', $validated['customer_id'])
                    ->where('user_id', $userId)
                    ->delete();
            } else {
                Cart::where('user_id', $userId)->delete();
            }

            if($validated['payment_method'] === 'online') {
                $snapToken = $this->createMidtransTransaction($transaction);
            }

        });

        if($validated['payment_method'] === 'online') {
            return redirect()->route('admin.sales.index', ['payment_link_url' => $snapToken]);
        }

        return redirect()->route('admin.sales.index');
    }

    protected function createMidtransTransaction($transaction)
    {
        Config::$serverKey = config('services.midtrans.server_key');
        Config::$isProduction = config('services.midtrans.is_production');
        Config::$isSanitized = true;
        Config::$is3ds = true;

        $amountAfterDiscount = $transaction->total_amount - $transaction->discount;

        $finalAmount = max(0, $amountAfterDiscount);

        $params = [
            'transaction_details' => [
                'order_id' => $transaction->invoice,
                'gross_amount' => $finalAmount,
            ],
            'customer_details' => [
                'first_name' => $transaction->customer->name ?? 'Guest',
                'email' => $transaction->customer->email ?? 'guest@example.com',
            ],
            'item_details' => $transaction->transactionDetails->map(function ($detail) {
                return [
                    'id' => $detail->product_id,
                    'price' => $detail->subtotal / $detail->quantity,
                    'quantity' => $detail->quantity,
                    'name' => $detail->product_name
                ];
            })->toArray(),
        ];

        if($transaction->discount > 0) {
            $params['item_details'][] = [
                'id' => 'DISCOUNT',
                'price' => -$transaction->discount,
                'quantity' => 1,
                'name' => 'Discount',
            ];
        }

        $params['callbacks'] = [
            'finish' => route('admin.sales.index'),
        ];

        $snapToken = Snap::getSnapToken($params);
        $transaction->update(['payment_link_url' => $snapToken]);

        return $snapToken;
    }

    public function deleteFromCart($id)
    {
        $cartItem = Cart::find($id);
        if ($cartItem) {
            $cartItem->delete();
            return redirect()->back();
        }
        return redirect()->back();
    }
}

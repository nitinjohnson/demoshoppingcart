<?php

namespace App\Http\Controllers;

use App\Mail\LowStockNotificationMultiple;
use App\Mail\OrderPlaced;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $user = Auth::user();
        
        if (!$user) {
            return redirect()->route('login');
        }

        $request->validate([
            'shipping_address' => 'required|string|max:1000',
            'notes' => 'nullable|string|max:1000',
            'payment_method' => 'required|in:cod',
        ]);

        $cartItems = CartItem::where('user_id', $user->id)
            ->with('product')
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['cart' => 'Your cart is empty']);
        }

        $subtotal = $cartItems->sum(function ($item) {
            return $item->product->price * $item->quantity;
        });
        $tax = $subtotal * 0.1;
        $total = $subtotal + $tax;
        foreach ($cartItems as $cartItem) {
            if ($cartItem->product->stock_quantity < $cartItem->quantity) {
                return back()->withErrors([
                    'stock' => "Insufficient stock for {$cartItem->product->name}. Available: {$cartItem->product->stock_quantity}, Requested: {$cartItem->quantity}"
                ]);
            }
        }

        DB::beginTransaction();
        try {
            $order = Order::create([
                'user_id' => $user->id,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
                'status' => 'pending',
                'shipping_address' => $request->shipping_address,
                'notes' => $request->notes,
            ]);

            $lowStockProducts = collect();

            foreach ($cartItems as $cartItem) {
                $originalStock = $cartItem->product->stock_quantity;
                
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $cartItem->product_id,
                    'quantity' => $cartItem->quantity,
                    'price' => $cartItem->product->price,
                    'subtotal' => $cartItem->product->price * $cartItem->quantity,
                ]);

                $cartItem->product->decrement('stock_quantity', $cartItem->quantity);
                $cartItem->product->refresh();
                
                if ($originalStock > $cartItem->product->minimum_stock && 
                    $cartItem->product->stock_quantity <= $cartItem->product->minimum_stock && 
                    $cartItem->product->stock_quantity > 0) {
                    $lowStockProducts->push($cartItem->product);
                }
            }

            CartItem::where('user_id', $user->id)->delete();

            DB::commit();

            try {
                Mail::to($user->email)->send(new OrderPlaced($order));
            } catch (\Exception $e) {
                \Log::error('Failed to send order email: ' . $e->getMessage());
            }

            if ($lowStockProducts->isNotEmpty()) {
                try {
                    $adminUsers = \App\Models\User::where('user_type', 1)->get();
                    
                    foreach ($adminUsers as $adminUser) {
                        Mail::to($adminUser->email)->send(new LowStockNotificationMultiple($lowStockProducts, $order->order_number));
                    }
                } catch (\Exception $e) {
                    \Log::error('Failed to send low stock notification email: ' . $e->getMessage());
                }
            }

            return redirect()->route('orders.success', $order->id)->with('success', 'Order placed successfully!');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Failed to place order. Please try again.']);
        }
    }

    public function success($orderId)
    {
        $order = Order::where('id', $orderId)
            ->where('user_id', Auth::id())
            ->with(['items.product'])
            ->firstOrFail();

        return Inertia::render('Shop/OrderSuccess', [
            'order' => $order,
        ]);
    }
}

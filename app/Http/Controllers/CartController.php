<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    public function index()
    {
        $cartItems = Auth::user()->cartItems()->with('product')->get();
        return response()->json($cartItems);
    }

    public function add(Request $request)
    {
        // Ensure user is authenticated
        if (!Auth::check()) {
            return response()->json([
                'message' => 'Please login to add items to cart'
            ], 401);
        }

        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1',
        ]);

        $product = Product::findOrFail($request->product_id);
        $quantityToAdd = $request->quantity ?? 1;
        
        // Check if item already exists in cart
        $existingCartItem = CartItem::where('user_id', Auth::id())
            ->where('product_id', $request->product_id)
            ->first();
        
        $newQuantity = $existingCartItem ? $existingCartItem->quantity + $quantityToAdd : $quantityToAdd;
        
        // Check if product has enough stock
        if ($product->stock_quantity < $newQuantity) {
            return response()->json([
                'message' => 'Insufficient stock available'
            ], 400);
        }

        $cartItem = CartItem::updateOrCreate(
            [
                'user_id' => Auth::id(),
                'product_id' => $request->product_id,
            ],
            [
                'quantity' => $newQuantity,
            ]
        );

        // Reload to get actual quantity with product
        $cartItem->load('product');

        return response()->json([
            'message' => 'Product added to cart successfully',
            'cartItem' => $cartItem
        ]);
    }

    public function update(Request $request, CartItem $cartItem)
    {
        // Ensure the cart item belongs to the authenticated user
        if ($cartItem->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        // Check if product has enough stock
        if ($cartItem->product->stock_quantity < $request->quantity) {
            return response()->json([
                'message' => 'Insufficient stock available'
            ], 400);
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return response()->json([
            'message' => 'Cart updated successfully',
            'cartItem' => $cartItem->load('product')
        ]);
    }

    public function remove(CartItem $cartItem)
    {
        // Ensure the cart item belongs to the authenticated user
        if ($cartItem->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $cartItem->delete();

        return response()->json([
            'message' => 'Product removed from cart successfully'
        ]);
    }

    public function clear()
    {
        Auth::user()->cartItems()->delete();

        return response()->json([
            'message' => 'Cart cleared successfully'
        ]);
    }
}

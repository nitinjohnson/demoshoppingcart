<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WishlistController extends Controller
{
    /**
     * Get user's wishlist items
     */
    public function index()
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $wishlistItems = Wishlist::where('user_id', $user->id)
            ->with('product')
            ->get();

        return response()->json($wishlistItems);
    }

    /**
     * Get wishlist count
     */
    public function count()
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['count' => 0]);
        }

        $count = Wishlist::where('user_id', $user->id)->count();

        return response()->json(['count' => $count]);
    }

    /**
     * Add product to wishlist
     */
    public function add(Request $request)
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['message' => 'Please login to add items to wishlist'], 401);
        }

        $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $wishlistItem = Wishlist::firstOrCreate([
            'user_id' => $user->id,
            'product_id' => $request->product_id,
        ]);

        return response()->json([
            'message' => 'Product added to wishlist',
            'wishlist' => $wishlistItem->load('product'),
        ]);
    }

    /**
     * Remove product from wishlist
     */
    public function remove($id)
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $wishlistItem = Wishlist::where('id', $id)
            ->where('user_id', $user->id)
            ->first();

        if (!$wishlistItem) {
            return response()->json(['message' => 'Wishlist item not found'], 404);
        }

        $wishlistItem->delete();

        return response()->json(['message' => 'Product removed from wishlist']);
    }

    /**
     * Remove product from wishlist by product_id
     */
    public function removeByProduct($productId)
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $wishlistItem = Wishlist::where('product_id', $productId)
            ->where('user_id', $user->id)
            ->first();

        if ($wishlistItem) {
            $wishlistItem->delete();
            return response()->json(['message' => 'Product removed from wishlist']);
        }

        return response()->json(['message' => 'Product not in wishlist'], 404);
    }
}

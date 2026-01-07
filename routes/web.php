<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\Api\WishlistController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Shop/IndexNew');
})->name('home');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Product routes
Route::get('/api/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/api/products/{product}', [ProductController::class, 'show'])->name('products.show');

// Category routes
Route::get('/category/{slug}', [ProductController::class, 'category'])->name('category.show');

// Cart and Checkout routes
Route::middleware('auth')->group(function () {
    Route::get('/cart', function () {
        return Inertia::render('Shop/Cart');
    })->name('cart.index');
    
    Route::get('/checkout', function () {
        return Inertia::render('Shop/Checkout');
    })->name('checkout.index');
    
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::get('/orders/success/{order}', [OrderController::class, 'success'])->name('orders.success');
});

// Cart routes (requires authentication)
Route::middleware('auth')->group(function () {
    Route::get('/api/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/api/cart/add', [CartController::class, 'add'])->name('cart.add');
    Route::put('/api/cart/{cartItem}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/api/cart/{cartItem}', [CartController::class, 'remove'])->name('cart.remove');
    Route::delete('/api/cart', [CartController::class, 'clear'])->name('cart.clear');
    
    // Wishlist routes
    Route::get('/api/wishlist', [WishlistController::class, 'index'])->name('wishlist.index');
    Route::get('/api/wishlist/count', [WishlistController::class, 'count'])->name('wishlist.count');
    Route::post('/api/wishlist/add', [WishlistController::class, 'add'])->name('wishlist.add');
    Route::delete('/api/wishlist/{id}', [WishlistController::class, 'remove'])->name('wishlist.remove');
    Route::delete('/api/wishlist/product/{productId}', [WishlistController::class, 'removeByProduct'])->name('wishlist.removeByProduct');
    
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

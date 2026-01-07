import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import ShopLayout from '@/Layouts/ShopLayout';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

export default function Index({ auth }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchProducts();
        if (auth.user) {
            fetchCart();
        }
    }, [auth.user]);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('/api/products');
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to load products',
            });
            setLoading(false);
        }
    };

    const fetchCart = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    const addToCart = async (productId) => {
        if (!auth.user) {
            Swal.fire({
                icon: 'warning',
                title: 'Login Required',
                text: 'Please login to add items to cart',
                showCancelButton: true,
                confirmButtonText: 'Login',
                cancelButtonText: 'Cancel',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = '/login';
                }
            });
            return;
        }

        try {
            await axios.post('/api/cart/add', { product_id: productId, quantity: 1 });
            fetchCart();
            // Dispatch event to update cart count in header
            window.dispatchEvent(new CustomEvent('cartUpdated'));
            toast.success('Product added to cart successfully!', {
                position: 'top-right',
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.message || 'Failed to add to cart',
            });
        }
    };

    const updateQuantity = async (cartItemId, newQuantity) => {
        if (newQuantity < 1) return;

        try {
            await axios.put(`/api/cart/${cartItemId}`, { quantity: newQuantity });
            fetchCart();
            // Dispatch event to update cart count in header
            window.dispatchEvent(new CustomEvent('cartUpdated'));
            Swal.fire({
                icon: 'success',
                title: 'Updated!',
                text: 'Cart updated successfully',
                timer: 1500,
                showConfirmButton: false,
            });
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.message || 'Failed to update cart',
            });
        }
    };

    const removeFromCart = async (cartItemId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'Remove this item from cart?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, remove it!',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axios.delete(`/api/cart/${cartItemId}`);
                    fetchCart();
                    // Dispatch event to update cart count in header
                    window.dispatchEvent(new CustomEvent('cartUpdated'));
                    Swal.fire({
                        icon: 'success',
                        title: 'Removed!',
                        text: 'Item removed from cart',
                        timer: 1500,
                        showConfirmButton: false,
                    });
                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Failed to remove item',
                    });
                }
            }
        });
    };

    const getCartQuantity = (productId) => {
        const item = cartItems.find((item) => item.product_id === productId);
        return item ? item.quantity : 0;
    };

    const getCartItemId = (productId) => {
        const item = cartItems.find((item) => item.product_id === productId);
        return item ? item.id : null;
    };

    return (
        <ShopLayout auth={auth}>
            <Head title="Shop - FreshCart" />

            {/* Hero Section */}
            <section className="mt-8">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-12 text-white">
                        <div className="max-w-2xl">
                            <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold mb-4">
                                Opening Sale Discount 50%
                            </span>
                            <h1 className="text-5xl font-bold mb-4">SuperMarket For Fresh Grocery</h1>
                            <p className="text-lg mb-6">
                                Introduced a new model for online grocery shopping and convenient home delivery.
                            </p>
                            <button className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 hover:bg-gray-900 px-6 py-3 rounded-lg font-semibold">
                                Shop Now
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="mt-12 pb-12">
                <div className="container mx-auto px-4">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
                        <p className="text-gray-600 mt-2">Browse our fresh products</p>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => {
                                const cartQuantity = getCartQuantity(product.id);
                                const cartItemId = getCartItemId(product.id);

                                return (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-lg border border-gray-300 overflow-hidden hover:shadow-lg transition-shadow duration-200"
                                    >
                                        <div className="p-4">
                                            <div className="text-center relative flex justify-center mb-4">
                                                <img
                                                    src={`/${product.image}`}
                                                    alt={product.name}
                                                    className="w-full h-48 object-cover rounded"
                                                    onError={(e) => {
                                                        e.target.src = '/assets/images/products/product-img-1.jpg';
                                                    }}
                                                />
                                            </div>
                                            <div className="flex flex-col gap-3">
                                                <div className="flex flex-col gap-2">
                                                    <h3 className="text-base font-semibold truncate">
                                                        {product.name}
                                                    </h3>
                                                    {product.description && (
                                                        <p className="text-sm text-gray-600 line-clamp-2">
                                                            {product.description}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        <span>In Stock: {product.stock_quantity}</span>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <div>
                                                        <span className="text-gray-900 font-semibold text-lg">
                                                            ${product.price}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        {cartQuantity === 0 ? (
                                                            <button
                                                                type="button"
                                                                onClick={() => addToCart(product.id)}
                                                                disabled={product.stock_quantity === 0}
                                                                className="btn inline-flex items-center gap-x-1 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 px-6 py-3 rounded-lg text-sm"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="h-4 w-4"
                                                                    fill="none"
                                                                    viewBox="0 0 24 24"
                                                                    stroke="currentColor"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth={3}
                                                                        d="M12 4v16m8-8H4"
                                                                    />
                                                                </svg>
                                                                <span>Add</span>
                                                            </button>
                                                        ) : (
                                                            <div className="flex items-center gap-2">
                                                                <button
                                                                    onClick={() =>
                                                                        updateQuantity(cartItemId, cartQuantity - 1)
                                                                    }
                                                                    className="w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center px-6 py-3"
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        className="h-4 w-4"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            strokeWidth={3}
                                                                            d="M20 12H4"
                                                                        />
                                                                    </svg>
                                                                </button>
                                                                <span className="font-semibold text-sm w-8 text-center">
                                                                    {cartQuantity}
                                                                </span>
                                                                <button
                                                                    onClick={() =>
                                                                        updateQuantity(cartItemId, cartQuantity + 1)
                                                                    }
                                                                    disabled={
                                                                        cartQuantity >= product.stock_quantity
                                                                    }
                                                                    className="w-8 h-8 rounded-lg bg-green-600 hover:bg-green-700 text-white flex items-center justify-center disabled:opacity-50"
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        className="h-4 w-4"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            strokeWidth={3}
                                                                            d="M12 4v16m8-8H4"
                                                                        />
                                                                    </svg>
                                                                </button>
                                                                <button
                                                                    onClick={() => removeFromCart(cartItemId)}
                                                                    className="ml-2 text-red-600 hover:text-red-700"
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        className="h-5 w-5"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            strokeWidth={2}
                                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                                        />
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {!loading && products.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-600">No products available</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Cart Summary (if user is logged in and has items) */}
            {auth.user && cartItems.length > 0 && (
                <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm">
                    <h3 className="font-semibold mb-2">Cart Summary</h3>
                    <div className="space-y-2">
                        {cartItems.slice(0, 3).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="truncate mr-2">{item.product.name}</span>
                                <span className="font-semibold">
                                    {item.quantity} x ${item.product.price}
                                </span>
                            </div>
                        ))}
                        {cartItems.length > 3 && (
                            <p className="text-xs text-gray-500">
                                +{cartItems.length - 3} more items
                            </p>
                        )}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between font-semibold">
                            <span>Total:</span>
                            <span className="text-green-600">
                                $
                                {cartItems
                                    .reduce(
                                        (sum, item) =>
                                            sum + parseFloat(item.product.price) * item.quantity,
                                        0
                                    )
                                    .toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </ShopLayout>
    );
}


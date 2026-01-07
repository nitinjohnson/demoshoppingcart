import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function Cart({ auth, settings, categories }) {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [subtotal, setSubtotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        if (auth.user) {
            fetchCart();
        } else {
            setLoading(false);
        }
    }, [auth.user]);

    useEffect(() => {
        calculateTotals();
    }, [cartItems]);

    const fetchCart = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching cart:', error);
            setLoading(false);
        }
    };

    const calculateTotals = () => {
        const sub = cartItems.reduce((sum, item) => {
            return sum + (parseFloat(item.product.price) * item.quantity);
        }, 0);
        const taxAmount = sub * 0.1; // 10% tax
        const totalAmount = sub + taxAmount;

        setSubtotal(sub);
        setTax(taxAmount);
        setTotal(totalAmount);
    };

    const updateQuantity = async (cartItemId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(cartItemId);
            return;
        }

        try {
            await axios.put(`/api/cart/${cartItemId}`, { quantity: newQuantity });
            await fetchCart();
            window.dispatchEvent(new CustomEvent('cartUpdated'));
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.message || 'Failed to update cart',
                confirmButtonColor: '#16a34a',
            });
        }
    };

    const removeFromCart = async (cartItemId) => {
        Swal.fire({
            title: 'Remove Item?',
            text: 'Are you sure you want to remove this item from cart?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, remove',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#d33',
            cancelButtonColor: '#16a34a',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axios.delete(`/api/cart/${cartItemId}`);
                    await fetchCart();
                    window.dispatchEvent(new CustomEvent('cartUpdated'));
                    Swal.fire({
                        icon: 'success',
                        title: 'Removed!',
                        text: 'Item removed from cart',
                        timer: 1500,
                        showConfirmButton: false,
                        confirmButtonColor: '#16a34a',
                    });
                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: error.response?.data?.message || 'Failed to remove item',
                        confirmButtonColor: '#16a34a',
                    });
                }
            }
        });
    };

    const proceedToCheckout = () => {
        if (cartItems.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Cart Empty',
                text: 'Please add items to cart before checkout',
                confirmButtonColor: '#16a34a',
            });
            return;
        }
        router.visit('/checkout');
    };

    if (!auth.user) {
        return (
            <FreshCartLayout auth={auth} settings={settings} categories={categories}>
                <Head title={`Cart - ${settings?.site_name || 'DemoShop'}`} />
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-md mx-auto text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h2>
                        <p className="text-gray-600 mb-6">You need to be logged in to view your cart.</p>
                        <Link
                            href="/login"
                            className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            </FreshCartLayout>
        );
    }

    if (loading) {
        return (
            <FreshCartLayout auth={auth} settings={settings} categories={categories}>
                <Head title={`Cart - ${settings?.site_name || 'DemoShop'}`} />
                <div className="container mx-auto px-4 py-12">
                    <div className="text-center">
                        <p className="text-gray-600">Loading cart...</p>
                    </div>
                </div>
            </FreshCartLayout>
        );
    }

    return (
        <FreshCartLayout auth={auth} settings={settings} categories={categories}>
            <Head title={`Cart - ${settings?.site_name || 'DemoShop'}`} />
            
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon icon-tabler icon-tabler-shopping-cart mx-auto mb-4 text-gray-400"
                            width="64"
                            height="64"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            fill="none"
                        >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M17 17h-11v-14h-2" />
                            <path d="M6 5l14 1l-1 7h-13" />
                        </svg>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                        <p className="text-gray-600 mb-6">Add some products to get started!</p>
                        <Link
                            href="/"
                            className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-20">Image</th>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Product</th>
                                                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">Quantity</th>
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">Subtotal</th>
                                                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-16"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {cartItems.map((item) => (
                                                <tr key={item.id} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3">
                                                        <img
                                                            src={item.product.image ? `/${item.product.image}` : '/assets/images/products/product-img-1.jpg'}
                                                            alt={item.product.name}
                                                            className="w-16 h-16 object-cover rounded"
                                                            onError={(e) => {
                                                                e.target.src = '/assets/images/products/product-img-1.jpg';
                                                            }}
                                                        />
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div>
                                                            <h3 className="text-sm font-semibold text-gray-900 mb-1">
                                                                {item.product.name}
                                                            </h3>
                                                            <p className="text-xs text-gray-600">
                                                                ${parseFloat(item.product.price).toFixed(2)} each
                                                            </p>
                                                            <p className="text-xs text-gray-500 mt-1">
                                                                Stock: {item.product.stock_quantity}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-700"
                                                                title="Decrease quantity"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="icon icon-tabler icon-tabler-minus"
                                                                    width="14"
                                                                    height="14"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth="2"
                                                                    stroke="currentColor"
                                                                    fill="none"
                                                                >
                                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                                    <path d="M5 12l14 0" />
                                                                </svg>
                                                            </button>
                                                            <span className="w-10 text-center font-semibold text-sm">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                disabled={item.quantity >= item.product.stock_quantity}
                                                                className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                                                title="Increase quantity"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="icon icon-tabler icon-tabler-plus"
                                                                    width="14"
                                                                    height="14"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth="2"
                                                                    stroke="currentColor"
                                                                    fill="none"
                                                                >
                                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                                    <path d="M12 5l0 14" />
                                                                    <path d="M5 12l14 0" />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="text-right">
                                                            <p className="text-sm font-bold text-gray-900">
                                                                ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex justify-center">
                                                            <button
                                                                onClick={() => removeFromCart(item.id)}
                                                                className="text-red-600 hover:text-red-700 p-1"
                                                                title="Remove item"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="icon icon-tabler icon-tabler-trash"
                                                                    width="18"
                                                                    height="18"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth="2"
                                                                    stroke="currentColor"
                                                                    fill="none"
                                                                >
                                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                                    <path d="M4 7l16 0" />
                                                                    <path d="M10 11l0 6" />
                                                                    <path d="M14 11l0 6" />
                                                                    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                                                                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-4">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
                                
                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax (10%)</span>
                                        <span>${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-3 mt-3">
                                        <div className="flex justify-between text-lg font-bold text-gray-900">
                                            <span>Total</span>
                                            <span>${total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 justify-between">
                                    <Link
                                        href="/"
                                        className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300 hover:bg-gray-100 px-4 py-2 text-sm font-semibold"
                                    >
                                        Continue Shopping
                                    </Link>
                                    <button
                                        onClick={proceedToCheckout}
                                        className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700 px-4 py-2 text-sm font-semibold"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </FreshCartLayout>
    );
}


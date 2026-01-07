import { useState, useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function Checkout({ auth, settings, categories }) {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [subtotal, setSubtotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [total, setTotal] = useState(0);

    const { data, setData, post, processing, errors } = useForm({
        shipping_address: '',
        notes: '',
        payment_method: 'cod',
    });

    useEffect(() => {
        if (auth.user) {
            fetchCart();
        } else {
            router.visit('/login');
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
            
            if (response.data.length === 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Cart Empty',
                    text: 'Your cart is empty. Please add items before checkout.',
                    confirmButtonColor: '#16a34a',
                }).then(() => {
                    router.visit('/cart');
                });
            }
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

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Cart Empty',
                text: 'Please add items to cart before placing order',
                confirmButtonColor: '#16a34a',
            });
            return;
        }

        if (!data.shipping_address.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Shipping Address Required',
                text: 'Please provide your shipping address',
                confirmButtonColor: '#16a34a',
            });
            return;
        }

        Swal.fire({
            title: 'Place Order?',
            text: 'Are you sure you want to place this order?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Place Order',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#16a34a',
            cancelButtonColor: '#6b7280',
        }).then((result) => {
            if (result.isConfirmed) {
                post('/orders');
            }
        });
    };

    if (!auth.user) {
        return null; // Will redirect to login
    }

    if (loading) {
        return (
            <FreshCartLayout auth={auth} settings={settings} categories={categories}>
                <Head title={`Checkout - ${settings?.site_name || 'DemoShop'}`} />
                <div className="container mx-auto px-4 py-12">
                    <div className="text-center">
                        <p className="text-gray-600">Loading...</p>
                    </div>
                </div>
            </FreshCartLayout>
        );
    }

    if (cartItems.length === 0) {
        return (
            <FreshCartLayout auth={auth} settings={settings} categories={categories}>
                <Head title={`Checkout - ${settings?.site_name || 'DemoShop'}`} />
                <div className="container mx-auto px-4 py-12">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                        <Link
                            href="/cart"
                            className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700"
                        >
                            Go to Cart
                        </Link>
                    </div>
                </div>
            </FreshCartLayout>
        );
    }

    return (
        <FreshCartLayout auth={auth} settings={settings} categories={categories}>
            <Head title={`Checkout - ${settings?.site_name || 'DemoShop'}`} />
            
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Checkout</h1>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            {/* Shipping Information */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Shipping Information</h2>
                                
                                <div className="mb-4">
                                    <label htmlFor="shipping_address" className="block text-sm font-medium text-gray-900 mb-2">
                                        Shipping Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="shipping_address"
                                        value={data.shipping_address}
                                        onChange={(e) => setData('shipping_address', e.target.value)}
                                        rows="4"
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                                        placeholder="Enter your complete shipping address"
                                        required
                                    />
                                    {errors.shipping_address && (
                                        <p className="mt-1 text-sm text-red-600">{errors.shipping_address}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="notes" className="block text-sm font-medium text-gray-900 mb-2">
                                        Order Notes (Optional)
                                    </label>
                                    <textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows="3"
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                                        placeholder="Any special instructions for delivery"
                                    />
                                    {errors.notes && (
                                        <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
                                    )}
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
                                
                                <div className="space-y-3">
                                    <label className="flex items-center p-4 border-2 border-green-600 rounded-lg cursor-pointer bg-green-50">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cod"
                                            checked={data.payment_method === 'cod'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="w-4 h-4 text-green-600 focus:ring-green-600"
                                        />
                                        <div className="ml-3">
                                            <span className="font-semibold text-gray-900">Cash on Delivery (COD)</span>
                                            <p className="text-sm text-gray-600">Pay when you receive your order</p>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 sticky top-4">
                                <h2 className="text-xl font-bold text-gray-900 mb-5">Order Summary</h2>
                                
                                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-1">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex gap-3 pb-3 border-b border-gray-200 last:border-0 last:pb-0">
                                            <img
                                                src={item.product.image ? `/${item.product.image}` : '/assets/images/products/product-img-1.jpg'}
                                                alt={item.product.name}
                                                className="w-16 h-16 object-cover rounded flex-shrink-0"
                                                onError={(e) => {
                                                    e.target.src = '/assets/images/products/product-img-1.jpg';
                                                }}
                                            />
                                            <div className="flex-grow min-w-0">
                                                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                                                    {item.product.name}
                                                </h3>
                                                <p className="text-xs text-gray-600 mb-1">
                                                    Qty: {item.quantity} × ${parseFloat(item.product.price).toFixed(2)}
                                                </p>
                                                <p className="text-sm font-bold text-gray-900">
                                                    ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-2.5 mb-5 pt-4 border-t border-gray-200">
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Tax (10%)</span>
                                        <span className="font-medium">${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-3 mt-2">
                                        <div className="flex justify-between text-base font-bold text-gray-900">
                                            <span>Total</span>
                                            <span className="text-green-600">${total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Link
                                        href="/cart"
                                        className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300 hover:bg-gray-100 px-4 py-2.5 text-sm font-semibold flex-1 justify-center"
                                    >
                                        Back to Cart
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700 px-4 py-2.5 text-sm font-semibold flex-1 justify-center disabled:opacity-50"
                                    >
                                        {processing ? 'Placing...' : 'Place Order'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </FreshCartLayout>
    );
}


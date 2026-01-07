import { Head, Link } from '@inertiajs/react';
import FreshCartLayout from '@/Layouts/FreshCartLayout';

export default function OrderSuccess({ auth, settings, categories, order }) {
    return (
        <FreshCartLayout auth={auth} settings={settings} categories={categories}>
            <Head title={`Order Success - ${settings?.site_name || 'DemoShop'}`} />
            
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="mb-6">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon icon-tabler icon-tabler-circle-check mx-auto text-green-600"
                            width="80"
                            height="80"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            fill="none"
                        >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                            <path d="M9 12l2 2l4 -4" />
                        </svg>
                    </div>
                    
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
                    <p className="text-lg text-gray-600 mb-6">
                        Thank you for your order. We've sent a confirmation email to <strong>{auth.user?.email}</strong>
                    </p>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6 text-left">
                        <div className="mb-4">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">Order Details</h2>
                            <div className="space-y-2 text-gray-600">
                                <p><strong>Order Number:</strong> <span className="text-gray-900">{order.order_number}</span></p>
                                <p><strong>Order Date:</strong> <span className="text-gray-900">{new Date(order.created_at).toLocaleString()}</span></p>
                                <p><strong>Total Amount:</strong> <span className="text-green-600 font-bold text-lg">${parseFloat(order.total).toFixed(2)}</span></p>
                                <p><strong>Payment Method:</strong> <span className="text-gray-900">Cash on Delivery (COD)</span></p>
                                <p><strong>Status:</strong> <span className="text-yellow-600 font-semibold capitalize">{order.status}</span></p>
                            </div>
                        </div>

                        {order.shipping_address && (
                            <div className="mb-4 pt-4 border-t border-gray-200">
                                <h3 className="font-semibold text-gray-900 mb-2">Shipping Address</h3>
                                <p className="text-gray-600 whitespace-pre-line">{order.shipping_address}</p>
                            </div>
                        )}

                        <div className="pt-4 border-t border-gray-200">
                            <h3 className="font-semibold text-gray-900 mb-3">Ordered Items</h3>
                            <div className="space-y-3">
                                {order.items?.map((item) => (
                                    <div key={item.id} className="flex gap-3 items-center">
                                        <img
                                            src={item.product?.image ? `/${item.product.image}` : '/assets/images/products/product-img-1.jpg'}
                                            alt={item.product?.name}
                                            className="w-16 h-16 object-cover rounded"
                                            onError={(e) => {
                                                e.target.src = '/assets/images/products/product-img-1.jpg';
                                            }}
                                        />
                                        <div className="flex-grow">
                                            <p className="font-semibold text-gray-900">{item.product?.name}</p>
                                            <p className="text-sm text-gray-600">
                                                Qty: {item.quantity} × ${parseFloat(item.price).toFixed(2)}
                                            </p>
                                        </div>
                                        <p className="font-bold text-gray-900">${parseFloat(item.subtotal).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <Link
                            href="/"
                            className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700"
                        >
                            Continue Shopping
                        </Link>
                        <Link
                            href="/profile"
                            className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300 hover:bg-gray-100"
                        >
                            View Orders
                        </Link>
                    </div>
                </div>
            </div>
        </FreshCartLayout>
    );
}


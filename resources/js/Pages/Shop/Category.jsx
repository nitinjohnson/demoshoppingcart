import { Head } from '@inertiajs/react';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

export default function Category({ auth, settings, categories, category, products: initialProducts, search: initialSearch }) {
    const [products, setProducts] = useState(initialProducts || []);
    const [cartItems, setCartItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState(initialSearch || '');

    useEffect(() => {
        if (auth.user) {
            fetchCart();
        }
    }, [auth.user]);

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
                confirmButtonColor: '#16a34a',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = '/login';
                }
            });
            return;
        }

        try {
            await axios.post('/api/cart/add', {
                product_id: productId,
                quantity: 1,
            });
            await fetchCart();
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
                text: error.response?.data?.message || 'Failed to add product to cart',
                confirmButtonColor: '#16a34a',
            });
        }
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
        <FreshCartLayout auth={auth} settings={settings} categories={categories}>
            <Head title={`${category.name} - ${settings?.site_name || 'DemoShop'}`} />

            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
                    {category.description && (
                        <p className="text-gray-600">{category.description}</p>
                    )}
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">No products found in this category.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => {
                            const cartQuantity = getCartQuantity(product.id);
                            const cartItemId = getCartItemId(product.id);

                            return (
                                <div
                                    key={product.id}
                                    className="relative rounded-lg border bg-white border-gray-300 card-product"
                                >
                                    <div className="flex-auto p-4">
                                        <div className="text-center relative flex justify-center">
                                            <img
                                                src={`/${product.image}`}
                                                alt={product.name}
                                                className="w-full h-auto"
                                                onError={(e) => {
                                                    e.target.src = '/assets/images/products/product-img-1.jpg';
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col gap-3 mt-3">
                                            <div>
                                                <h3 className="text-base font-semibold truncate">{product.name}</h3>
                                                {product.description && (
                                                    <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                                        {product.description}
                                                    </p>
                                                )}
                                                <div className="flex items-center text-sm text-gray-500 mt-2">
                                                    <span>In Stock: {product.stock_quantity}</span>
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <span className="text-lg font-bold text-gray-900">
                                                        ${parseFloat(product.price).toFixed(2)}
                                                    </span>
                                                </div>
                                                <div>
                                                    {cartQuantity > 0 ? (
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={() => {
                                                                    if (cartItemId) {
                                                                        axios
                                                                            .delete(`/api/cart/${cartItemId}`)
                                                                            .then(() => {
                                                                                fetchCart();
                                                                                // Dispatch event to update cart count in header
                                                                                window.dispatchEvent(new CustomEvent('cartUpdated'));
                                                                            });
                                                                    }
                                                                }}
                                                                className="bg-red-500 text-white px-6 py-3 rounded text-sm hover:bg-red-600"
                                                            >
                                                                Remove
                                                            </button>
                                                            <span className="text-sm font-semibold">Qty: {cartQuantity}</span>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            onClick={() => addToCart(product.id)}
                                                            disabled={product.stock_quantity === 0}
                                                            className={`px-6 py-3 rounded text-sm font-semibold ${
                                                                product.stock_quantity === 0
                                                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                                    : 'bg-green-600 text-white hover:bg-green-700'
                                                            }`}
                                                        >
                                                            {product.stock_quantity === 0 ? 'Out of Stock' : 'Add'}
                                                        </button>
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
            </div>
        </FreshCartLayout>
    );
}


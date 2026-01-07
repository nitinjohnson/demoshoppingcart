import { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import axios from 'axios';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function IndexNew({ auth, settings, categories }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const search = urlParams.get('search') || '';
        setSearchTerm(search);
        fetchProducts(search);
        if (auth.user) {
            fetchCart();
        }
    }, [auth.user]);

    const fetchProducts = async (search = '') => {
        try {
            const url = search ? `/api/products?search=${encodeURIComponent(search)}` : '/api/products';
            const response = await axios.get(url);
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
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
                confirmButtonColor: '#16a34a',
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
            cancelButtonColor: '#16a34a',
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

    const featuredCategories = [
        { name: 'Dairy, Bread & Eggs', image: '/assets/images/category/category-dairy-bread-eggs.jpg' },
        { name: 'Snack & Munchies', image: '/assets/images/category/category-snack-munchies.jpg' },
        { name: 'Bakery & Biscuits', image: '/assets/images/category/category-bakery-biscuits.jpg' },
        { name: 'Instant Food', image: '/assets/images/category/category-instant-food.jpg' },
        { name: 'Tea, Coffee & Drinks', image: '/assets/images/category/category-tea-coffee-drinks.jpg' },
        { name: 'Atta, Rice & Dal', image: '/assets/images/category/category-atta-rice-dal.jpg' },
        { name: 'Baby Care', image: '/assets/images/category/category-baby-care.jpg' },
        { name: 'Chicken, Meat & Fish', image: '/assets/images/category/category-chicken-meat-fish.jpg' },
        { name: 'Cleaning Essentials', image: '/assets/images/category/category-cleaning-essentials.jpg' },
        { name: 'Pet Care', image: '/assets/images/category/category-pet-care.jpg' },
    ];

    return (
        <FreshCartLayout auth={auth} settings={settings} categories={categories}>
            <Head title={`${settings?.site_name || 'DemoShop'} - Online Grocery Shopping`} />

            {/* Hero Slider */}
            <section className="mt-8">
                <div className="container">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={100}
                        slidesPerView={1}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        className="pb-8"
                    >
                        <SwiperSlide>
                            <div
                                className="rounded-lg relative overflow-hidden"
                                style={{
                                    background: 'url(/assets/images/slider/slider-2.jpg) no-repeat',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    minHeight: '500px',
                                }}
                            >
                                <div className="lg:py-32 p-12 lg:pl-12 xl:w-2/5 md:w-3/5 relative z-10">
                                    <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                                        Free Shipping - orders over $100
                                    </span>
                                    <div className="my-7 flex flex-col gap-2">
                                        <h2 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight">
                                            Free Shipping on<br />orders over <span className="text-green-600">$100</span>
                                        </h2>
                                        <p className="text-md font-light">
                                            Free Shipping to First-Time Customers Only, After promotions and discounts are applied.
                                        </p>
                                    </div>
                                    <a
                                        href="#products"
                                        className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 hover:bg-gray-900 hover:border-gray-900"
                                    >
                                        Shop Now
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                            stroke="currentColor"
                                            fill="none"
                                        >
                                            <path d="M5 12l14 0" />
                                            <path d="M13 18l6 -6" />
                                            <path d="M13 6l6 6" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div
                                className="rounded-lg relative overflow-hidden"
                                style={{
                                    background: 'url(/assets/images/slider/slide-1.jpg) no-repeat',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    minHeight: '500px',
                                }}
                            >
                                <div className="lg:py-32 p-12 lg:pl-12 xl:w-2/5 md:w-3/5 relative z-10">
                                    <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                                        Opening Sale Discount 50%
                                    </span>
                                    <div className="my-7 flex flex-col gap-2">
                                        <h1 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight">
                                            SuperMarket For Fresh Grocery
                                        </h1>
                                        <p className="text-md font-light">
                                            Introduced a new model for online grocery shopping and convenient home delivery.
                                        </p>
                                    </div>
                                    <a
                                        href="#products"
                                        className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 hover:bg-gray-900 hover:border-gray-900"
                                    >
                                        Shop Now
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                            stroke="currentColor"
                                            fill="none"
                                        >
                                            <path d="M5 12l14 0" />
                                            <path d="M13 18l6 -6" />
                                            <path d="M13 6l6 6" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="mt-8">
                <div className="container">
                    <div className="flex flex-wrap mb-4">
                        <div className="w-full">
                            <h2 className="text-lg font-semibold">Featured Categories</h2>
                        </div>
                    </div>
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={2}
                        autoplay={{ delay: 3000 }}
                        breakpoints={{
                            480: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 6 },
                        }}
                        className="py-4"
                    >
                        {featuredCategories.map((category, index) => (
                            <SwiperSlide key={index}>
                                <a href="#!">
                                    <div className="relative rounded-lg border bg-white border-gray-300 transition duration-75 hover:border-green-600 hover:shadow-md">
                                        <div className="py-8 text-center">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                className="mb-3 m-auto"
                                            />
                                            <div className="text-base">{category.name}</div>
                                        </div>
                                    </div>
                                </a>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {/* Banner Section */}
            <section className="my-8 relative z-10">
                <div className="container">
                    <div className="flex md:space-x-2 lg:space-x-6 flex-wrap md:flex-nowrap">
                        <div className="w-full md:w-1/2 mb-3">
                            <div
                                className="py-10 px-8 rounded-lg"
                                style={{
                                    background: 'url(/assets/images/banner/grocery-banner.png) no-repeat',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-col gap-1">
                                        <h2 className="font-bold text-xl">Fruits & Vegetables</h2>
                                        <p>
                                            Get Upto <span className="font-bold text-gray-800">30%</span> Off
                                        </p>
                                    </div>
                                    <div>
                                        <a
                                            href="#products"
                                            className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 hover:bg-gray-900"
                                        >
                                            Shop Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <div
                                className="py-10 px-8 rounded-lg"
                                style={{
                                    background: 'url(/assets/images/banner/grocery-banner-2.jpg) no-repeat',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-col gap-1">
                                        <h2 className="font-bold text-xl">Freshly Baked Buns</h2>
                                        <p>
                                            Get Upto <span className="font-bold text-gray-800">25%</span> Off
                                        </p>
                                    </div>
                                    <div>
                                        <a
                                            href="#products"
                                            className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 hover:bg-gray-900"
                                        >
                                            Shop Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Products */}
            <section id="products" className="lg:my-14 my-8">
                <div className="container">
                    <div className="flex flex-wrap mb-6">
                        <div className="w-full">
                            <h2 className="text-lg font-semibold">Popular Products</h2>
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                        </div>
                    ) : (
                        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:gap-4 xl:grid-cols-5">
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
                                                <a href="#!" className="text-decoration-none text-gray-500">
                                                    <small>Grocery</small>
                                                </a>
                                                <div className="flex flex-col gap-2">
                                                    <h3 className="text-base truncate">
                                                        <a href="#!">{product.name}</a>
                                                    </h3>
                                                    {product.description && (
                                                        <p className="text-sm text-gray-600 line-clamp-2">
                                                            {product.description}
                                                        </p>
                                                    )}
                                                    <div className="text-sm text-gray-500">
                                                        Stock: {product.stock_quantity}
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <div>
                                                        <span className="text-gray-900 font-semibold">${product.price}</span>
                                                    </div>
                                                    <div>
                                                        {cartQuantity === 0 ? (
                                                            <button
                                                                type="button"
                                                                onClick={() => addToCart(product.id)}
                                                                disabled={product.stock_quantity === 0}
                                                                className="btn inline-flex items-center gap-x-1 bg-green-600 text-white border-green-600 hover:bg-green-700 btn-sm disabled:opacity-50 px-6 py-2 rounded-lg"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    width="14"
                                                                    height="14"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth="3"
                                                                    stroke="currentColor"
                                                                    fill="none"
                                                                >
                                                                    <path d="M12 5l0 14" />
                                                                    <path d="M5 12l14 0" />
                                                                </svg>
                                                                <span>Add</span>
                                                            </button>
                                                        ) : (
                                                            <div className="flex items-center gap-2">
                                                                <button
                                                                    onClick={() =>
                                                                        updateQuantity(cartItemId, cartQuantity - 1)
                                                                    }
                                                                    className="w-10 h-10 rounded bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        width="12"
                                                                        height="12"
                                                                        viewBox="0 0 24 24"
                                                                        strokeWidth="3"
                                                                        stroke="currentColor"
                                                                        fill="none"
                                                                    >
                                                                        <path d="M20 12H4" />
                                                                    </svg>
                                                                </button>
                                                                <span className="text-sm font-semibold w-6 text-center">
                                                                    {cartQuantity}
                                                                </span>
                                                                <button
                                                                    onClick={() =>
                                                                        updateQuantity(cartItemId, cartQuantity + 1)
                                                                    }
                                                                    disabled={cartQuantity >= product.stock_quantity}
                                                                    className="w-10 h-10 rounded bg-green-600 hover:bg-green-700 text-white flex items-center justify-center disabled:opacity-50"
                                                                >
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        width="12"
                                                                        height="12"
                                                                        viewBox="0 0 24 24"
                                                                        strokeWidth="3"
                                                                        stroke="currentColor"
                                                                        fill="none"
                                                                    >
                                                                        <path d="M12 4v16m8-8H4" />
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
                </div>
            </section>

            {/* Cart Summary */}
            {auth.user && cartItems.length > 0 && (
                <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-xl p-4 max-w-sm z-50 border border-gray-200">
                    <h3 className="font-semibold mb-3 text-lg">Cart Summary</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                        {cartItems.slice(0, 5).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm py-2 border-b border-gray-100">
                                <span className="truncate mr-2 flex-1">{item.product.name}</span>
                                <span className="font-semibold whitespace-nowrap">
                                    {item.quantity} × ${item.product.price}
                                </span>
                            </div>
                        ))}
                        {cartItems.length > 5 && (
                            <p className="text-xs text-gray-500 text-center">+{cartItems.length - 5} more items</p>
                        )}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total:</span>
                            <span className="text-green-600">
                                $
                                {cartItems
                                    .reduce((sum, item) => sum + parseFloat(item.product.price) * item.quantity, 0)
                                    .toFixed(2)}
                            </span>
                        </div>
                        <button className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </FreshCartLayout>
    );
}


import { Link, router, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';

export default function FreshCartLayout({ children, auth, settings, categories: propCategories }) {
    const page = usePage();
    const sharedCategories = page.props.categories || [];
    const categories = propCategories || sharedCategories;
    
    const currentUrl = typeof window !== 'undefined' ? window.location.pathname : '';
    const currentComponent = page.component || '';
    const hideCategories = currentUrl === '/login' || currentUrl === '/register' || 
                           currentComponent.includes('Auth/Login') || 
                           currentComponent.includes('Auth/Register');
    
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [searchValue, setSearchValue] = useState('');
    const [showMoreMenu, setShowMoreMenu] = useState(false);
    
    const maxVisibleCategories = 5;
    const visibleCategories = categories?.length > 0 ? categories.slice(0, maxVisibleCategories) : [];
    const moreCategories = categories?.length > maxVisibleCategories ? categories.slice(maxVisibleCategories) : [];

    useEffect(() => {
        if (auth.user) {
            fetchCartCount();
            fetchWishlistCount();
        }
        
        const urlParams = new URLSearchParams(window.location.search);
        const search = urlParams.get('search') || '';
        setSearchValue(search);
    }, [auth.user]);

    useEffect(() => {
        const handleCartUpdate = () => {
            if (auth.user) {
                fetchCartCount();
            }
        };

        window.addEventListener('cartUpdated', handleCartUpdate);
        return () => window.removeEventListener('cartUpdated', handleCartUpdate);
    }, [auth.user]);

    const fetchCartCount = async () => {
        try {
            const response = await axios.get('/api/cart');
            const count = response.data.reduce((sum, item) => sum + item.quantity, 0);
            setCartCount(count);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    const fetchWishlistCount = async () => {
        try {
            const response = await axios.get('/api/wishlist/count');
            setWishlistCount(response.data.count || 0);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        }
    };

    const handleSearch = () => {
        const searchInput = document.getElementById('searchProducts') || document.getElementById('searchNavbar');
        const searchTerm = searchInput?.value.trim() || searchValue.trim();
        if (searchTerm) {
            window.location.href = `/?search=${encodeURIComponent(searchTerm)}`;
        } else {
            window.location.href = '/';
        }
    };

    return (
        <div>
            <header className="relative z-50">
                <div className="border-b">
                    <div className="pt-5">
                        <div className="container">
                            <div className="flex flex-wrap w-full items-center justify-between">
                                <div className="lg:w-1/6 md:w-1/2 w-2/5">
                                    <Link className="navbar-brand flex items-center gap-2" href="/">
                                        {settings?.site_logo ? (
                                            <img 
                                                src={`/storage/${settings.site_logo}`} 
                                                alt={settings?.site_name || 'DemoShop'}
                                                className="h-10 w-auto"
                                            />
                                        ) : (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="icon icon-tabler icon-tabler-shopping-cart"
                                                width="32"
                                                height="32"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2"
                                                stroke="#16a34a"
                                                fill="none"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                                <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                                <path d="M17 17h-11v-14h-2" />
                                                <path d="M6 5l14 1l-1 7h-13" />
                                            </svg>
                                        )}
                                        {!settings?.site_logo && (
                                            <span className="text-4xl font-bold text-gray-900">
                                                {settings?.site_name || 'DemoShop'}
                                            </span>
                                        )}
                                    </Link>
                                </div>
                                <div className="lg:w-1/5 text-end md:w-1/2 w-3/5">
                                    <div className="flex gap-7 items-center justify-end">
                                        <div>
                                            {auth.user ? (
                                                <Link href="/wishlist" className="relative text-gray-600 hover:text-green-600">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-heart"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                                                    </svg>
                                                    {wishlistCount > 0 && (
                                                        <span className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-2 bg-green-600 text-white text-center font-semibold text-sm">
                                                            {wishlistCount}
                                                        </span>
                                                    )}
                                                </Link>
                                            ) : (
                                                <Link href="/login" className="relative text-gray-600 hover:text-green-600">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-heart"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                                                    </svg>
                                                </Link>
                                            )}
                                        </div>
                                        <div>
                                            {auth.user ? (
                                                <Link
                                                    href={route('logout')}
                                                    method="post"
                                                    as="button"
                                                    className="text-gray-600 hover:text-green-600"
                                                    title="Logout"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-logout"
                                                        width="22"
                                                        height="22"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
                                                        <path d="M7 12h14l-3 -3m0 6l3 -3" />
                                                    </svg>
                                                </Link>
                                            ) : (
                                                <Link href="/login" className="text-gray-600 hover:text-green-600" title="Login">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-user"
                                                        width="22"
                                                        height="22"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                                                        <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                                                    </svg>
                                                </Link>
                                            )}
                                        </div>
                                        <div>
                                            {auth.user ? (
                                                <Link
                                                    href="/cart"
                                                    className="text-gray-600 hover:text-green-600 relative"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-shopping-bag"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
                                                        <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                                                    </svg>
                                                    {cartCount > 0 && (
                                                        <span className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-3 bg-green-600 text-white text-center font-semibold text-sm">
                                                            {cartCount}
                                                        </span>
                                                    )}
                                                </Link>
                                            ) : (
                                                <Link
                                                    href="/login"
                                                    className="text-gray-600 hover:text-green-600 relative"
                                                    title="Login to view cart"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-shopping-bag"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
                                                        <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                                                    </svg>
                                                </Link>
                                            )}
                                        </div>
                                        <div className="lg:hidden leading-none">
                                            <button
                                                className="collapsed"
                                                type="button"
                                                data-bs-toggle="offcanvas"
                                                data-bs-target="#navbar-default"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="icon icon-tabler icon-tabler-menu-2 text-gray-800"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                    fill="none"
                                                >
                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                    <path d="M4 6l16 0" />
                                                    <path d="M4 12l16 0" />
                                                    <path d="M4 18l16 0" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <nav className="navbar relative navbar-expand-lg lg:flex lg:flex-wrap items-center content-between text-black navbar-default z-50">
                        <div className="container max-w-7xl mx-auto w-full xl:px-4 lg:px-0">
                            <div className="offcanvas offcanvas-left lg:visible" tabIndex="-1" id="navbar-default">
                                <div className="offcanvas-header pb-1">
                                    <Link href="/" className="flex items-center gap-2">
                                        {settings?.site_logo ? (
                                            <img 
                                                src={`/storage/${settings.site_logo}`} 
                                                alt={settings?.site_name || 'DemoShop'}
                                                className="h-8 w-auto"
                                            />
                                        ) : (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="icon icon-tabler icon-tabler-shopping-cart"
                                                width="32"
                                                height="32"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2"
                                                stroke="#16a34a"
                                                fill="none"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                                <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                                <path d="M17 17h-11v-14h-2" />
                                                <path d="M6 5l14 1l-1 7h-13" />
                                            </svg>
                                        )}
                                        {!settings?.site_logo && (
                                            <span className="text-2xl font-bold text-gray-900">
                                                {settings?.site_name || 'DemoShop'}
                                            </span>
                                        )}
                                    </Link>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="offcanvas"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="icon icon-tabler icon-tabler-x text-gray-700"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                            stroke="currentColor"
                                            fill="none"
                                        >
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <path d="M18 6l-12 12" />
                                            <path d="M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="offcanvas-body lg:flex lg:items-center">
                                    <div className="block lg:hidden mb-4">
                                        <form action="#" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
                                            <div className="relative">
                                                <input
                                                    id="searchNavbar"
                                                    className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                                                    type="search"
                                                    placeholder="Search for products"
                                                    value={searchValue}
                                                    onChange={(e) => setSearchValue(e.target.value)}
                                                    onKeyPress={(e) => {
                                                        if (e.key === 'Enter') {
                                                            e.preventDefault();
                                                            handleSearch();
                                                        }
                                                    }}
                                                />
                                                <button className="absolute right-0 top-0 p-3" type="button" onClick={handleSearch}>
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="icon icon-tabler icon-tabler-search"
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                        fill="none"
                                                    >
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                        <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                                                        <path d="M21 21l-6 -6" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                    <div className="w-full">
                                        <ul className="navbar-nav lg:flex lg:flex-row lg:items-center lg:gap-3 lg:flex-nowrap lg:whitespace-nowrap flex-row">
                                            <li className="nav-item whitespace-nowrap">
                                                <Link className="nav-link" href="/">
                                                    Home
                                                </Link>
                                            </li>
                                            {!hideCategories && visibleCategories && visibleCategories.length > 0 ? (
                                                <>
                                                    {visibleCategories.map((category) => (
                                                        <li key={category.id} className="nav-item whitespace-nowrap">
                                                            <Link className="nav-link" href={`/category/${category.slug}`}>
                                                                {category.name}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                    {moreCategories.length > 0 && (
                                                        <li className="nav-item whitespace-nowrap relative z-[999999]">
                                                            <button
                                                                className="nav-link flex items-center gap-1"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    setShowMoreMenu(!showMoreMenu);
                                                                }}
                                                                onBlur={() => setTimeout(() => setShowMoreMenu(false), 200)}
                                                            >
                                                                More
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="icon icon-tabler icon-tabler-chevron-down"
                                                                    width="16"
                                                                    height="16"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth="2"
                                                                    stroke="currentColor"
                                                                    fill="none"
                                                                >
                                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                                    <path d="M6 9l6 6l6 -6" />
                                                                </svg>
                                                            </button>
                                                            {showMoreMenu && (
                                                                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[999999] w-[600px] min-w-max">
                                                                    <ul className="py-2 px-2">
                                                                        {moreCategories.map((category) => (
                                                                            <li key={category.id}>
                                                                                <Link
                                                                                    className="block px-6 py-2.5 text-sm w-full text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors whitespace-nowrap"
                                                                                    href={`/category/${category.slug}`}
                                                                                    onClick={() => setShowMoreMenu(false)}
                                                                                >
                                                                                    {category.name}
                                                                                </Link>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}
                                                        </li>
                                                    )}
                                                </>
                                            ) : null}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            {/* Features Section */}
            <section className="bg-white py-8">
                <div className="container">
                    <div className="flex flex-wrap gap-y-6">
                        <div className="md:w-1/2 lg:w-1/4 px-3">
                            <div className="flex flex-col gap-4">
                                <div className="inline-block">
                                    <img src="/assets/images/icons/clock.svg" alt="" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-md font-semibold">10 minute grocery now</h3>
                                    <p className="text-sm text-gray-600">
                                        Get your order delivered to your doorstep at the earliest from {settings?.site_name || 'DemoShop'} pickup stores near you.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 lg:w-1/4 px-3">
                            <div className="flex flex-col gap-4">
                                <div className="inline-block">
                                    <img src="/assets/images/icons/gift.svg" alt="" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-md font-semibold">Best Prices & Offers</h3>
                                    <p className="text-sm text-gray-600">
                                        Cheaper prices than your local supermarket, great cashback offers to top it off. Get best prices & offers.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 lg:w-1/4 px-3">
                            <div className="flex flex-col gap-4">
                                <div className="inline-block">
                                    <img src="/assets/images/icons/package.svg" alt="" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-md font-semibold">Wide Assortment</h3>
                                    <p className="text-sm text-gray-600">
                                        Choose from 5000+ products across food, personal care, household, bakery, veg and non-veg & other categories.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 lg:w-1/4 px-3">
                            <div className="flex flex-col gap-4">
                                <div className="inline-block">
                                    <img src="/assets/images/icons/refresh-cw.svg" alt="" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-md font-semibold">Easy Returns</h3>
                                    <p className="text-sm text-gray-600">
                                        Not satisfied with a product? Return it at the doorstep & get a refund within hours. No questions asked{' '}
                                        <a href="#!" className="text-green-600">
                                            policy
                                        </a>
                                        .
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-gray-200 py-8">
                <div className="container">
                    <div className="flex flex-wrap md:gap-4 lg:gap-0 py-4 mb-6">
                        <div className="w-full md:w-full lg:w-1/3 flex flex-col gap-4 mb-6">
                            <h6 className="font-semibold">Categories</h6>
                            <div className="flex flex-wrap">
                                <div className="w-1/2">
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Vegetables & Fruits
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Breakfast & instant food
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Bakery & Biscuits
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Atta, rice & dal
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Sauces & spreads
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Organic & gourmet
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Baby care
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Cleaning essentials
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Personal care
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="w-1/2">
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Dairy, bread & eggs
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Cold drinks & juices
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Tea, coffee & drinks
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Masala, oil & more
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Chicken, meat & fish
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Paan corner
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Pharma & wellness
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Home & office
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Pet care
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-full lg:w-2/3">
                            <div className="flex flex-wrap">
                                <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                                    <h6 className="font-semibold">Get to know us</h6>
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Company
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                About
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Blog
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Help Center
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Our Value
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                                    <h6 className="font-semibold">For Consumers</h6>
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Payments
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Shipping
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Product Returns
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                FAQ
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Shop Checkout
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                                    <h6 className="font-semibold">Become a Shopper</h6>
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Shopper Opportunities
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Become a Shopper
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Earnings
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Ideas & Guides
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                New Retailers
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                                    <h6 className="font-semibold">{settings?.site_name || 'DemoShop'} programs</h6>
                                    <ul className="flex flex-col gap-2">
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                {settings?.site_name || 'DemoShop'} programs
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Gift Cards
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Promos & Coupons
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                {settings?.site_name || 'DemoShop'} Ads
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#!" className="inline-block hover:text-green-600 text-sm">
                                                Careers
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="border-t py-4 border-gray-300">
                        <div className="text-center">
                            <small className="text-sm text-gray-600">
                                © {new Date().getFullYear()} {settings?.site_name || 'DemoShop'}. All rights reserved.
                            </small>
                        </div>
                    </div>
                </div>
            </footer>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
}

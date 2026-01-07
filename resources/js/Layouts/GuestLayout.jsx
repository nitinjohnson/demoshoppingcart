import { Link } from '@inertiajs/react';

export default function GuestLayout({ children, settings }) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="text-2xl font-bold text-green-600">
                            {settings?.site_name || 'DemoShop'}
                        </Link>
                        <nav className="flex items-center space-x-4">
                            <Link href="/" className="text-gray-700 hover:text-green-600 text-sm">
                                Home
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Left Side - Branding */}
                        <div className="hidden md:block">
                            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-12 text-white">
                                <h2 className="text-4xl font-bold mb-4">Welcome to {settings?.site_name || 'DemoShop'}</h2>
                                <p className="text-lg mb-6 text-green-50">
                                    Your trusted online grocery shopping destination. Get fresh products delivered to your doorstep.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-200 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <div>
                                            <h3 className="font-semibold">Fresh Products</h3>
                                            <p className="text-green-100 text-sm">Quality assured fresh groceries</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-200 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <div>
                                            <h3 className="font-semibold">Fast Delivery</h3>
                                            <p className="text-green-100 text-sm">Get your order in 10 minutes</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-200 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <div>
                                            <h3 className="font-semibold">Best Prices</h3>
                                            <p className="text-green-100 text-sm">Great deals and offers daily</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

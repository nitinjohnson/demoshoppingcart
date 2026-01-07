import { useState } from 'react';
import InputError from '@/Components/InputError';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register({ auth, settings }) {
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        if (!agreedToTerms) {
            alert('Please agree to the Terms of Service & Privacy Policy');
            return;
        }

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <FreshCartLayout auth={auth} settings={settings}>
            <Head title={`Sign Up - ${settings?.site_name || 'DemoShop'}`} />

            <section className="py-12">
                <div className="container">
                    <div className="w-1/3 mx-auto">
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <div className="mb-8 text-center">
                                <h2 className="text-3xl font-bold text-gray-900">Sign Up</h2>
                                <p className="mt-2 text-sm text-gray-600">
                                    Create your account to start shopping
                                </p>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                <div className="mb-2">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                        Name
                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                        placeholder="Enter your name"
                        autoComplete="name"
                        autoFocus
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mb-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                        Email address
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                        placeholder="Enter your email"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mb-2">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                        placeholder="Enter your password"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mb-2">
                    <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-900 mb-2">
                        Confirm Password
                    </label>
                    <input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id="terms"
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                            className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-green-300 text-green-600"
                        />
                    </div>
                    <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                        By signing up, you agree to our{' '}
                        <a href="#" className="font-medium text-green-600 hover:text-green-700">
                            Terms of Service
                        </a>
                        {' '}&{' '}
                        <a href="#" className="font-medium text-green-600 hover:text-green-700">
                            Privacy Policy
                        </a>
                    </label>
                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700 w-full justify-center disabled:opacity-50"
                                >
                                    {processing ? 'Creating account...' : 'Sign Up'}
                                </button>

                                <div className="text-center">
                                    <p className="text-sm text-gray-600">
                                        Already have an account?{' '}
                                        <Link
                                            href={route('login')}
                                            className="font-medium text-green-600 hover:text-green-700"
                                        >
                                            Sign In
                                        </Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </FreshCartLayout>
    );
}

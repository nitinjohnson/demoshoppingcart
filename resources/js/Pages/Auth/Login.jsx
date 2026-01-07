import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword, auth, settings }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <FreshCartLayout auth={auth} settings={settings}>
            <Head title={`Sign In - ${settings?.site_name || 'DemoShop'}`} />

            <section className="py-12">
                <div className="container">
                    <div className="w-1/3 mx-auto">
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <div className="mb-8 text-center">
                                <h2 className="text-3xl font-bold text-gray-900">Sign In</h2>
                                <p className="mt-2 text-sm text-gray-600">
                                    Welcome back! Please enter your details.
                                </p>
                            </div>

                            {status && (
                                <div className="mb-4 rounded-lg bg-green-50 p-4 text-sm text-green-600">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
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
                                        autoFocus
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
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div className="flex items-center justify-between mb-2">
                                    <label className="flex items-center">
                                        <Checkbox
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                        />
                                        <span className="ml-2 text-sm text-gray-600">
                                            Remember me
                                        </span>
                                    </label>

                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm font-medium text-green-600 hover:text-green-700"
                                        >
                                            Forgot password?
                                        </Link>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700 w-full justify-center disabled:opacity-50"
                                >
                                    {processing ? 'Signing in...' : 'Sign In'}
                                </button>

                                <div className="text-center">
                                    <p className="text-sm text-gray-600">
                                        Don't have an account?{' '}
                                        <Link
                                            href={route('register')}
                                            className="font-medium text-green-600 hover:text-green-700"
                                        >
                                            Sign Up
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

import InputError from '@/Components/InputError';
import FreshCartLayout from '@/Layouts/FreshCartLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status, auth, settings }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <FreshCartLayout auth={auth} settings={settings}>
            <Head title={`Forgot Password - ${settings?.site_name || 'DemoShop'}`} />

            <section className="py-12">
                <div className="container">
                    <div className="max-w-md mx-auto">
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <div className="mb-8 text-center">
                                <h2 className="text-3xl font-bold text-gray-900">Forgot Password?</h2>
                                <p className="mt-2 text-sm text-gray-600">
                                    No problem. Just let us know your email address and we'll email you a password reset link.
                                </p>
                            </div>

                            {status && (
                                <div className="mb-4 rounded-lg bg-green-50 p-4 text-sm text-green-600">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                <div>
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
                                        autoFocus
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 hover:bg-green-700 w-full justify-center disabled:opacity-50"
                                >
                                    {processing ? 'Sending...' : 'Email Password Reset Link'}
                                </button>

                                <div className="text-center">
                                    <Link
                                        href={route('login')}
                                        className="text-sm font-medium text-green-600 hover:text-green-700"
                                    >
                                        Back to Sign In
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </FreshCartLayout>
    );
}

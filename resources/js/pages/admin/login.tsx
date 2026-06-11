import { Form } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function Login() {
    return (
        <>
            <Head title="Bejelentkezés – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
                <div className="w-full max-w-sm">
                    <div className="mb-8 text-center">
                        <h1 className="text-2xl font-semibold text-white tracking-tight">Vadása Admin</h1>
                        <p className="mt-1 text-sm text-gray-400">Jelentkezz be a villa kezeléséhez</p>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
                        <Form {...admin.login.store.form()} className="space-y-5">
                            {({ errors, processing }) => (
                                <>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                                            E-mail cím
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            autoFocus
                                            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-gray-600 transition"
                                            placeholder="admin@vadasa.com"
                                        />
                                        {errors.email && (
                                            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">
                                            Jelszó
                                        </label>
                                        <input
                                            id="password"
                                            type="password"
                                            name="password"
                                            autoComplete="current-password"
                                            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-gray-600 transition"
                                            placeholder="••••••••"
                                        />
                                        {errors.password && (
                                            <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full rounded-lg bg-white text-gray-950 text-sm font-semibold py-2.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    >
                                        {processing ? 'Bejelentkezés…' : 'Bejelentkezés'}
                                    </button>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </div>
        </>
    );
}

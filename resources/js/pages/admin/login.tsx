import { Form } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function Login() {
    return (
        <>
            <Head title="Bejelentkezés – Vadása Admin" />

            <div className="flex min-h-screen items-center justify-center bg-gray-950 p-4">
                <div className="w-full max-w-sm">
                    <div className="mb-8 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight text-white">
                            Vadása Admin
                        </h1>
                        <p className="mt-1 text-sm text-gray-400">
                            Jelentkezz be a villa kezeléséhez
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
                        <Form
                            {...admin.login.store.form()}
                            className="space-y-5"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-1.5 block text-sm font-medium text-gray-300"
                                        >
                                            E-mail cím
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            autoFocus
                                            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-gray-600 focus:ring-2 focus:ring-white/20 focus:outline-none"
                                            placeholder="admin@vadasa.com"
                                        />
                                        {errors.email && (
                                            <p className="mt-1.5 text-xs text-red-400">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="mb-1.5 block text-sm font-medium text-gray-300"
                                        >
                                            Jelszó
                                        </label>
                                        <input
                                            id="password"
                                            type="password"
                                            name="password"
                                            autoComplete="current-password"
                                            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-gray-600 focus:ring-2 focus:ring-white/20 focus:outline-none"
                                            placeholder="••••••••"
                                        />
                                        {errors.password && (
                                            <p className="mt-1.5 text-xs text-red-400">
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full rounded-lg bg-white py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {processing
                                            ? 'Bejelentkezés…'
                                            : 'Bejelentkezés'}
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

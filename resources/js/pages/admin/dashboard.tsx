import { Form, Link } from '@inertiajs/react';
import { Head, usePage } from '@inertiajs/react';
import admin from '@/routes/admin';

type Apartment = {
    id: number;
    name: string;
    slug: string;
    price_per_night: number;
};

type Props = {
    apartments: Apartment[];
};

type Flash = {
    success?: string;
};

function ApartmentRow({ apartment }: { apartment: Apartment }) {
    return (
        <div className="flex items-center gap-4 py-5 border-b border-gray-800 last:border-0">
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{apartment.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{apartment.slug}</p>
            </div>

            <Form
                {...admin.apartments.updatePrice.form(apartment)}
                className="flex items-center gap-2"
                setDefaultsOnSuccess
            >
                {({ processing, recentlySuccessful }) => (
                    <>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">€</span>
                            <input
                                type="number"
                                name="price_per_night"
                                defaultValue={apartment.price_per_night}
                                min={1}
                                max={99999}
                                className="w-28 rounded-lg bg-gray-800 border border-gray-700 pl-7 pr-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-gray-600 transition [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-3 py-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
                        >
                            {processing ? 'Saving…' : recentlySuccessful ? 'Saved ✓' : 'Save'}
                        </button>
                    </>
                )}
            </Form>
        </div>
    );
}

export default function Dashboard({ apartments }: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    return (
        <>
            <Head title="Dashboard – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-tight">Vadása Admin</span>
                    <Link
                        href={admin.logout.url()}
                        method="post"
                        as="button"
                        className="text-xs text-gray-400 hover:text-white transition"
                    >
                        Sign out
                    </Link>
                </header>

                <main className="max-w-2xl mx-auto px-6 py-10">
                    <div className="mb-8">
                        <h1 className="text-xl font-semibold">Apartment Prices</h1>
                        <p className="text-sm text-gray-400 mt-1">Set the nightly rate for each apartment.</p>
                    </div>

                    {flash?.success && (
                        <div className="mb-6 rounded-lg bg-green-500/10 border border-green-500/20 px-4 py-3 text-sm text-green-400">
                            {flash.success}
                        </div>
                    )}

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl px-6">
                        {apartments.map((apartment) => (
                            <ApartmentRow key={apartment.id} apartment={apartment} />
                        ))}
                    </div>
                </main>
            </div>
        </>
    );
}

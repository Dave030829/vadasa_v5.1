import { Head, Link, usePage } from '@inertiajs/react';
import AdminNav from '@/components/AdminNav';
import Badge from '@/components/Badge';
import FlashBanner from '@/components/FlashBanner';
import admin from '@/routes/admin';

type Guest = {
    email: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    country: string;
    booking_count: number;
    total_spent: number;
    last_arrival_date: string;
};

type Props = {
    guests: Guest[];
};

type Flash = {
    success?: string;
};

function GuestRow({ guest }: { guest: Guest }) {
    const isReturning = guest.booking_count > 1;

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-medium text-white">
                        {guest.last_name} {guest.first_name}
                    </p>
                    {isReturning && (
                        <Badge color="emerald">Visszatérő</Badge>
                    )}
                </div>
                <p className="mt-0.5 truncate text-xs text-gray-500">
                    {guest.email} · {guest.phone_number} · {guest.country}
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-5">
                <div className="text-right">
                    <p className="text-sm font-semibold text-white tabular-nums">
                        {guest.booking_count}×
                    </p>
                    <p className="text-xs text-gray-500">foglalás</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-semibold text-white tabular-nums">
                        {guest.total_spent.toLocaleString('hu-HU')} Ft
                    </p>
                    <p className="text-xs text-gray-500">összesen</p>
                </div>
                <Link
                    href={`${admin.bookings.index.url()}?q=${encodeURIComponent(guest.email)}`}
                    className="shrink-0 text-xs font-medium text-gray-400 transition hover:text-white"
                >
                    Foglalások →
                </Link>
            </div>
        </div>
    );
}

export default function Guests({ guests }: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;
    const returningCount = guests.filter((g) => g.booking_count > 1).length;

    return (
        <>
            <Head title="Vendégek – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <AdminNav />

                <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                    <FlashBanner message={flash?.success} />

                    <div className="mb-6">
                        <h1 className="text-xl font-semibold">Vendégek</h1>
                        <p className="mt-0.5 text-sm text-gray-400">
                            {guests.length} egyedi vendég · {returningCount}{' '}
                            visszatérő
                        </p>
                    </div>

                    {guests.length === 0 ? (
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 px-6 py-10 text-center text-sm text-gray-500">
                            Még nincs vendég.
                        </div>
                    ) : (
                        <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
                            <div className="divide-y divide-gray-800">
                                {guests.map((guest) => (
                                    <GuestRow
                                        key={guest.email}
                                        guest={guest}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}

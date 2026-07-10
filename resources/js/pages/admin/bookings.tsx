import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import AdminNav from '@/components/AdminNav';
import Badge from '@/components/Badge';
import ConfirmButton from '@/components/ConfirmButton';
import DatePicker from '@/components/DatePicker';
import FlashBanner from '@/components/FlashBanner';
import admin from '@/routes/admin';

type PaymentStatus = 'pending' | 'paid' | 'refunded';

type Booking = {
    id: number;
    confirmation_code: string;
    arrival_date: string;
    checkout_date: string;
    nights_stay: number;
    total_price: number;
    payment_method: string;
    payment_status: PaymentStatus;
    order_date: string;
    notes: string | null;
    created_at: string;
    apartment: { name: string };
    guest: {
        first_name: string;
        last_name: string;
        email: string;
        phone_number: string;
        country: string;
    };
};

type Props = {
    bookings: Booking[];
};

type Flash = {
    success?: string;
};

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
    pending: 'Fizetésre vár',
    paid: 'Fizetve',
    refunded: 'Visszatérítve',
};

function Countdown({ createdAt }: { createdAt: string }) {
    const deadline = useMemo(
        () => new Date(createdAt).getTime() + 72 * 60 * 60 * 1000,
        [createdAt],
    );
    const [remaining, setRemaining] = useState(() => deadline - Date.now());

    useEffect(() => {
        const id = setInterval(() => setRemaining(deadline - Date.now()), 1000);

        return () => clearInterval(id);
    }, [deadline]);

    if (remaining <= 0) {
        return <Badge color="red">Lejárt</Badge>;
    }

    const h = Math.floor(remaining / 3_600_000);
    const m = Math.floor((remaining % 3_600_000) / 60_000);
    const s = Math.floor((remaining % 60_000) / 1_000);

    const color =
        h >= 48 ? 'emerald' : h >= 24 ? 'yellow' : h >= 4 ? 'orange' : 'red';

    return (
        <Badge
            color={color}
            className={`font-mono tabular-nums ${h < 4 ? 'animate-pulse' : ''}`}
        >
            {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:
            {String(s).padStart(2, '0')}
        </Badge>
    );
}

function PaymentStatusBadge({
    status,
    createdAt,
}: {
    status: PaymentStatus;
    createdAt: string;
}) {
    if (status === 'paid') {
        return <Badge color="green">{PAYMENT_STATUS_LABELS.paid}</Badge>;
    }

    if (status === 'refunded') {
        return <Badge color="gray">{PAYMENT_STATUS_LABELS.refunded}</Badge>;
    }

    return <Countdown createdAt={createdAt} />;
}

function PaymentStatusSelect({ booking }: { booking: Booking }) {
    return (
        <select
            value={booking.payment_status}
            onChange={(e) =>
                router.patch(
                    admin.bookings.updatePaymentStatus.url(booking),
                    { payment_status: e.target.value },
                    { preserveScroll: true },
                )
            }
            className="rounded-lg border border-gray-700 bg-gray-800 px-2 py-1 text-xs text-white transition focus:ring-2 focus:ring-white/20 focus:outline-none"
        >
            {(Object.keys(PAYMENT_STATUS_LABELS) as PaymentStatus[]).map(
                (status) => (
                    <option key={status} value={status}>
                        {PAYMENT_STATUS_LABELS[status]}
                    </option>
                ),
            )}
        </select>
    );
}

function BookingCard({ booking }: { booking: Booking }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-gray-800 px-5 py-3.5">
                <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                    <Badge color="amber" className="font-mono font-semibold">
                        {booking.confirmation_code}
                    </Badge>
                    <span className="truncate text-sm font-medium text-white">
                        {booking.guest.last_name} {booking.guest.first_name}
                    </span>
                    <PaymentStatusBadge
                        status={booking.payment_status}
                        createdAt={booking.created_at}
                    />
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    <Badge
                        color={
                            booking.payment_method === 'card'
                                ? 'blue'
                                : 'purple'
                        }
                    >
                        {booking.payment_method === 'card'
                            ? 'Kártya'
                            : 'Átutalás'}
                    </Badge>
                    <span className="text-sm font-semibold text-white tabular-nums">
                        {booking.total_price.toLocaleString('hu-HU')} Ft
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-gray-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-3.5">
                    <p className="mb-1.5 text-xs text-gray-500">Vendég</p>
                    <p className="truncate text-xs text-white">
                        {booking.guest.email}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                        {booking.guest.phone_number}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                        {booking.guest.country}
                    </p>
                </div>
                <div className="px-5 py-3.5">
                    <p className="mb-1.5 text-xs text-gray-500">Foglalás</p>
                    <p className="text-xs text-white">
                        {booking.apartment.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                        {booking.arrival_date} → {booking.checkout_date}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                        {booking.nights_stay} éjszaka
                    </p>
                </div>
                <div className="px-5 py-3.5">
                    <p className="mb-1.5 text-xs text-gray-500">Egyéb</p>
                    <p className="text-xs text-gray-400">
                        {booking.order_date}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                        {booking.created_at}
                    </p>
                    {booking.notes && (
                        <p className="mt-1 truncate text-xs text-gray-500 italic">
                            {booking.notes}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-800 bg-gray-900/60 px-5 py-3">
                <PaymentStatusSelect booking={booking} />
                <ConfirmButton
                    onConfirm={() =>
                        router.delete(admin.bookings.destroy.url(booking), {
                            preserveScroll: true,
                        })
                    }
                />
            </div>
        </div>
    );
}

export default function Bookings({ bookings }: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    const [search, setSearch] = useState(
        () => new URLSearchParams(window.location.search).get('q') ?? '',
    );
    const [apartmentFilter, setApartmentFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState(
        () => new URLSearchParams(window.location.search).get('status') ?? 'all',
    );
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const apartmentNames = useMemo(
        () => [...new Set(bookings.map((b) => b.apartment.name))].sort(),
        [bookings],
    );

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();

        return bookings.filter((b) => {
            if (
                apartmentFilter !== 'all' &&
                b.apartment.name !== apartmentFilter
            ) {
                return false;
            }

            if (statusFilter !== 'all' && b.payment_status !== statusFilter) {
                return false;
            }

            if (dateFrom && b.arrival_date < dateFrom) {
                return false;
            }

            if (dateTo && b.arrival_date > dateTo) {
                return false;
            }

            if (!q) {
                return true;
            }

            const haystack = `${b.guest.last_name} ${b.guest.first_name} ${b.confirmation_code} ${b.apartment.name} ${b.guest.email}`.toLowerCase();

            return haystack.includes(q);
        });
    }, [bookings, search, apartmentFilter, statusFilter, dateFrom, dateTo]);

    const hasFilters = Boolean(
        search ||
            apartmentFilter !== 'all' ||
            statusFilter !== 'all' ||
            dateFrom ||
            dateTo,
    );

    const clearFilters = () => {
        setSearch('');
        setApartmentFilter('all');
        setStatusFilter('all');
        setDateFrom('');
        setDateTo('');
    };

    return (
        <>
            <Head title="Foglalások – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <AdminNav />

                <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                    <FlashBanner message={flash?.success} />

                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h1 className="text-xl font-semibold">
                                Foglalások
                            </h1>
                            <p className="mt-0.5 text-sm text-gray-400">
                                {bookings.length} foglalás összesen
                            </p>
                        </div>
                        <a
                            href={admin.bookings.export.url()}
                            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-gray-700"
                        >
                            Export CSV
                        </a>
                    </div>

                    <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-gray-800 bg-gray-900 p-3">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Keresés név, kód vagy e-mail alapján…"
                            className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white placeholder-gray-600 transition focus:ring-2 focus:ring-white/20 focus:outline-none"
                        />
                        <select
                            value={apartmentFilter}
                            onChange={(e) => setApartmentFilter(e.target.value)}
                            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white transition focus:ring-2 focus:ring-white/20 focus:outline-none"
                        >
                            <option value="all">Minden apartman</option>
                            {apartmentNames.map((name) => (
                                <option key={name} value={name}>
                                    {name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white transition focus:ring-2 focus:ring-white/20 focus:outline-none"
                        >
                            <option value="all">Minden fizetési státusz</option>
                            <option value="pending">
                                {PAYMENT_STATUS_LABELS.pending}
                            </option>
                            <option value="paid">
                                {PAYMENT_STATUS_LABELS.paid}
                            </option>
                            <option value="refunded">
                                {PAYMENT_STATUS_LABELS.refunded}
                            </option>
                        </select>
                        <DatePicker
                            value={dateFrom}
                            onChange={setDateFrom}
                            placeholder="Érkezés -tól"
                        />
                        <DatePicker
                            value={dateTo}
                            onChange={setDateTo}
                            placeholder="Érkezés -ig"
                        />
                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-lg px-3 py-1.5 text-sm text-gray-400 transition hover:text-white"
                            >
                                Szűrők törlése
                            </button>
                        )}
                    </div>

                    {filtered.length === 0 ? (
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 px-6 py-10 text-center text-sm text-gray-500">
                            {bookings.length === 0
                                ? 'Még nincs foglalás.'
                                : 'Nincs a szűrésnek megfelelő foglalás.'}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filtered.map((booking) => (
                                <BookingCard
                                    key={booking.id}
                                    booking={booking}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}

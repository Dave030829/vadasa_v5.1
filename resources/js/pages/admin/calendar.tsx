import { router, usePage } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AdminNav from '@/components/AdminNav';
import BookingCalendar from '@/components/BookingCalendar';
import ConfirmButton from '@/components/ConfirmButton';
import DateRangePicker from '@/components/DateRangePicker';
import FlashBanner from '@/components/FlashBanner';
import SectionHeader from '@/components/SectionHeader';
import admin from '@/routes/admin';

type Apartment = {
    id: number;
    name: string;
};

type Booking = {
    id: number;
    confirmation_code: string;
    arrival_date: string;
    checkout_date: string;
    nights_stay: number;
    total_price: number;
    payment_method: string;
    apartment: { name: string };
    guest: {
        first_name: string;
        last_name: string;
        email: string;
        phone_number: string;
        country: string;
    };
};

type BlockedPeriod = {
    id: number;
    apartment_id: number;
    apartment_name: string;
    start_date: string;
    end_date: string;
    note: string | null;
};

type Props = {
    apartments: Apartment[];
    bookings: Booking[];
    blockedPeriods: BlockedPeriod[];
};

type Flash = {
    success?: string;
};

function BlockDatesForm({ apartments }: { apartments: Apartment[] }) {
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [note, setNote] = useState('');
    const [processing, setProcessing] = useState(false);

    const allSelected = selectedIds.length === apartments.length;

    const toggleApartment = (id: number) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id],
        );
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        router.post(
            admin.blockedPeriods.store.url(),
            {
                apartment_ids: selectedIds,
                start_date: startDate,
                end_date: endDate,
                note: note || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedIds([]);
                    setStartDate('');
                    setEndDate('');
                    setNote('');
                },
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <form
            onSubmit={submit}
            className="space-y-3 rounded-2xl border border-gray-800 bg-gray-900 px-5 py-4"
        >
            <div>
                <div className="mb-1 flex items-center justify-between">
                    <label className="block text-xs text-gray-500">
                        Apartmanok
                    </label>
                    <button
                        type="button"
                        onClick={() =>
                            setSelectedIds(
                                allSelected
                                    ? []
                                    : apartments.map((apt) => apt.id),
                            )
                        }
                        className="text-xs font-medium text-gray-400 transition hover:text-white"
                    >
                        {allSelected ? 'Egyik sem' : 'Összes kiválasztása'}
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                    {apartments.map((apt) => {
                        const selected = selectedIds.includes(apt.id);

                        return (
                            <button
                                key={apt.id}
                                type="button"
                                onClick={() => toggleApartment(apt.id)}
                                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                                    selected
                                        ? 'border-white/30 bg-white/10 text-white'
                                        : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-600'
                                }`}
                            >
                                <span
                                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                                        selected
                                            ? 'border-white bg-white'
                                            : 'border-gray-600'
                                    }`}
                                >
                                    {selected && (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="h-2.5 w-2.5 text-gray-950"
                                        >
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                    )}
                                </span>
                                <span className="truncate">{apt.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
            <div>
                <label className="mb-1 block text-xs text-gray-500">
                    Időszak
                </label>
                <DateRangePicker
                    startDate={startDate}
                    endDate={endDate}
                    onChange={(s, e) => {
                        setStartDate(s);
                        setEndDate(e);
                    }}
                />
            </div>
            <div>
                <label className="mb-1 block text-xs text-gray-500">
                    Megjegyzés{' '}
                    <span className="text-gray-600">(opcionális)</span>
                </label>
                <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="pl. Karbantartás, Saját használat…"
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white placeholder-gray-600 transition focus:ring-2 focus:ring-white/20 focus:outline-none"
                />
            </div>
            <button
                type="submit"
                disabled={
                    processing ||
                    selectedIds.length === 0 ||
                    !startDate ||
                    !endDate
                }
                className="rounded-lg bg-white px-4 py-1.5 text-xs font-semibold text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {processing ? 'Zárolás…' : 'Zárolás'}
            </button>
        </form>
    );
}

export default function Calendar({
    apartments,
    bookings,
    blockedPeriods,
}: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    return (
        <>
            <Head title="Naptár – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <AdminNav />

                <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
                    <FlashBanner message={flash?.success} />

                    <div className="mb-6">
                        <h1 className="text-xl font-semibold">Naptár</h1>
                        <p className="mt-0.5 text-sm text-gray-400">
                            Foglalások és zárolt időszakok apartmanonként.
                        </p>
                    </div>

                    <div className="mb-8 rounded-2xl border border-gray-800 bg-gray-900 p-5">
                        <BookingCalendar
                            bookings={bookings}
                            blockedPeriods={blockedPeriods}
                        />
                    </div>

                    <section>
                        <SectionHeader
                            title="Dátumzárolás"
                            subtitle="Tedd foglalttá bizonyos napokat, pl. karbantartáshoz vagy saját használatra."
                        />
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <BlockDatesForm apartments={apartments} />

                            <div>
                                {blockedPeriods.length === 0 ? (
                                    <div className="flex h-full items-center justify-center rounded-2xl border border-gray-800 bg-gray-900 px-6 py-10 text-center text-sm text-gray-500">
                                        Nincs zárolt időszak.
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {blockedPeriods.map((bp) => (
                                            <div
                                                key={bp.id}
                                                className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-gray-800 bg-gray-900 px-4 py-2.5"
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate text-xs font-medium text-gray-300">
                                                        {bp.apartment_name}
                                                    </p>
                                                    <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
                                                        {bp.start_date} →{' '}
                                                        {bp.end_date}
                                                    </p>
                                                    {bp.note && (
                                                        <p className="mt-0.5 truncate text-xs text-gray-600 italic">
                                                            {bp.note}
                                                        </p>
                                                    )}
                                                </div>
                                                <ConfirmButton
                                                    compact
                                                    label="×"
                                                    confirmLabel="Töröl?"
                                                    onConfirm={() =>
                                                        router.delete(
                                                            admin.blockedPeriods.destroy.url(
                                                                bp,
                                                            ),
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}

import { Form, Link, router } from '@inertiajs/react';
import { Head, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import BookingCalendar from '@/components/BookingCalendar';
import admin from '@/routes/admin';

type Apartment = {
    id: number;
    name: string;
    name_en: string;
    name_de: string;
    slug: string;
    price_per_night: number;
};

type PaymentSettings = {
    bank_transfer: boolean;
    card: boolean;
};

type Booking = {
    id: number;
    confirmation_code: string;
    arrival_date: string;
    checkout_date: string;
    nights_stay: number;
    total_price: number;
    payment_method: string;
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

type BlockedPeriod = {
    id: number;
    apartment_id: number;
    apartment_name: string;
    start_date: string;
    end_date: string;
    note: string | null;
};

type PromoCode = {
    id: number;
    code: string;
    type: 'pct' | 'flat';
    value: number;
    label: string;
    is_active: boolean;
};

type Props = {
    apartments: Apartment[];
    paymentSettings: PaymentSettings;
    bookings: Booking[];
    blockedPeriods: BlockedPeriod[];
    promoCodes: PromoCode[];
};

type Flash = {
    success?: string;
};

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl px-5 py-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
            <p className="text-2xl font-semibold text-white mt-2 tabular-nums leading-none">
                {value}
                {sub && <span className="text-sm font-normal text-gray-400 ml-1.5">{sub}</span>}
            </p>
        </div>
    );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <div className="mb-4">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">{title}</h2>
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
    );
}

function ApartmentPriceRow({ apartment }: { apartment: Apartment }) {
    return (
        <div className="flex items-center gap-3 py-4 border-b border-gray-800 last:border-0">
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{apartment.name}</p>
            </div>
            <Form
                {...admin.apartments.updatePrice.form(apartment)}
                className="flex items-center gap-2"
                setDefaultsOnSuccess
            >
                {({ processing, recentlySuccessful }) => (
                    <>
                        <div className="relative">
                            <input
                                type="number"
                                name="price_per_night"
                                defaultValue={apartment.price_per_night}
                                min={1}
                                max={9999999}
                                className="w-28 rounded-lg bg-gray-800 border border-gray-700 px-3 pr-8 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">Ft</span>
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-3 py-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
                        >
                            {processing ? '…' : recentlySuccessful ? '✓' : 'Mentés'}
                        </button>
                    </>
                )}
            </Form>
        </div>
    );
}

function ApartmentNameForm({ apartment }: { apartment: Apartment }) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-4">
            <p className="text-xs font-medium text-white mb-3">{apartment.name}</p>
            <Form
                {...admin.apartments.updateName.form(apartment)}
                className="space-y-2"
                setDefaultsOnSuccess
            >
                {({ processing, recentlySuccessful }) => (
                    <>
                        {([
                            { field: 'name',    lang: 'HU', defaultValue: apartment.name },
                            { field: 'name_en', lang: 'EN', defaultValue: apartment.name_en },
                            { field: 'name_de', lang: 'DE', defaultValue: apartment.name_de },
                        ] as const).map(({ field, lang, defaultValue }) => (
                            <div key={field} className="relative">
                                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 w-5">{lang}</span>
                                <input
                                    type="text"
                                    name={field}
                                    defaultValue={defaultValue}
                                    className="w-full rounded-lg bg-gray-800 border border-gray-700 pl-9 pr-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                                />
                            </div>
                        ))}
                        <div className="pt-1">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-3 py-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                {processing ? 'Mentés…' : recentlySuccessful ? 'Mentve ✓' : 'Mentés'}
                            </button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}

function Countdown({ createdAt }: { createdAt: string }) {
    const deadline = useMemo(() => new Date(createdAt).getTime() + 72 * 60 * 60 * 1000, [createdAt]);
    const [remaining, setRemaining] = useState(() => deadline - Date.now());

    useEffect(() => {
        const id = setInterval(() => setRemaining(deadline - Date.now()), 1000);
        return () => clearInterval(id);
    }, [deadline]);

    if (remaining <= 0) {
        return (
            <span className="text-xs font-medium text-red-400 bg-red-400/10 px-2 py-0.5 rounded">
                Lejárt
            </span>
        );
    }

    const h = Math.floor(remaining / 3_600_000);
    const m = Math.floor((remaining % 3_600_000) / 60_000);
    const s = Math.floor((remaining % 60_000) / 1_000);

    const style =
        h >= 48 ? 'text-emerald-400 bg-emerald-400/10' :
        h >= 24 ? 'text-yellow-400 bg-yellow-400/10' :
        h >= 4  ? 'text-orange-400 bg-orange-400/10' :
                  'text-red-400 bg-red-400/10 animate-pulse';

    return (
        <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded tabular-nums ${style}`}>
            {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
        </span>
    );
}

function BookingCard({ booking }: { booking: Booking }) {
    const [confirming, setConfirming] = useState(false);

    const handleDelete = () => {
        if (!confirming) {
            setConfirming(true);
            return;
        }
        router.delete(admin.bookings.destroy.url(booking), { preserveScroll: true });
    };

    return (
        <div className={`bg-gray-900 border rounded-2xl overflow-hidden transition-colors ${confirming ? 'border-red-500/40' : 'border-gray-800'}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-800">
                <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                    <span className="font-mono text-xs font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded shrink-0">
                        {booking.confirmation_code}
                    </span>
                    <span className="text-sm font-medium text-white truncate">
                        {booking.guest.last_name} {booking.guest.first_name}
                    </span>
                    <Countdown createdAt={booking.created_at} />
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${booking.payment_method === 'card' ? 'bg-blue-500/15 text-blue-400' : 'bg-purple-500/15 text-purple-400'}`}>
                        {booking.payment_method === 'card' ? 'Kártya' : 'Átutalás'}
                    </span>
                    <span className="text-sm font-semibold text-white tabular-nums">
                        {booking.total_price.toLocaleString('hu-HU')} Ft
                    </span>
                </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-3 divide-x divide-gray-800">
                <div className="px-5 py-3.5">
                    <p className="text-xs text-gray-500 mb-1.5">Vendég</p>
                    <p className="text-xs text-white truncate">{booking.guest.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{booking.guest.phone_number}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{booking.guest.country}</p>
                </div>
                <div className="px-5 py-3.5">
                    <p className="text-xs text-gray-500 mb-1.5">Foglalás</p>
                    <p className="text-xs text-white">{booking.apartment.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{booking.arrival_date} → {booking.checkout_date}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{booking.nights_stay} éjszaka</p>
                </div>
                <div className="px-5 py-3.5">
                    <p className="text-xs text-gray-500 mb-1.5">Egyéb</p>
                    <p className="text-xs text-gray-400">{booking.order_date}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{booking.created_at}</p>
                    {booking.notes && <p className="text-xs text-gray-500 mt-1 italic truncate">{booking.notes}</p>}
                </div>
            </div>

            {/* Footer: delete */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-gray-800 bg-gray-900/60">
                <p className="text-xs text-gray-600">72 órás fizetési határidő</p>
                <div className="flex items-center gap-2">
                    {confirming && (
                        <button
                            onClick={() => setConfirming(false)}
                            className="text-xs text-gray-400 hover:text-white transition px-2 py-1"
                        >
                            Mégse
                        </button>
                    )}
                    <button
                        onClick={handleDelete}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                            confirming
                                ? 'bg-red-500 text-white hover:bg-red-400'
                                : 'bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                        }`}
                    >
                        {confirming ? 'Biztosan törlöd?' : 'Törlés'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Dashboard({ apartments, paymentSettings, bookings, blockedPeriods, promoCodes }: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    const today = new Date().toISOString().slice(0, 10);
    const totalRevenue = bookings.reduce((sum, b) => sum + b.total_price, 0);
    const upcomingCount = bookings.filter(b => b.arrival_date > today).length;
    const activeCount = bookings.filter(b => b.arrival_date <= today && b.checkout_date > today).length;

    return (
        <>
            <Head title="Vezérlőpult – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <header className="sticky top-0 z-20 border-b border-gray-800 bg-gray-950/95 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-tight">Vadása Admin</span>
                    <Link
                        href={admin.logout.url()}
                        method="post"
                        as="button"
                        className="text-xs text-gray-400 hover:text-white transition"
                    >
                        Kijelentkezés
                    </Link>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                    {flash?.success && (
                        <div className="mb-6 rounded-lg bg-green-500/10 border border-green-500/20 px-4 py-3 text-sm text-green-400">
                            {flash.success}
                        </div>
                    )}

                    <div className="mb-6">
                        <h1 className="text-xl font-semibold">Vezérlőpult</h1>
                        <p className="text-sm text-gray-400 mt-0.5">Vadása Villa – foglalások és beállítások</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                        <StatCard label="Összes foglalás" value={String(bookings.length)} />
                        <StatCard label="Bevétel" value={`${totalRevenue.toLocaleString('hu-HU')} Ft`} />
                        <StatCard label="Közelgő" value={String(upcomingCount)} sub="foglalás" />
                        <StatCard label="Jelenleg bent" value={String(activeCount)} sub="vendég" />
                    </div>

                    {/* Main layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                        {/* Left column: Calendar + Bookings */}
                        <div className="lg:col-span-2 space-y-8">
                            <section>
                                <SectionHeader title="Naptár" subtitle="Foglalások apartmanonként." />
                                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                                    <BookingCalendar bookings={bookings} blockedPeriods={blockedPeriods} />
                                </div>
                            </section>

                            <section>
                                <SectionHeader
                                    title="Foglalások"
                                    subtitle={bookings.length > 0 ? `${bookings.length} foglalás összesen` : undefined}
                                />
                                {bookings.length === 0 ? (
                                    <div className="bg-gray-900 border border-gray-800 rounded-2xl px-6 py-10 text-center text-sm text-gray-500">
                                        Még nincs foglalás.
                                    </div>
                                ) : (
                                    <div className="space-y-3 max-h-170 overflow-y-auto pr-1">
                                        {bookings.map((booking) => (
                                            <BookingCard key={booking.id} booking={booking} />
                                        ))}
                                    </div>
                                )}
                            </section>
                        </div>

                        {/* Right column: Settings */}
                        <div className="space-y-8 lg:sticky lg:top-20">
                            {/* Prices */}
                            <section>
                                <SectionHeader title="Apartman árak" subtitle="Éjszakánkénti ár apartmanonként." />
                                <div className="bg-gray-900 border border-gray-800 rounded-2xl px-5">
                                    {apartments.map((apartment) => (
                                        <ApartmentPriceRow key={apartment.id} apartment={apartment} />
                                    ))}
                                </div>
                            </section>

                            {/* Names */}
                            <section>
                                <SectionHeader title="Apartman nevek" subtitle="Szerkeszd mindhárom nyelven." />
                                <div className="space-y-3">
                                    {apartments.map((apartment) => (
                                        <ApartmentNameForm key={apartment.id} apartment={apartment} />
                                    ))}
                                </div>
                            </section>

                            {/* Date blocking */}
                            <section>
                                <SectionHeader title="Dátumzárolás" subtitle="Tedd foglaltak bizonyos napokat." />
                                <Form
                                    {...admin.blockedPeriods.store.form()}
                                    className="bg-gray-900 border border-gray-800 rounded-2xl px-5 py-4 space-y-3"
                                >
                                    {({ processing }) => (
                                        <>
                                            <div>
                                                <label className="text-xs text-gray-500 mb-1 block">Apartman</label>
                                                <select
                                                    name="apartment_id"
                                                    className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                                                >
                                                    {apartments.map((apt) => (
                                                        <option key={apt.id} value={apt.id}>{apt.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <label className="text-xs text-gray-500 mb-1 block">Kezdő nap</label>
                                                    <input
                                                        type="date"
                                                        name="start_date"
                                                        className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-xs text-gray-500 mb-1 block">Záró nap</label>
                                                    <input
                                                        type="date"
                                                        name="end_date"
                                                        className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-500 mb-1 block">Megjegyzés <span className="text-gray-600">(opcionális)</span></label>
                                                <input
                                                    type="text"
                                                    name="note"
                                                    placeholder="pl. Karbantartás, Saját használat…"
                                                    className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-4 py-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                            >
                                                {processing ? 'Zárolás…' : 'Zárolás'}
                                            </button>
                                        </>
                                    )}
                                </Form>

                                {blockedPeriods.length > 0 && (
                                    <div className="mt-3 space-y-2">
                                        {blockedPeriods.map((bp) => (
                                            <div key={bp.id} className="flex items-center justify-between bg-gray-900 border border-gray-800 border-dashed rounded-xl px-4 py-2.5 gap-3">
                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium text-gray-300 truncate">{bp.apartment_name}</p>
                                                    <p className="text-xs text-gray-500 mt-0.5 tabular-nums">{bp.start_date} → {bp.end_date}</p>
                                                    {bp.note && <p className="text-xs text-gray-600 mt-0.5 italic truncate">{bp.note}</p>}
                                                </div>
                                                <button
                                                    onClick={() => router.delete(admin.blockedPeriods.destroy.url(bp), { preserveScroll: true })}
                                                    className="text-gray-600 hover:text-red-400 transition text-lg leading-none shrink-0"
                                                    title="Feloldás"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>

                            {/* Promo codes */}
                            <section>
                                <SectionHeader title="Promóciós kódok" subtitle="Csak az itt létrehozott kódok működnek. Felhasználóknak kézzel kell megadni őket." />
                                <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
                                    {/* Existing codes */}
                                    {promoCodes.length > 0 && (
                                        <div className="divide-y divide-gray-800">
                                            {promoCodes.map((pc) => (
                                                <div key={pc.id} className="flex items-center gap-3 px-5 py-3.5">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-mono text-sm font-semibold text-white tracking-wider">{pc.code}</span>
                                                            <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${pc.is_active ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-500'}`}>
                                                                {pc.is_active ? 'Aktív' : 'Inaktív'}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-0.5">
                                                            {pc.label} · {pc.type === 'pct' ? `${pc.value}%` : `${pc.value.toLocaleString('hu-HU')} Ft`} kedvezmény
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={() => router.patch(admin.promoCodes.toggle.url(pc), {}, { preserveScroll: true })}
                                                        className="text-xs text-gray-400 hover:text-white transition px-2 py-1 rounded hover:bg-gray-800"
                                                    >
                                                        {pc.is_active ? 'Kikapcsol' : 'Bekapcsol'}
                                                    </button>
                                                    <button
                                                        onClick={() => { if (confirm(`Törlöd a(z) "${pc.code}" kódot?`)) router.delete(admin.promoCodes.destroy.url(pc), { preserveScroll: true }); }}
                                                        className="text-xs text-red-500 hover:text-red-400 transition px-2 py-1 rounded hover:bg-gray-800"
                                                    >
                                                        Törlés
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {/* Add new code */}
                                    <Form
                                        {...admin.promoCodes.store.form()}
                                        className={`px-5 py-4 ${promoCodes.length > 0 ? 'border-t border-gray-800' : ''}`}
                                        setDefaultsOnSuccess
                                    >
                                        {({ processing }) => (
                                            <div className="space-y-3">
                                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Új kód hozzáadása</p>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="text"
                                                        name="code"
                                                        placeholder="Pl. SUMMER20"
                                                        className="rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white uppercase placeholder:normal-case placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-white/20 font-mono tracking-wider"
                                                        style={{ textTransform: 'uppercase' }}
                                                    />
                                                    <input
                                                        type="text"
                                                        name="label"
                                                        placeholder="Leírás (pl. Nyári akció)"
                                                        className="rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-white/20"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <select
                                                        name="type"
                                                        defaultValue="pct"
                                                        className="rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                                                    >
                                                        <option value="pct">Százalék (%)</option>
                                                        <option value="flat">Fix összeg (Ft)</option>
                                                    </select>
                                                    <div className="relative">
                                                        <input
                                                            type="number"
                                                            name="value"
                                                            placeholder="Érték"
                                                            min={1}
                                                            max={100}
                                                            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-1.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-white/20 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-4 py-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                                >
                                                    {processing ? 'Létrehozás…' : 'Kód létrehozása'}
                                                </button>
                                            </div>
                                        )}
                                    </Form>
                                </div>
                            </section>

                            {/* Payment */}
                            <section>
                                <SectionHeader title="Fizetési módok" subtitle="Elérhető fizetési lehetőségek." />
                                <Form
                                    {...admin.settings.update.form()}
                                    className="bg-gray-900 border border-gray-800 rounded-2xl px-5"
                                    setDefaultsOnSuccess
                                >
                                    {({ processing, recentlySuccessful }) => (
                                        <>
                                            {([
                                                { key: 'payment_bank_transfer_enabled', label: 'Banki átutalás', meta: 'SEPA / EU átutalás', enabled: paymentSettings.bank_transfer },
                                                { key: 'payment_card_enabled', label: 'Bankkártya', meta: 'Visa, Mastercard, Amex', enabled: paymentSettings.card },
                                            ] as const).map(({ key, label, meta, enabled }, i, arr) => (
                                                <div key={key} className={`flex items-center justify-between py-4 ${i < arr.length - 1 ? 'border-b border-gray-800' : ''}`}>
                                                    <div>
                                                        <p className="text-sm font-medium text-white">{label}</p>
                                                        <p className="text-xs text-gray-500 mt-0.5">{meta}</p>
                                                    </div>
                                                    <label className="relative inline-flex items-center cursor-pointer ml-4">
                                                        <input
                                                            type="checkbox"
                                                            name={key}
                                                            defaultChecked={enabled}
                                                            value="1"
                                                            className="sr-only peer"
                                                        />
                                                        <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600" />
                                                    </label>
                                                </div>
                                            ))}
                                            <div className="py-3.5 border-t border-gray-800">
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="rounded-lg bg-white text-gray-950 text-xs font-semibold px-4 py-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                                >
                                                    {processing ? 'Mentés…' : recentlySuccessful ? 'Mentve ✓' : 'Mentés'}
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}

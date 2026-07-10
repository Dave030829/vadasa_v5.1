import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminNav from '@/components/AdminNav';
import FlashBanner from '@/components/FlashBanner';
import SectionHeader from '@/components/SectionHeader';
import admin from '@/routes/admin';

type Stats = {
    total: number;
    upcoming: number;
    active: number;
};

type PendingPayments = {
    count: number;
    expiredCount: number;
};

type MonthPoint = {
    month: string;
    amount?: number;
    nights?: number;
};

type UpcomingArrival = {
    id: number;
    confirmation_code: string;
    arrival_date: string;
    checkout_date: string;
    nights_stay: number;
    apartment_name: string;
    guest_name: string;
};

type Props = {
    stats: Stats;
    revenueHuf: number;
    pendingPayments: PendingPayments;
    monthlyRevenue: MonthPoint[];
    monthlyNights: MonthPoint[];
    upcomingArrivals: UpcomingArrival[];
};

type Flash = {
    success?: string;
};

const MONTH_LABELS = [
    'jan',
    'febr',
    'márc',
    'ápr',
    'máj',
    'jún',
    'júl',
    'aug',
    'szept',
    'okt',
    'nov',
    'dec',
];

function formatMonth(month: string): string {
    const [, m] = month.split('-').map(Number);

    return MONTH_LABELS[m - 1];
}

function StatCard({
    label,
    value,
    sub,
}: {
    label: string;
    value: string;
    sub?: string;
}) {
    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 px-5 py-4">
            <p className="text-xs tracking-wide text-gray-500 uppercase">
                {label}
            </p>
            <p className="mt-2 text-2xl leading-none font-semibold text-white tabular-nums">
                {value}
                {sub && (
                    <span className="ml-1.5 text-sm font-normal text-gray-400">
                        {sub}
                    </span>
                )}
            </p>
        </div>
    );
}

function UpcomingRow({ arrival }: { arrival: UpcomingArrival }) {
    return (
        <div className="flex items-center justify-between gap-3 border-b border-gray-800 px-5 py-3.5 last:border-0">
            <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                    {arrival.guest_name}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                    {arrival.apartment_name} · {arrival.nights_stay} éjszaka
                </p>
            </div>
            <div className="shrink-0 text-right">
                <p className="text-xs font-medium text-gray-300 tabular-nums">
                    {arrival.arrival_date}
                </p>
                <p className="mt-0.5 font-mono text-xs text-amber-400">
                    {arrival.confirmation_code}
                </p>
            </div>
        </div>
    );
}

function MonthlyBarChart({
    title,
    points,
    color,
    valueOf,
    formatValue,
}: {
    title: string;
    points: MonthPoint[];
    color: '#34d399' | '#60a5fa';
    valueOf: (point: MonthPoint) => number;
    formatValue: (value: number) => string;
}) {
    const [hovered, setHovered] = useState<number | null>(null);
    const max = Math.max(1, ...points.map(valueOf));

    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="mb-5 text-xs font-semibold tracking-wide text-gray-400 uppercase">
                {title}
            </p>
            <div className="flex items-end gap-1" style={{ height: 120 }}>
                {points.map((point, i) => {
                    const value = valueOf(point);
                    const heightPct =
                        value > 0 ? Math.max((value / max) * 100, 3) : 0;

                    return (
                        <div
                            key={point.month}
                            className="relative flex h-full flex-1 items-end"
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {hovered === i && (
                                <div className="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-lg border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-center text-xs whitespace-nowrap text-white shadow-lg">
                                    <p className="font-semibold">
                                        {formatValue(value)}
                                    </p>
                                    <p className="text-gray-400 capitalize">
                                        {formatMonth(point.month)}
                                    </p>
                                </div>
                            )}
                            <div
                                className="w-full rounded-t transition-opacity"
                                style={{
                                    height: `${heightPct}%`,
                                    backgroundColor: color,
                                    opacity:
                                        hovered === null || hovered === i
                                            ? 1
                                            : 0.35,
                                }}
                            />
                        </div>
                    );
                })}
            </div>
            <div className="mt-2 flex gap-1">
                {points.map((point, i) => (
                    <div key={point.month} className="flex-1 text-center">
                        {i % 2 === 0 && (
                            <span className="text-[9px] text-gray-600 capitalize">
                                {formatMonth(point.month)}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Dashboard({
    stats,
    revenueHuf,
    pendingPayments,
    monthlyRevenue,
    monthlyNights,
    upcomingArrivals,
}: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    return (
        <>
            <Head title="Vezérlőpult – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <AdminNav />

                <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                    <FlashBanner message={flash?.success} />

                    <div className="mb-6">
                        <h1 className="text-xl font-semibold">Vezérlőpult</h1>
                        <p className="mt-0.5 text-sm text-gray-400">
                            Vadása Villa – áttekintés
                        </p>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <StatCard
                            label="Összes foglalás"
                            value={String(stats.total)}
                        />
                        <StatCard
                            label="Közelgő"
                            value={String(stats.upcoming)}
                            sub="foglalás"
                        />
                        <StatCard
                            label="Jelenleg bent"
                            value={String(stats.active)}
                            sub="vendég"
                        />
                        <StatCard
                            label="Bevétel"
                            value={`${revenueHuf.toLocaleString('hu-HU')} Ft`}
                        />
                    </div>

                    {pendingPayments.count > 0 && (
                        <Link
                            href={`${admin.bookings.index.url()}?status=pending`}
                            className="mb-8 flex items-center justify-between gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-5 py-4 transition hover:border-amber-500/40"
                        >
                            <div>
                                <p className="text-sm font-medium text-amber-400">
                                    {pendingPayments.count} foglalás vár
                                    fizetésre
                                </p>
                                {pendingPayments.expiredCount > 0 && (
                                    <p className="mt-0.5 text-xs text-amber-400/70">
                                        {pendingPayments.expiredCount} lejárt
                                        a 72 órás határidőn
                                    </p>
                                )}
                            </div>
                            <span className="shrink-0 text-xs font-medium text-amber-400">
                                Megnézem →
                            </span>
                        </Link>
                    )}

                    <section className="mb-8">
                        <SectionHeader
                            title="Közelgő érkezések"
                            action={
                                <Link
                                    href={admin.bookings.index.url()}
                                    className="text-xs font-medium text-gray-400 transition hover:text-white"
                                >
                                    Összes foglalás →
                                </Link>
                            }
                        />
                        {upcomingArrivals.length === 0 ? (
                            <div className="rounded-2xl border border-gray-800 bg-gray-900 px-6 py-10 text-center text-sm text-gray-500">
                                Nincs közelgő érkezés.
                            </div>
                        ) : (
                            <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
                                {upcomingArrivals.map((arrival) => (
                                    <UpcomingRow
                                        key={arrival.id}
                                        arrival={arrival}
                                    />
                                ))}
                            </div>
                        )}
                    </section>

                    <section>
                        <SectionHeader
                            title="Trendek"
                            subtitle="Utolsó 12 hónap, érkezés hónapja szerint."
                        />
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            <MonthlyBarChart
                                title="Bevétel havi bontásban"
                                points={monthlyRevenue}
                                color="#34d399"
                                valueOf={(p) => p.amount ?? 0}
                                formatValue={(v) =>
                                    `${v.toLocaleString('hu-HU')} Ft`
                                }
                            />
                            <MonthlyBarChart
                                title="Foglalt éjszakák havonta"
                                points={monthlyNights}
                                color="#60a5fa"
                                valueOf={(p) => p.nights ?? 0}
                                formatValue={(v) => `${v} éjszaka`}
                            />
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}

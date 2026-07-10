import { useState } from 'react';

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

export const HU_MONTHS = [
    'január',
    'február',
    'március',
    'április',
    'május',
    'június',
    'július',
    'augusztus',
    'szeptember',
    'október',
    'november',
    'december',
];

export const HU_DOW = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];

const PALETTE = [
    { solid: '#6366f1', muted: 'rgba(99,102,241,0.12)' }, // indigo
    { solid: '#10b981', muted: 'rgba(16,185,129,0.12)' }, // emerald
    { solid: '#8b5cf6', muted: 'rgba(139,92,246,0.12)' }, // violet
    { solid: '#f59e0b', muted: 'rgba(245,158,11,0.12)' }, // amber
    { solid: '#ef4444', muted: 'rgba(239,68,68,0.12)' }, // red
];

export function parseDay(s: string): Date {
    const [y, m, d] = s.split('-').map(Number);

    return new Date(y, m - 1, d);
}

export default function BookingCalendar({
    bookings,
    blockedPeriods = [],
}: {
    bookings: Booking[];
    blockedPeriods?: BlockedPeriod[];
}) {
    const today = new Date();
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());
    const [selected, setSelected] = useState<Booking | null>(null);

    const apartments = [
        ...new Set([
            ...bookings.map((b) => b.apartment.name),
            ...blockedPeriods.map((bp) => bp.apartment_name),
        ]),
    ].sort();
    const colorFor = (name: string) =>
        PALETTE[apartments.indexOf(name) % PALETTE.length];

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 1); // exclusive upper bound

    const isCurrentMonth =
        today.getFullYear() === year && today.getMonth() === month;

    const [selectedBlock, setSelectedBlock] = useState<BlockedPeriod | null>(
        null,
    );

    const prevMonth = () => {
        if (month === 0) {
            setYear((y) => y - 1);
            setMonth(11);
        } else {
setMonth((m) => m - 1);
}
    };
    const nextMonth = () => {
        if (month === 11) {
            setYear((y) => y + 1);
            setMonth(0);
        } else {
setMonth((m) => m + 1);
}
    };

    const aptBookings = (aptName: string) =>
        bookings.filter((b) => {
            if (b.apartment.name !== aptName) {
return false;
}

            return (
                parseDay(b.arrival_date) < monthEnd &&
                parseDay(b.checkout_date) > monthStart
            );
        });

    const aptBlocks = (aptName: string) =>
        blockedPeriods.filter((bp) => {
            if (bp.apartment_name !== aptName) {
return false;
}

            const endExclusive = new Date(
                parseDay(bp.end_date).getTime() + 86_400_000,
            );

            return (
                parseDay(bp.start_date) < monthEnd && endExclusive > monthStart
            );
        });

    const barProps = (booking: Booking) => {
        const arrival = parseDay(booking.arrival_date);
        const checkout = parseDay(booking.checkout_date);
        const clampStart = arrival < monthStart ? monthStart : arrival;
        const clampEnd = checkout > monthEnd ? monthEnd : checkout;
        const startDay = clampStart.getDate() - 1; // 0-indexed
        const span = Math.round(
            (clampEnd.getTime() - clampStart.getTime()) / 86_400_000,
        );

        return {
            leftPct: (startDay / daysInMonth) * 100,
            widthPct: (span / daysInMonth) * 100,
            capLeft: arrival >= monthStart,
            capRight: checkout <= monthEnd,
        };
    };

    const blockBarProps = (bp: BlockedPeriod) => {
        const start = parseDay(bp.start_date);
        const endExclusive = new Date(
            parseDay(bp.end_date).getTime() + 86_400_000,
        ); // end_date inclusive
        const clampStart = start < monthStart ? monthStart : start;
        const clampEnd = endExclusive > monthEnd ? monthEnd : endExclusive;
        const startDay = clampStart.getDate() - 1;
        const span = Math.round(
            (clampEnd.getTime() - clampStart.getTime()) / 86_400_000,
        );

        return {
            leftPct: (startDay / daysInMonth) * 100,
            widthPct: (span / daysInMonth) * 100,
            capLeft: start >= monthStart,
            capRight: endExclusive <= monthEnd,
        };
    };

    return (
        <div>
            {/* Month navigation */}
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold text-white">
                    {year}. {HU_MONTHS[month]}
                </h2>
                <div className="flex items-center gap-1">
                    <button
                        onClick={prevMonth}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-lg leading-none text-gray-400 transition hover:bg-gray-800 hover:text-white"
                    >
                        ‹
                    </button>
                    <button
                        onClick={() => {
                            setYear(today.getFullYear());
                            setMonth(today.getMonth());
                        }}
                        className="h-8 rounded-lg px-3 text-xs text-gray-400 transition hover:bg-gray-800 hover:text-white"
                    >
                        Hónap
                    </button>
                    <button
                        onClick={nextMonth}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-lg leading-none text-gray-400 transition hover:bg-gray-800 hover:text-white"
                    >
                        ›
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="-mx-1 overflow-x-auto px-1">
                <div style={{ minWidth: 560 }}>
                    {/* Day-number header row */}
                    <div className="mb-1 flex">
                        <div className="shrink-0" style={{ width: 120 }} />
                        <div className="relative flex-1">
                            <div
                                className="grid"
                                style={{
                                    gridTemplateColumns: `repeat(${daysInMonth}, 1fr)`,
                                }}
                            >
                                {days.map((d) => {
                                    const dow = new Date(
                                        year,
                                        month,
                                        d,
                                    ).getDay();
                                    const isWeekend = dow === 0 || dow === 6;
                                    const isToday =
                                        isCurrentMonth && d === today.getDate();

                                    return (
                                        <div
                                            key={d}
                                            className="flex flex-col items-center gap-0.5 pb-1.5"
                                        >
                                            <span className="text-[9px] leading-none text-gray-600">
                                                {HU_DOW[dow]}
                                            </span>
                                            <span
                                                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] leading-none font-medium ${
                                                    isToday
                                                        ? 'bg-white font-bold text-gray-950'
                                                        : isWeekend
                                                          ? 'text-gray-500'
                                                          : 'text-gray-400'
                                                }`}
                                            >
                                                {d}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Apartment rows */}
                    <div className="overflow-hidden rounded-xl border border-gray-800">
                        {apartments.length === 0 ? (
                            <div className="px-6 py-8 text-center text-sm text-gray-500">
                                Nincsenek foglalások ebben a hónapban.
                            </div>
                        ) : (
                            apartments.map((aptName, aptIdx) => {
                                const color = colorFor(aptName);
                                const rowBookings = aptBookings(aptName);
                                const rowBlocks = aptBlocks(aptName);
                                const isLast = aptIdx === apartments.length - 1;

                                return (
                                    <div
                                        key={aptName}
                                        className={`flex items-stretch ${!isLast ? 'border-b border-gray-800' : ''}`}
                                        style={{ minHeight: 52 }}
                                    >
                                        {/* Apartment label */}
                                        <div
                                            className="flex shrink-0 items-center gap-2 border-r border-gray-800 px-3"
                                            style={{
                                                width: 120,
                                                backgroundColor: color.muted,
                                            }}
                                        >
                                            <div
                                                className="h-2 w-2 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        color.solid,
                                                }}
                                            />
                                            <span className="line-clamp-2 text-xs leading-tight font-medium text-gray-200">
                                                {aptName}
                                            </span>
                                        </div>

                                        {/* Timeline */}
                                        <div className="relative flex-1">
                                            {/* Day-column grid lines */}
                                            <div
                                                className="absolute inset-0 grid"
                                                style={{
                                                    gridTemplateColumns: `repeat(${daysInMonth}, 1fr)`,
                                                }}
                                            >
                                                {days.map((d) => {
                                                    const dow = new Date(
                                                        year,
                                                        month,
                                                        d,
                                                    ).getDay();
                                                    const isWeekend =
                                                        dow === 0 || dow === 6;
                                                    const isToday =
                                                        isCurrentMonth &&
                                                        d === today.getDate();

                                                    return (
                                                        <div
                                                            key={d}
                                                            className={`border-r border-gray-800/40 last:border-r-0 ${isWeekend ? 'bg-gray-800/25' : ''}`}
                                                            style={
                                                                isToday
                                                                    ? {
                                                                          backgroundColor:
                                                                              'rgba(255,255,255,0.04)',
                                                                      }
                                                                    : undefined
                                                            }
                                                        />
                                                    );
                                                })}
                                            </div>

                                            {/* Today vertical line */}
                                            {isCurrentMonth && (
                                                <div
                                                    className="pointer-events-none absolute top-0 bottom-0 z-10 w-px"
                                                    style={{
                                                        left: `${((today.getDate() - 0.5) / daysInMonth) * 100}%`,
                                                        backgroundColor:
                                                            'rgba(255,255,255,0.15)',
                                                    }}
                                                />
                                            )}

                                            {/* Blocked period bars */}
                                            {rowBlocks.map((bp) => {
                                                const {
                                                    leftPct,
                                                    widthPct,
                                                    capLeft,
                                                    capRight,
                                                } = blockBarProps(bp);
                                                const isSelBlock =
                                                    selectedBlock?.id === bp.id;

                                                return (
                                                    <button
                                                        key={`block-${bp.id}`}
                                                        onClick={() => {
                                                            setSelected(null);
                                                            setSelectedBlock(
                                                                isSelBlock
                                                                    ? null
                                                                    : bp,
                                                            );
                                                        }}
                                                        style={{
                                                            position:
                                                                'absolute',
                                                            top: '50%',
                                                            transform:
                                                                'translateY(-50%)',
                                                            left: `calc(${leftPct}% + ${capLeft ? 3 : 0}px)`,
                                                            width: `calc(${widthPct}% - ${(capLeft ? 3 : 0) + (capRight ? 3 : 0)}px)`,
                                                            height: 30,
                                                            backgroundColor:
                                                                'rgba(75,85,99,0.5)',
                                                            border: '1px dashed rgba(156,163,175,0.45)',
                                                            borderRadius: `${capLeft ? 5 : 0}px ${capRight ? 5 : 0}px ${capRight ? 5 : 0}px ${capLeft ? 5 : 0}px`,
                                                            boxShadow:
                                                                isSelBlock
                                                                    ? '0 0 0 2px rgba(255,255,255,0.25)'
                                                                    : 'none',
                                                            zIndex: 1,
                                                        }}
                                                        className="flex cursor-pointer items-center overflow-hidden px-2 transition-all hover:brightness-125"
                                                    >
                                                        <span className="truncate text-[10px] leading-none font-medium text-gray-300">
                                                            {bp.note ??
                                                                'Zárolt'}
                                                        </span>
                                                    </button>
                                                );
                                            })}

                                            {/* Booking bars */}
                                            {rowBookings.map((booking) => {
                                                const {
                                                    leftPct,
                                                    widthPct,
                                                    capLeft,
                                                    capRight,
                                                } = barProps(booking);
                                                const isSelected =
                                                    selected?.id === booking.id;

                                                return (
                                                    <button
                                                        key={booking.id}
                                                        onClick={() => {
                                                            setSelectedBlock(
                                                                null,
                                                            );
                                                            setSelected(
                                                                isSelected
                                                                    ? null
                                                                    : booking,
                                                            );
                                                        }}
                                                        style={{
                                                            position:
                                                                'absolute',
                                                            top: '50%',
                                                            transform:
                                                                'translateY(-50%)',
                                                            left: `calc(${leftPct}% + ${capLeft ? 3 : 0}px)`,
                                                            width: `calc(${widthPct}% - ${(capLeft ? 3 : 0) + (capRight ? 3 : 0)}px)`,
                                                            height: 30,
                                                            backgroundColor:
                                                                color.solid,
                                                            borderRadius: `${capLeft ? 5 : 0}px ${capRight ? 5 : 0}px ${capRight ? 5 : 0}px ${capLeft ? 5 : 0}px`,
                                                            opacity: isSelected
                                                                ? 1
                                                                : 0.82,
                                                            boxShadow:
                                                                isSelected
                                                                    ? `0 0 0 2px rgba(255,255,255,0.35)`
                                                                    : 'none',
                                                            zIndex: isSelected
                                                                ? 2
                                                                : 1,
                                                        }}
                                                        className="flex cursor-pointer items-center overflow-hidden px-2 transition-all hover:opacity-100"
                                                    >
                                                        <span className="truncate text-[10px] leading-none font-semibold text-white">
                                                            {
                                                                booking.guest
                                                                    .last_name
                                                            }{' '}
                                                            {booking.guest.first_name.charAt(
                                                                0,
                                                            )}
                                                            .
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Selected blocked period detail panel */}
            {selectedBlock && (
                <div
                    className="mt-4 rounded-xl border border-gray-700/60 p-4"
                    style={{ backgroundColor: 'rgba(75,85,99,0.12)' }}
                >
                    <div className="mb-3 flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="h-3 w-3 shrink-0 rounded-full bg-gray-500" />
                            <span className="text-sm font-semibold text-white">
                                {selectedBlock.apartment_name}
                            </span>
                            <span className="rounded border border-dashed border-gray-700/60 bg-gray-700/60 px-2 py-0.5 text-xs text-gray-400">
                                Zárolt időszak
                            </span>
                        </div>
                        <button
                            onClick={() => setSelectedBlock(null)}
                            className="ml-4 shrink-0 text-xl leading-none text-gray-500 transition hover:text-white"
                        >
                            ×
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <p className="mb-1.5 text-[10px] tracking-widest text-gray-500 uppercase">
                                Időszak
                            </p>
                            <p className="text-sm font-semibold text-white">
                                {selectedBlock.start_date} →{' '}
                                {selectedBlock.end_date}
                            </p>
                        </div>
                        {selectedBlock.note && (
                            <div>
                                <p className="mb-1.5 text-[10px] tracking-widest text-gray-500 uppercase">
                                    Megjegyzés
                                </p>
                                <p className="text-sm text-gray-200">
                                    {selectedBlock.note}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Selected booking detail panel */}
            {selected && (
                <div
                    className="mt-4 rounded-xl border p-4"
                    style={{
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        borderColor: `${colorFor(selected.apartment.name).solid}40`,
                    }}
                >
                    <div className="mb-3 flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                            <div
                                className="h-3 w-3 shrink-0 rounded-full"
                                style={{
                                    backgroundColor: colorFor(
                                        selected.apartment.name,
                                    ).solid,
                                }}
                            />
                            <span className="text-sm font-semibold text-white">
                                {selected.apartment.name}
                            </span>
                            <span className="rounded bg-amber-400/10 px-2 py-0.5 font-mono text-xs text-amber-400">
                                {selected.confirmation_code}
                            </span>
                        </div>
                        <button
                            onClick={() => setSelected(null)}
                            className="ml-4 shrink-0 text-xl leading-none text-gray-500 transition hover:text-white"
                        >
                            ×
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <p className="mb-1.5 text-[10px] tracking-widest text-gray-500 uppercase">
                                Vendég
                            </p>
                            <p className="text-sm font-semibold text-white">
                                {selected.guest.last_name}{' '}
                                {selected.guest.first_name}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-400">
                                {selected.guest.email}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500">
                                {selected.guest.phone_number} ·{' '}
                                {selected.guest.country}
                            </p>
                        </div>
                        <div>
                            <p className="mb-1.5 text-[10px] tracking-widest text-gray-500 uppercase">
                                Időszak
                            </p>
                            <p className="text-sm font-semibold text-white">
                                {selected.nights_stay} éjszaka
                            </p>
                            <p className="mt-0.5 text-xs text-gray-400">
                                {selected.arrival_date}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500">
                                → {selected.checkout_date}
                            </p>
                        </div>
                        <div>
                            <p className="mb-1.5 text-[10px] tracking-widest text-gray-500 uppercase">
                                Összegzés
                            </p>
                            <p className="text-sm font-semibold text-white">
                                {selected.total_price.toLocaleString('hu-HU')}{' '}
                                Ft
                            </p>
                            <p className="mt-0.5 text-xs text-gray-400">
                                {selected.payment_method === 'card'
                                    ? 'Bankkártya'
                                    : 'Átutalás'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

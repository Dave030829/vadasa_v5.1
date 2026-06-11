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
    guest: { first_name: string; last_name: string; email: string; phone_number: string; country: string };
};

type BlockedPeriod = {
    id: number;
    apartment_id: number;
    apartment_name: string;
    start_date: string;
    end_date: string;
    note: string | null;
};

const HU_MONTHS = [
    'január', 'február', 'március', 'április', 'május', 'június',
    'július', 'augusztus', 'szeptember', 'október', 'november', 'december',
];

const HU_DOW = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];

const PALETTE = [
    { solid: '#6366f1', muted: 'rgba(99,102,241,0.12)' },   // indigo
    { solid: '#10b981', muted: 'rgba(16,185,129,0.12)' },   // emerald
    { solid: '#8b5cf6', muted: 'rgba(139,92,246,0.12)' },   // violet
    { solid: '#f59e0b', muted: 'rgba(245,158,11,0.12)' },   // amber
    { solid: '#ef4444', muted: 'rgba(239,68,68,0.12)' },    // red
];

function parseDay(s: string): Date {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
}

export default function BookingCalendar({ bookings, blockedPeriods = [] }: { bookings: Booking[]; blockedPeriods?: BlockedPeriod[] }) {
    const today = new Date();
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());
    const [selected, setSelected] = useState<Booking | null>(null);

    const apartments = [...new Set([
        ...bookings.map((b) => b.apartment.name),
        ...blockedPeriods.map((bp) => bp.apartment_name),
    ])].sort();
    const colorFor = (name: string) => PALETTE[apartments.indexOf(name) % PALETTE.length];

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 1); // exclusive upper bound

    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    const [selectedBlock, setSelectedBlock] = useState<BlockedPeriod | null>(null);

    const prevMonth = () => {
        if (month === 0) { setYear((y) => y - 1); setMonth(11); }
        else setMonth((m) => m - 1);
    };
    const nextMonth = () => {
        if (month === 11) { setYear((y) => y + 1); setMonth(0); }
        else setMonth((m) => m + 1);
    };

    const aptBookings = (aptName: string) =>
        bookings.filter((b) => {
            if (b.apartment.name !== aptName) return false;
            return parseDay(b.arrival_date) < monthEnd && parseDay(b.checkout_date) > monthStart;
        });

    const aptBlocks = (aptName: string) =>
        blockedPeriods.filter((bp) => {
            if (bp.apartment_name !== aptName) return false;
            const endExclusive = new Date(parseDay(bp.end_date).getTime() + 86_400_000);
            return parseDay(bp.start_date) < monthEnd && endExclusive > monthStart;
        });

    const barProps = (booking: Booking) => {
        const arrival = parseDay(booking.arrival_date);
        const checkout = parseDay(booking.checkout_date);
        const clampStart = arrival < monthStart ? monthStart : arrival;
        const clampEnd = checkout > monthEnd ? monthEnd : checkout;
        const startDay = clampStart.getDate() - 1; // 0-indexed
        const span = Math.round((clampEnd.getTime() - clampStart.getTime()) / 86_400_000);
        return {
            leftPct: (startDay / daysInMonth) * 100,
            widthPct: (span / daysInMonth) * 100,
            capLeft: arrival >= monthStart,
            capRight: checkout <= monthEnd,
        };
    };

    const blockBarProps = (bp: BlockedPeriod) => {
        const start = parseDay(bp.start_date);
        const endExclusive = new Date(parseDay(bp.end_date).getTime() + 86_400_000); // end_date inclusive
        const clampStart = start < monthStart ? monthStart : start;
        const clampEnd = endExclusive > monthEnd ? monthEnd : endExclusive;
        const startDay = clampStart.getDate() - 1;
        const span = Math.round((clampEnd.getTime() - clampStart.getTime()) / 86_400_000);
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
            <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-semibold text-white">
                    {year}. {HU_MONTHS[month]}
                </h2>
                <div className="flex items-center gap-1">
                    <button
                        onClick={prevMonth}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition text-lg leading-none"
                    >
                        ‹
                    </button>
                    <button
                        onClick={() => { setYear(today.getFullYear()); setMonth(today.getMonth()); }}
                        className="px-3 h-8 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-gray-800 transition"
                    >
                        Hónap
                    </button>
                    <button
                        onClick={nextMonth}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition text-lg leading-none"
                    >
                        ›
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="overflow-x-auto -mx-1 px-1">
                <div style={{ minWidth: 560 }}>

                    {/* Day-number header row */}
                    <div className="flex mb-1">
                        <div className="shrink-0" style={{ width: 120 }} />
                        <div className="flex-1 relative">
                            <div
                                className="grid"
                                style={{ gridTemplateColumns: `repeat(${daysInMonth}, 1fr)` }}
                            >
                                {days.map((d) => {
                                    const dow = new Date(year, month, d).getDay();
                                    const isWeekend = dow === 0 || dow === 6;
                                    const isToday = isCurrentMonth && d === today.getDate();
                                    return (
                                        <div key={d} className="flex flex-col items-center gap-0.5 pb-1.5">
                                            <span className="text-[9px] text-gray-600 leading-none">
                                                {HU_DOW[dow]}
                                            </span>
                                            <span
                                                className={`text-[11px] leading-none w-5 h-5 flex items-center justify-center rounded-full font-medium ${
                                                    isToday
                                                        ? 'bg-white text-gray-950 font-bold'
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
                    <div className="border border-gray-800 rounded-xl overflow-hidden">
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
                                            className="shrink-0 flex items-center gap-2 px-3 border-r border-gray-800"
                                            style={{ width: 120, backgroundColor: color.muted }}
                                        >
                                            <div
                                                className="w-2 h-2 rounded-full shrink-0"
                                                style={{ backgroundColor: color.solid }}
                                            />
                                            <span className="text-xs font-medium text-gray-200 leading-tight line-clamp-2">
                                                {aptName}
                                            </span>
                                        </div>

                                        {/* Timeline */}
                                        <div className="flex-1 relative">
                                            {/* Day-column grid lines */}
                                            <div
                                                className="absolute inset-0 grid"
                                                style={{ gridTemplateColumns: `repeat(${daysInMonth}, 1fr)` }}
                                            >
                                                {days.map((d) => {
                                                    const dow = new Date(year, month, d).getDay();
                                                    const isWeekend = dow === 0 || dow === 6;
                                                    const isToday = isCurrentMonth && d === today.getDate();
                                                    return (
                                                        <div
                                                            key={d}
                                                            className={`border-r border-gray-800/40 last:border-r-0 ${isWeekend ? 'bg-gray-800/25' : ''}`}
                                                            style={isToday ? { backgroundColor: 'rgba(255,255,255,0.04)' } : undefined}
                                                        />
                                                    );
                                                })}
                                            </div>

                                            {/* Today vertical line */}
                                            {isCurrentMonth && (
                                                <div
                                                    className="absolute top-0 bottom-0 w-px pointer-events-none z-10"
                                                    style={{
                                                        left: `${((today.getDate() - 0.5) / daysInMonth) * 100}%`,
                                                        backgroundColor: 'rgba(255,255,255,0.15)',
                                                    }}
                                                />
                                            )}

                                            {/* Blocked period bars */}
                                            {rowBlocks.map((bp) => {
                                                const { leftPct, widthPct, capLeft, capRight } = blockBarProps(bp);
                                                const isSelBlock = selectedBlock?.id === bp.id;
                                                return (
                                                    <button
                                                        key={`block-${bp.id}`}
                                                        onClick={() => { setSelected(null); setSelectedBlock(isSelBlock ? null : bp); }}
                                                        style={{
                                                            position: 'absolute',
                                                            top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            left: `calc(${leftPct}% + ${capLeft ? 3 : 0}px)`,
                                                            width: `calc(${widthPct}% - ${(capLeft ? 3 : 0) + (capRight ? 3 : 0)}px)`,
                                                            height: 30,
                                                            backgroundColor: 'rgba(75,85,99,0.5)',
                                                            border: '1px dashed rgba(156,163,175,0.45)',
                                                            borderRadius: `${capLeft ? 5 : 0}px ${capRight ? 5 : 0}px ${capRight ? 5 : 0}px ${capLeft ? 5 : 0}px`,
                                                            boxShadow: isSelBlock ? '0 0 0 2px rgba(255,255,255,0.25)' : 'none',
                                                            zIndex: 1,
                                                        }}
                                                        className="flex items-center px-2 overflow-hidden hover:brightness-125 transition-all cursor-pointer"
                                                    >
                                                        <span className="text-gray-300 text-[10px] font-medium truncate leading-none">
                                                            {bp.note ?? 'Zárolt'}
                                                        </span>
                                                    </button>
                                                );
                                            })}

                                            {/* Booking bars */}
                                            {rowBookings.map((booking) => {
                                                const { leftPct, widthPct, capLeft, capRight } = barProps(booking);
                                                const isSelected = selected?.id === booking.id;

                                                return (
                                                    <button
                                                        key={booking.id}
                                                        onClick={() => { setSelectedBlock(null); setSelected(isSelected ? null : booking); }}
                                                        style={{
                                                            position: 'absolute',
                                                            top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            left: `calc(${leftPct}% + ${capLeft ? 3 : 0}px)`,
                                                            width: `calc(${widthPct}% - ${(capLeft ? 3 : 0) + (capRight ? 3 : 0)}px)`,
                                                            height: 30,
                                                            backgroundColor: color.solid,
                                                            borderRadius: `${capLeft ? 5 : 0}px ${capRight ? 5 : 0}px ${capRight ? 5 : 0}px ${capLeft ? 5 : 0}px`,
                                                            opacity: isSelected ? 1 : 0.82,
                                                            boxShadow: isSelected ? `0 0 0 2px rgba(255,255,255,0.35)` : 'none',
                                                            zIndex: isSelected ? 2 : 1,
                                                        }}
                                                        className="flex items-center px-2 overflow-hidden hover:opacity-100 transition-all cursor-pointer"
                                                    >
                                                        <span className="text-white text-[10px] font-semibold truncate leading-none">
                                                            {booking.guest.last_name} {booking.guest.first_name.charAt(0)}.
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
                <div className="mt-4 rounded-xl border border-gray-700/60 p-4" style={{ backgroundColor: 'rgba(75,85,99,0.12)' }}>
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-3 h-3 rounded-full bg-gray-500 shrink-0" />
                            <span className="text-sm font-semibold text-white">{selectedBlock.apartment_name}</span>
                            <span className="text-xs text-gray-400 bg-gray-700/60 px-2 py-0.5 rounded border border-gray-700/60 border-dashed">
                                Zárolt időszak
                            </span>
                        </div>
                        <button onClick={() => setSelectedBlock(null)} className="text-gray-500 hover:text-white transition text-xl leading-none ml-4 shrink-0">×</button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Időszak</p>
                            <p className="text-sm font-semibold text-white">{selectedBlock.start_date} → {selectedBlock.end_date}</p>
                        </div>
                        {selectedBlock.note && (
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Megjegyzés</p>
                                <p className="text-sm text-gray-200">{selectedBlock.note}</p>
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
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                            <div
                                className="w-3 h-3 rounded-full shrink-0"
                                style={{ backgroundColor: colorFor(selected.apartment.name).solid }}
                            />
                            <span className="text-sm font-semibold text-white">{selected.apartment.name}</span>
                            <span className="font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                                {selected.confirmation_code}
                            </span>
                        </div>
                        <button
                            onClick={() => setSelected(null)}
                            className="text-gray-500 hover:text-white transition text-xl leading-none ml-4 shrink-0"
                        >
                            ×
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Vendég</p>
                            <p className="text-sm font-semibold text-white">{selected.guest.last_name} {selected.guest.first_name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{selected.guest.email}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{selected.guest.phone_number} · {selected.guest.country}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Időszak</p>
                            <p className="text-sm font-semibold text-white">{selected.nights_stay} éjszaka</p>
                            <p className="text-xs text-gray-400 mt-0.5">{selected.arrival_date}</p>
                            <p className="text-xs text-gray-500 mt-0.5">→ {selected.checkout_date}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Összegzés</p>
                            <p className="text-sm font-semibold text-white">{selected.total_price.toLocaleString('hu-HU')} Ft</p>
                            <p className="text-xs text-gray-400 mt-0.5">
                                {selected.payment_method === 'card' ? 'Bankkártya' : 'Átutalás'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

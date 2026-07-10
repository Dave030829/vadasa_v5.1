import { useState } from 'react';
import { HU_DOW, HU_MONTHS, parseDay } from '@/components/BookingCalendar';

function toKey(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
}

export default function DateRangePicker({
    startDate,
    endDate,
    onChange,
}: {
    startDate: string;
    endDate: string;
    onChange: (startDate: string, endDate: string) => void;
}) {
    const today = new Date();
    const [year, setYear] = useState(
        startDate ? parseDay(startDate).getFullYear() : today.getFullYear(),
    );
    const [month, setMonth] = useState(
        startDate ? parseDay(startDate).getMonth() : today.getMonth(),
    );
    const [hoverKey, setHoverKey] = useState<string | null>(null);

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

    const handleClick = (key: string) => {
        if (!startDate || (startDate && endDate)) {
            onChange(key, '');
        } else if (key < startDate) {
            onChange(key, startDate);
        } else {
            onChange(startDate, key);
        }
    };

    const inPreviewRange = (key: string) => {
        if (startDate && endDate) {
            return key > startDate && key < endDate;
        }

        if (startDate && hoverKey) {
            const lo = hoverKey < startDate ? hoverKey : startDate;
            const hi = hoverKey < startDate ? startDate : hoverKey;

            return key > lo && key < hi;
        }

        return false;
    };

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDow = new Date(year, month, 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const leadingBlanks = Array.from({ length: firstDow }, (_, i) => i);

    return (
        <div className="rounded-lg border border-gray-700 bg-gray-800 p-4">
            <div className="mb-3 flex items-center gap-2 text-xs">
                <span
                    className={
                        startDate
                            ? 'font-medium text-white tabular-nums'
                            : 'text-gray-600'
                    }
                >
                    {startDate || 'Kezdő nap'}
                </span>
                <span className="text-gray-600">→</span>
                <span
                    className={
                        endDate
                            ? 'font-medium text-white tabular-nums'
                            : 'text-gray-600'
                    }
                >
                    {endDate || 'Záró nap'}
                </span>
            </div>

            <div className="mb-3 flex items-center justify-between">
                <button
                    type="button"
                    onClick={prevMonth}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-gray-400 transition hover:bg-gray-700 hover:text-white"
                >
                    ‹
                </button>
                <span className="text-sm font-medium text-white">
                    {HU_MONTHS[month]} {year}
                </span>
                <button
                    type="button"
                    onClick={nextMonth}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-gray-400 transition hover:bg-gray-700 hover:text-white"
                >
                    ›
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1">
                {HU_DOW.map((d) => (
                    <span
                        key={d}
                        className="flex h-8 items-center justify-center text-xs text-gray-500"
                    >
                        {d}
                    </span>
                ))}
                {leadingBlanks.map((i) => (
                    <span key={`blank-${i}`} />
                ))}
                {days.map((d) => {
                    const key = toKey(new Date(year, month, d));
                    const isStart = key === startDate;
                    const isEnd = key === endDate;
                    const isEdge = isStart || isEnd;
                    const isBetween = inPreviewRange(key);

                    return (
                        <div
                            key={d}
                            className="flex items-center justify-center"
                            onMouseEnter={() => setHoverKey(key)}
                            onMouseLeave={() => setHoverKey(null)}
                        >
                            <button
                                type="button"
                                onClick={() => handleClick(key)}
                                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition ${
                                    isEdge
                                        ? 'bg-white font-semibold text-gray-950'
                                        : isBetween
                                          ? 'bg-white/15 text-white'
                                          : 'text-gray-200 hover:bg-gray-700'
                                }`}
                            >
                                {d}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

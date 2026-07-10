import { useEffect, useRef, useState } from 'react';
import { HU_DOW, HU_MONTHS, parseDay } from '@/components/BookingCalendar';

function toKey(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
}

export default function DatePicker({
    value,
    onChange,
    placeholder = 'Válassz dátumot',
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    const [open, setOpen] = useState(false);
    const [align, setAlign] = useState<'left' | 'right'>('left');
    const ref = useRef<HTMLDivElement>(null);
    const today = new Date();
    const [year, setYear] = useState(
        value ? parseDay(value).getFullYear() : today.getFullYear(),
    );
    const [month, setMonth] = useState(
        value ? parseDay(value).getMonth() : today.getMonth(),
    );

    useEffect(() => {
        if (!open) {
            return;
        }

        const onPointerDown = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('keydown', onKey);

        return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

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

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDow = new Date(year, month, 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const leadingBlanks = Array.from({ length: firstDow }, (_, i) => i);

    const POPUP_WIDTH = 288;
    const VIEWPORT_MARGIN = 16;

    const toggleOpen = () => {
        if (!open && ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const spaceRight = window.innerWidth - rect.left;
            const spaceLeft = rect.right;

            setAlign(
                spaceRight >= POPUP_WIDTH + VIEWPORT_MARGIN ||
                    spaceRight >= spaceLeft
                    ? 'left'
                    : 'right',
            );
        }

        setOpen((o) => !o);
    };

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={toggleOpen}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                    value
                        ? 'border-gray-600 bg-gray-800 text-white'
                        : 'border-gray-700 bg-gray-800 text-gray-400 hover:text-white'
                }`}
            >
                {value || placeholder}
            </button>

            {open && (
                <div
                    className={`absolute top-full z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-gray-700 bg-gray-900 p-4 shadow-xl ${
                        align === 'left' ? 'left-0' : 'right-0'
                    }`}
                >
                    <div className="mb-3 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={prevMonth}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-gray-400 transition hover:bg-gray-800 hover:text-white"
                        >
                            ‹
                        </button>
                        <span className="text-sm font-medium text-white">
                            {HU_MONTHS[month]} {year}
                        </span>
                        <button
                            type="button"
                            onClick={nextMonth}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-gray-400 transition hover:bg-gray-800 hover:text-white"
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
                            const isSelected = key === value;

                            return (
                                <div
                                    key={d}
                                    className="flex items-center justify-center"
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            onChange(key);
                                            setOpen(false);
                                        }}
                                        className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition ${
                                            isSelected
                                                ? 'bg-white font-semibold text-gray-950'
                                                : 'text-gray-200 hover:bg-gray-800'
                                        }`}
                                    >
                                        {d}
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {value && (
                        <button
                            type="button"
                            onClick={() => {
                                onChange('');
                                setOpen(false);
                            }}
                            className="mt-3 w-full rounded-lg border border-gray-700 py-1.5 text-xs font-medium text-gray-400 transition hover:border-gray-600 hover:text-white"
                        >
                            Törlés
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

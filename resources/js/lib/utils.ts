import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// ── Booking preferences cookie ────────────────────────────────────────────────

const BOOKING_PREFS_KEY = 'vadasa-booking-prefs';

export interface BookingPrefs {
    ci: string | null;
    co: string | null;
    adults: number;
    children: number;
    infants: number;
    aptIds: number[];
}

export function readBookingPrefs(): BookingPrefs | null {
    try {
        const match = document.cookie.match(
            /(?:^|;\s*)vadasa-booking-prefs=([^;]*)/,
        );

        return match ? (JSON.parse(decodeURIComponent(match[1])) as BookingPrefs) : null;
    } catch {
        return null;
    }
}

export function writeBookingPrefs(prefs: BookingPrefs): void {
    try {
        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000).toUTCString();
        document.cookie = `${BOOKING_PREFS_KEY}=${encodeURIComponent(JSON.stringify(prefs))}; expires=${expires}; path=/; SameSite=Lax`;
    } catch {}
}

export function clearBookingPrefs(): void {
    document.cookie = `${BOOKING_PREFS_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

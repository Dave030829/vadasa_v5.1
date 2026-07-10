import { Link, usePage } from '@inertiajs/react';
import admin from '@/routes/admin';

const NAV_ITEMS = [
    { href: admin.dashboard.url(), label: 'Vezérlőpult' },
    { href: admin.calendar.url(), label: 'Naptár' },
    { href: admin.bookings.index.url(), label: 'Foglalások' },
    { href: admin.guests.index.url(), label: 'Vendégek' },
    { href: admin.settings.index.url(), label: 'Beállítások' },
];

export default function AdminNav() {
    const { url } = usePage();

    return (
        <header className="sticky top-0 z-20 border-b border-gray-800 bg-gray-950/95 backdrop-blur-sm">
            <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
                <span className="text-sm font-semibold tracking-tight text-white">
                    Vadása Admin
                </span>
                <Link
                    href={admin.logout.url()}
                    method="post"
                    as="button"
                    className="text-xs text-gray-400 transition hover:text-white"
                >
                    Kijelentkezés
                </Link>
            </div>
            <nav className="flex gap-1 overflow-x-auto px-4 py-3 sm:px-6">
                {NAV_ITEMS.map((item) => {
                    const active = url.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                active
                                    ? 'bg-white text-gray-950'
                                    : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                            }`}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}

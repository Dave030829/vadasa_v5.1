import { Head, usePage } from '@inertiajs/react';
import React, { memo, useEffect, useRef, useState } from 'react';
import '../../css/pages/book.css';
import '../../css/app.css';
import lightThemeCss from '../../css/pages/book-light.css?raw';

/* ── Translations ── */
const TRANSLATIONS = {
    en: {
        pageTitle: 'Book your stay — Vadása Villa',
        nav: { back: 'Back to villa', secure: 'Secure booking' },
        steps: ['Dates & apartment', 'Guest details', 'Payment'],
        head: {
            eyebrow: 'Step 1 of 3',
            title: ['Pick your ', 'dates', ', choose your apartment'],
            desc: "Select your arrival and departure dates. We'll show you which apartments are open for that range and the total for your stay.",
        },
        cal: {
            title: 'Select your dates',
            sub: 'Tap once for check-in, again for check-out. Minimum 2-night stay.',
            rating: '★ 4.9 · Exceptional',
            avail: 'Available', selected: 'Selected', booked: 'Booked',
            apartmentBooked: 'Apartment booked',
            clear: 'Clear dates',
            statusNone: 'Select your arrival date',
            statusCi: 'Now select your departure date',
            nights: (n: number) => `${n} night${n !== 1 ? 's' : ''} selected`,
        },
        months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
        dow: ['Mo','Tu','We','Th','Fr','Sa','Su'],
        locale: 'en-GB',
        summary: {
            title: 'Your stay',
            sub: 'Live summary updates as you choose dates.',
            checkIn: 'Check-in', checkOut: 'Check-out', selectDate: 'Select date',
            adults: 'Adults', adultsAge: 'Age 13+',
            children: 'Children', childrenAge: 'Ages 2–12',
            infants: 'Infants', infantsAge: 'Under 2',
            foot: 'No account needed. Free cancellation up to 7 days before check-in.',
            ctaNone: 'Select dates to continue',
            ctaNoApt: 'Select an apartment below',
            ctaReady: 'Continue to guest details',
        },
        apts: {
            title: ['Choose your ', 'apartment'],
            priceRange: (n: number, range: string) => `Prices shown for ${n} night${n !== 1 ? 's' : ''}, ${range}.`,
            priceAny: 'Prices and availability shown for any range you select above.',
            available: 'Available', booked: 'Booked',
            sleepsUpTo: (n: number) => `Sleeps up to ${n}`,
            notAvail: 'Not available these dates',
            tooSmall: (n: number) => `Sleeps up to ${n} guests`,
            from: 'From', perNight: '/ night', total: 'Total before fees',
            guests: (n: number) => `${n} guest${n !== 1 ? 's' : ''}`,
            bedrooms: (n: number) => `${n} bedroom${n !== 1 ? 's' : ''}`,
            nights: (n: number) => `${n} night${n !== 1 ? 's' : ''}`,
        },
        sticky: {
            cta: 'Continue to guest details',
            beforeFees: 'before fees',
            night: (n: number) => `${n} night${n !== 1 ? 's' : ''}`,
            guest: (n: number) => `${n} guest${n !== 1 ? 's' : ''}`,
            infant: (n: number) => `${n} infant${n !== 1 ? 's' : ''}`,
        },
        aptData: [
            { name: 'The Garden Suite', tag: 'Ground-floor serenity with private garden access', feats: ['Private terrace', 'King bed', 'Garden access'] },
            { name: 'The Forest Loft', tag: 'Elevated living amid the forest canopy', feats: ['Forest views', 'Open-plan', 'Two bedrooms'] },
            { name: 'The Pool Residence', tag: "Exclusive pool access and the villa's finest space", feats: ['Pool access', 'Wraparound terrace', 'Three bedrooms'] },
        ],
    },
    hu: {
        pageTitle: 'Foglald le a tartózkodásod — Vadása Villa',
        nav: { back: 'Vissza a villához', secure: 'Biztonságos foglalás' },
        steps: ['Dátumok és apartman', 'Vendég adatok', 'Fizetés'],
        head: {
            eyebrow: '1. lépés a 3-ból',
            title: ['Válaszd ki a ', 'dátumokat', ' és az apartmant'],
            desc: 'Válaszd ki az érkezési és indulási dátumokat. Megmutatjuk, mely apartmanok elérhetők az adott időszakban és a tartózkodás teljes összegét.',
        },
        cal: {
            title: 'Dátumok kiválasztása',
            sub: 'Kattints egyszer az érkezéshez, majd ismét a távozáshoz. Minimum 2 éjszakás tartózkodás.',
            rating: '★ 4.9 · Kiváló',
            avail: 'Szabad', selected: 'Kiválasztva', booked: 'Foglalt',
            apartmentBooked: 'Apartman foglalt',
            clear: 'Dátumok törlése',
            statusNone: 'Válaszd ki az érkezési dátumot',
            statusCi: 'Most válaszd ki a távozási dátumot',
            nights: (n: number) => `${n} éjszaka kiválasztva`,
        },
        months: ['Január','Február','Március','Április','Május','Június','Július','Augusztus','Szeptember','Október','November','December'],
        dow: ['H','K','Sze','Cs','P','Szo','V'],
        locale: 'hu-HU',
        summary: {
            title: 'A tartózkodásod',
            sub: 'Az összefoglaló élőben frissül a dátumok kiválasztásával.',
            checkIn: 'Érkezés', checkOut: 'Távozás', selectDate: 'Dátum kiválasztása',
            adults: 'Felnőttek', adultsAge: '13 év felett',
            children: 'Gyerekek', childrenAge: '2–12 éves kor',
            infants: 'Csecsemők', infantsAge: '2 év alatt',
            foot: 'Nincs szükség fiókra. Ingyenes lemondás az érkezés előtt 7 nappal.',
            ctaNone: 'Válassz dátumokat a folytatáshoz',
            ctaNoApt: 'Válassz apartmant lent',
            ctaReady: 'Tovább a vendég adatokhoz',
        },
        apts: {
            title: ['Válaszd ki az ', 'apartmant'],
            priceRange: (n: number, range: string) => `Árak ${n} éjszakára, ${range}.`,
            priceAny: 'Az árak és az elérhetőség a fent kiválasztott időszakra vonatkoznak.',
            available: 'Elérhető', booked: 'Foglalt',
            sleepsUpTo: (n: number) => `Max. ${n} fő`,
            notAvail: 'Nem elérhető ezeken a dátumokon',
            tooSmall: (n: number) => `Max. ${n} férőhely`,
            from: 'Tól', perNight: '/ éj', total: 'Összesen díjak előtt',
            guests: (n: number) => `${n} vendég`,
            bedrooms: (n: number) => `${n} hálószoba`,
            nights: (n: number) => `${n} éjszaka`,
        },
        sticky: {
            cta: 'Tovább a vendég adatokhoz',
            beforeFees: 'díjak előtt',
            night: (n: number) => `${n} éjszaka`,
            guest: (n: number) => `${n} vendég`,
            infant: (n: number) => `${n} csecsemő`,
        },
        aptData: [
            { name: 'A Fő Apartman', tag: 'Földszinti nyugalom privát kertbejárattal', feats: ['Privát terasz', 'King méretű ágy', 'Kertbejárat'] },
            { name: 'Az Erdei Loft', tag: 'Emelt szintű életérzés az erdő lombkoronájában', feats: ['Erdei kilátás', 'Nyílt alaprajz', 'Két hálószoba'] },
            { name: 'Az Emelt Rezidencia', tag: 'Kizárólagos medencehozzáférés és a villa legjobb tere', feats: ['Medencehozzáférés', 'Körbefutó terasz', 'Három hálószoba'] },
        ],
    },
    de: {
        pageTitle: 'Aufenthalt buchen — Vadása Villa',
        nav: { back: 'Zurück zur Villa', secure: 'Sichere Buchung' },
        steps: ['Termine & Apartment', 'Gästeinformationen', 'Zahlung'],
        head: {
            eyebrow: 'Schritt 1 von 3',
            title: ['Wähle deine ', 'Termine', ' und dein Apartment'],
            desc: 'Wähle dein Ankunfts- und Abreisedatum. Wir zeigen dir, welche Apartments für diesen Zeitraum verfügbar sind und die Gesamtkosten.',
        },
        cal: {
            title: 'Termine auswählen',
            sub: 'Einmal tippen für Ankunft, nochmal für Abreise. Mindestaufenthalt 2 Nächte.',
            rating: '★ 4.9 · Hervorragend',
            avail: 'Verfügbar', selected: 'Ausgewählt', booked: 'Gebucht',
            apartmentBooked: 'Apartment belegt',
            clear: 'Termine löschen',
            statusNone: 'Wähle dein Ankunftsdatum',
            statusCi: 'Wähle jetzt dein Abreisedatum',
            nights: (n: number) => `${n} Nacht${n !== 1 ? 'ächte' : ''} ausgewählt`,
        },
        months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
        dow: ['Mo','Di','Mi','Do','Fr','Sa','So'],
        locale: 'de-DE',
        summary: {
            title: 'Dein Aufenthalt',
            sub: 'Die Zusammenfassung wird bei der Datumsauswahl live aktualisiert.',
            checkIn: 'Ankunft', checkOut: 'Abreise', selectDate: 'Datum auswählen',
            adults: 'Erwachsene', adultsAge: 'Ab 13 Jahren',
            children: 'Kinder', childrenAge: '2–12 Jahre',
            infants: 'Kleinkinder', infantsAge: 'Unter 2 Jahren',
            foot: 'Kein Konto erforderlich. Kostenlose Stornierung bis 7 Tage vor dem Check-in.',
            ctaNone: 'Termine wählen um fortzufahren',
            ctaNoApt: 'Apartment unten auswählen',
            ctaReady: 'Weiter zu Gästeinformationen',
        },
        apts: {
            title: ['Wähle dein ', 'Apartment'],
            priceRange: (n: number, range: string) => `Preise für ${n} Nacht${n !== 1 ? 'ächte' : ''}, ${range}.`,
            priceAny: 'Preise und Verfügbarkeit für den oben gewählten Zeitraum.',
            available: 'Verfügbar', booked: 'Gebucht',
            sleepsUpTo: (n: number) => `Bis zu ${n} Gäste`,
            notAvail: 'Für diese Termine nicht verfügbar',
            tooSmall: (n: number) => `Bis zu ${n} Gäste`,
            from: 'Ab', perNight: '/ Nacht', total: 'Gesamt vor Gebühren',
            guests: (n: number) => `${n} Gäste`,
            bedrooms: (n: number) => `${n} Schlafzimmer`,
            nights: (n: number) => `${n} Nacht${n !== 1 ? 'ächte' : ''}`,
        },
        sticky: {
            cta: 'Weiter zu Gästeinformationen',
            beforeFees: 'vor Gebühren',
            night: (n: number) => `${n} Nacht${n !== 1 ? 'ächte' : ''}`,
            guest: (n: number) => `${n} Gast${n !== 1 ? 'Gäste' : ''}`,
            infant: (n: number) => `${n} Kleinkind${n !== 1 ? 'er' : ''}`,
        },
        aptData: [
            { name: 'Die Gartensuite', tag: 'Erdgeschossige Ruhe mit privatem Gartenzugang', feats: ['Private Terrasse', 'Kingsize-Bett', 'Gartenzugang'] },
            { name: 'Das Waldloft', tag: 'Erhöhtes Wohnen inmitten der Waldkronen', feats: ['Waldblick', 'Offener Grundriss', 'Zwei Schlafzimmer'] },
            { name: 'Die Pool-Residenz', tag: 'Exklusiver Poolzugang und der beste Raum der Villa', feats: ['Poolzugang', 'Umlaufende Terrasse', 'Drei Schlafzimmer'] },
        ],
    },
} as const;

type Lang = keyof typeof TRANSLATIONS;

/* ── Types ── */
interface Apt {
    id: number;
    guests: number;
    bedrooms: number;
    size: number;
    price: number;
    color: string;
    tint: string;
    featBg: string;
    featBorder: string;
    booked: Set<string>;
    marker: Set<string>;
}

/* ── Static apt data (non-text) ── */
const APTS_BASE = [
    { id: 1, guests: 4, bedrooms: 2, size: 72, price: 199, color: '#5DAAD6', tint: 'rgba(93,170,214,.20)', featBg: 'rgba(93,170,214,.07)', featBorder: 'rgba(93,170,214,.18)' },
    { id: 2, guests: 4, bedrooms: 2, size: 48, price: 169, color: '#A3B65A', tint: 'rgba(163,182,90,.20)', featBg: 'rgba(163,182,90,.07)', featBorder: 'rgba(163,182,90,.20)' },
    { id: 3, guests: 6, bedrooms: 2, size: 79, price: 229, color: '#D2A85D', tint: 'rgba(210,168,93,.18)', featBg: 'rgba(210,168,93,.08)', featBorder: 'rgba(210,168,93,.22)' },
];

function toKey(d: Date) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function fromKey(s: string): Date {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
}
function fmtDate(d: Date, locale: string) {
    return d.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}
function fmtDateLong(d: Date, locale: string) {
    return d.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric' });
}
function fmtRange(a: Date, b: Date, locale: string) {
    return fmtDate(a, locale) + ' → ' + fmtDate(b, locale) + ', ' + b.getFullYear();
}
function nights(a: Date, b: Date) {
    return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}


/* ── Apartment row — top-level memo component so images never remount ── */
interface AptsT {
    available: string; booked: string; from: string; perNight: string; total: string; notAvail: string;
    sleepsUpTo: (n: number) => string;
    tooSmall: (n: number) => string;
    guests: (n: number) => string;
    bedrooms: (n: number) => string;
    nights: (n: number) => string;
}
interface AptRowProps {
    apt: Apt;
    aptText: { name: string; tag: string; feats: readonly string[] };
    isSelected: boolean;
    isAvail: boolean;
    isCapOk: boolean;
    numNights: number;
    apts: AptsT;
    setAptId: (id: number) => void;
}

const AptRow = memo(function AptRow({ apt, aptText, isSelected, isAvail, isCapOk, numNights: n, apts: ta, setAptId }: AptRowProps) {
    const reachable = isAvail && isCapOk;
    const total = n * apt.price;

    let cls = 'apt-row';
    if (isSelected) cls += ' selected';
    if (!reachable) cls += ' unavail';

    return (
        <article className={cls}
            style={{ '--apt-color': apt.color, '--apt-tint': apt.tint, '--apt-feat-bg': apt.featBg, '--apt-feat-border': apt.featBorder } as React.CSSProperties}
            onClick={() => reachable && setAptId(apt.id)}>
            <div className="apt-thumb">
                <img src={`/assets/ap${apt.id}/main_image_ap${apt.id}.png`} alt={aptText.name} />
            </div>
            <div className="apt-info">
                <div className="apt-info-head">
                    <span className="apt-info-name">{aptText.name}</span>
                    {reachable
                        ? <span className="apt-status avail">{ta.available}</span>
                        : <span className="apt-status unavail-tag">{!isAvail ? ta.booked : ta.sleepsUpTo(apt.guests)}</span>
                    }
                </div>
                <span className="apt-info-tag">{aptText.tag}</span>
                <div className="apt-info-meta">
                    <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                        {ta.guests(apt.guests)}
                    </span>
                    <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22V10a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12"/><path d="M2 16h20"/></svg>
                        {ta.bedrooms(apt.bedrooms)}
                    </span>
                    <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                        {apt.size} m²
                    </span>
                </div>
                <div className="apt-info-feats">
                    {aptText.feats.map((f) => <span key={f} className="apt-info-feat">{f}</span>)}
                </div>
            </div>
            <div className="apt-price-wrap">
                <div className="apt-price-block">
                    {!reachable ? (
                        <span className="apt-price-empty">{!isAvail ? ta.notAvail : ta.tooSmall(apt.guests)}</span>
                    ) : n > 0 ? (
                        <>
                            <span className="apt-price-night">{apt.price.toLocaleString('hu-HU')} Ft <b>×</b> {ta.nights(n)}</span>
                            <span className="apt-price-total">{total.toLocaleString('hu-HU')} Ft</span>
                            <span className="apt-price-nights">{ta.total}</span>
                        </>
                    ) : (
                        <>
                            <span className="apt-price-night">{ta.from}</span>
                            <span className="apt-price-total">{apt.price.toLocaleString('hu-HU')} Ft<span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 400 }}> {ta.perNight}</span></span>
                        </>
                    )}
                </div>
                <div className="apt-radio" />
            </div>
        </article>
    );
});

export default function Book() {
    const [isLight, setIsLight] = useState(true);
    const lightStyleRef = useRef<HTMLStyleElement | null>(null);
    const [lang, setLang] = useState<Lang>('hu');

    /* ── URL params ── */
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const initialAptId = params.get('apt') ? Number(params.get('apt')) : null;
    const initialCi = params.get('checkin') ? fromKey(params.get('checkin')!) : null;
    const initialCo = params.get('checkout') ? fromKey(params.get('checkout')!) : null;

    /* ── Apartments ── */
    type DbApartment = { id: number; name: string; name_en: string; name_de: string; price_per_night: number };
    const { props } = usePage<{
        apartments: DbApartment[];
        bookedDates: Record<number, string[]>;
        bookedMarkerDates: Record<number, string[]>;
    }>();
    const dbApts = props.apartments ?? [];
    const getAptName = (id: number): string => {
        const db = dbApts.find(a => a.id === id);
        if (!db) return '';
        if (lang === 'de') return db.name_de;
        if (lang === 'en') return db.name_en;
        return db.name;
    };
    const [apts] = useState<Apt[]>(() =>
        APTS_BASE.map((a) => ({
            ...a,
            price: props.apartments?.find(ap => ap.id === a.id)?.price_per_night ?? a.price,
            booked: new Set<string>(props.bookedDates?.[a.id] ?? []),
            marker: new Set<string>(props.bookedMarkerDates?.[a.id] ?? []),
        })),
    );

    /* ── Calendar & selection state ── */
    const today = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
    const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [ci, setCi] = useState<Date | null>(initialCi);
    const [co, setCo] = useState<Date | null>(initialCo);
    const [hoverDate, setHoverDate] = useState<Date | null>(null);
    const [adults, setAdults] = useState(Number(params.get('adults') || 2));
    const [children, setChildren] = useState(Number(params.get('children') || 0));
    const [infants, setInfants] = useState(Number(params.get('infants') || 0));
    const [aptId, setAptId] = useState<number | null>(initialAptId);

    /* ── Theme ── */
    useEffect(() => {
        const style = document.createElement('style');
        style.id = 'vadasa-book-light-theme';
        style.textContent = lightThemeCss;
        document.head.appendChild(style);
        lightStyleRef.current = style;
        return () => style.remove();
    }, []);

    useEffect(() => {
        try {
            const savedTheme = localStorage.getItem('vadasa-theme');
            const light = savedTheme !== 'dark';
            setIsLight(light);
            if (lightStyleRef.current) lightStyleRef.current.media = light ? 'all' : 'not all';
            document.body.classList.toggle('theme-dark', !light);
            document.body.classList.toggle('theme-light', light);

            const savedLang = localStorage.getItem('vadasa-lang') as Lang | null;
            if (savedLang && savedLang in TRANSLATIONS) setLang(savedLang);
        } catch {}
    }, []);

    useEffect(() => {
        document.body.classList.toggle('theme-dark', !isLight);
        document.body.classList.toggle('theme-light', isLight);
        if (lightStyleRef.current) lightStyleRef.current.media = isLight ? 'all' : 'not all';
        try { localStorage.setItem('vadasa-theme', isLight ? 'light' : 'dark'); } catch {}
    }, [isLight]);

    const t = TRANSLATIONS[lang];

    /* ── Calendar navigation ── */
    function prevMonth() {
        const d = new Date(viewMonth); d.setMonth(d.getMonth() - 1); setViewMonth(d);
    }
    function nextMonth() {
        const d = new Date(viewMonth); d.setMonth(d.getMonth() + 1); setViewMonth(d);
    }
    const isPrevDisabled = viewMonth.getFullYear() === today.getFullYear() && viewMonth.getMonth() === today.getMonth();

    /* ── Day click ── */
    function onDayClick(date: Date) {
        if (!ci || (ci && co)) {
            setCi(date); setCo(null);
        } else if (ci && !co) {
            if (date.getTime() === ci.getTime()) { setCi(null); setCo(null); }
            else if (date < ci) { setCi(date); setCo(null); }
            else { setCo(date); }
        }
        setAptId(null);
    }

    /* ── Derived state ── */
    const numNights = ci && co ? nights(ci, co) : 0;
    const guestCount = adults + children;

    function aptAvailable(apt: Apt): boolean {
        if (!ci || !co) return true;
        const cursor = new Date(ci);
        while (cursor < co) {
            if (apt.booked.has(toKey(cursor))) return false;
            cursor.setDate(cursor.getDate() + 1);
        }
        return true;
    }
    function aptCapacityOk(apt: Apt): boolean { return guestCount <= apt.guests; }

    function hasAnyApartmentForRange(start: Date, endExclusive: Date): boolean {
        return apts.some((apt) => {
            if (!aptCapacityOk(apt)) {
                return false;
            }

            const cursor = new Date(start);
            while (cursor < endExclusive) {
                if (apt.booked.has(toKey(cursor))) {
                    return false;
                }
                cursor.setDate(cursor.getDate() + 1);
            }

            return true;
        });
    }

    /* ── Calendar status ── */
    function calStatus(): string {
        if (!ci) return t.cal.statusNone;
        if (!co) return t.cal.statusCi;
        return t.cal.nights(numNights) + ' · ' + fmtRange(ci, co, t.locale);
    }

    /* ── Calendar month renderer ── */
    function buildMonth(monthStart: Date) {
        const y = monthStart.getFullYear();
        const m = monthStart.getMonth();
        const firstWeekday = (new Date(y, m, 1).getDay() + 6) % 7;
        const daysInMonth = new Date(y, m + 1, 0).getDate();

        const endForPaint = co || (ci && hoverDate && hoverDate > ci ? hoverDate : null);
        const isHoverRange = !co && !!endForPaint;

        const cells: React.ReactNode[] = t.dow.map((d) => (
            <div key={`dow-${d}-${m}`} className="cal-dow">{d}</div>
        ));

        for (let i = 0; i < firstWeekday; i++) {
            cells.push(<div key={`empty-${i}-${m}`} className="cal-day muted" />);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const date = new Date(y, m, d);
            const dateKey = toKey(date);
            const isPast = date < today;
            const bookedApartments = apts.filter((a) => a.marker.has(dateKey));
            const bookedEverywhere = apts.every((a) => a.booked.has(dateKey));
            const isToday = date.getTime() === today.getTime();

            let isDisabled = isPast || bookedEverywhere;

            // When selecting check-out, disable dates that leave no valid apartment for the whole stay.
            if (ci && !co && date > ci && !isDisabled) {
                isDisabled = !hasAnyApartmentForRange(ci, date);
            }

            let cls = 'cal-day';
            if (isDisabled) cls += ' disabled';
            if (bookedEverywhere) cls += ' booked';
            if (isToday) cls += ' today';
            if (ci && date.getTime() === ci.getTime()) cls += ' range-start';
            if (co && date.getTime() === co.getTime()) cls += ' range-end';
            if (ci && endForPaint && date > ci && date < endForPaint) {
                cls += isHoverRange ? ' hover-range' : ' in-range';
            }

            const clickable = !isDisabled;
            cells.push(
                <div key={`day-${d}-${m}`} className={cls}
                    onClick={() => clickable && onDayClick(date)}
                    onMouseEnter={() => clickable && setHoverDate(date)}
                    onMouseLeave={() => setHoverDate(null)}>
                    <span className="cal-day-num">{d}</span>
                    {bookedApartments.length > 0 && (
                        <span className="cal-day-dots" aria-hidden="true">
                            {bookedApartments.map((apt) => (
                                <span
                                    key={`dot-${dateKey}-${apt.id}`}
                                    className="cal-day-dot"
                                    style={{ backgroundColor: apt.color }}
                                />
                            ))}
                        </span>
                    )}
                </div>,
            );
        }

        return (
            <div key={`month-${y}-${m}`}>
                <div className="cal-month-title">{t.months[m]} {y}</div>
                <div className="cal-grid">{cells}</div>
            </div>
        );
    }

    function renderCalMonths() {
        const months = [];
        for (let i = 0; i < 2; i++) {
            months.push(buildMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + i, 1)));
        }
        return months;
    }

    /* ── CTA text ── */
    function ctaText(): string {
        if (!ci || !co) return t.summary.ctaNone;
        if (!aptId) return t.summary.ctaNoApt;
        return t.summary.ctaReady;
    }
    const ctaEnabled = !!(ci && co && aptId);

    /* ── Sticky bar ── */
    const selApt = apts.find((a) => a.id === aptId);
    const showStickyBar = !!(ci && co && aptId);

    function stickySubText() {
        if (!ci || !co || !selApt) return '';
        const n = numNights;
        const total = n * selApt.price;
        const gStr = t.sticky.guest(guestCount);
        const iStr = infants ? ` · ${t.sticky.infant(infants)}` : '';
        return `${fmtRange(ci, co, t.locale)} · ${gStr}${iStr} · €${total.toLocaleString()} ${t.sticky.beforeFees}`;
    }

    /* ── Goto checkout ── */
    function goToCheckout() {
        if (!ci || !co || !aptId) return;
        const p = new URLSearchParams();
        p.set('apt', String(aptId));
        p.set('checkin', toKey(ci));
        p.set('checkout', toKey(co));
        p.set('adults', String(adults));
        p.set('children', String(children));
        p.set('infants', String(infants));
        window.location.href = '/checkout?' + p.toString();
    }

    return (
        <>
            <Head title={t.pageTitle} />

            <div className="ambient" />
            <div className="page">

                {/* Nav */}
                <div className="nav-wrap">
                    <nav className="topbar">
                        <a href="/" className="logo">
                            <div className="logo-mark">
                                <img src="/favicon.svg" alt="Vadása Villa" style={{width:'100%',height:'100%'}} />
                            </div>
                            <span className="logo-word">Vadása Villa</span>
                        </a>
                        <a href="/" className="nav-back">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                            {t.nav.back}
                        </a>
                        <div className="nav-secure">
                            <button className="theme-toggle-btn" id="theme-toggle" aria-label="Toggle theme" onClick={() => setIsLight((v) => !v)}>
                                <svg className="theme-icon theme-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                                </svg>
                                <svg className="theme-icon theme-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>
                                </svg>
                            </button>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            {t.nav.secure}
                        </div>
                    </nav>
                </div>

                {/* Steps */}
                <div className="steps-wrap">
                    <div className="steps">
                        <div className="step active"><span className="step-num">1</span>{t.steps[0]}</div>
                        <div className="step-bar" />
                        <div className="step"><span className="step-num">2</span>{t.steps[1]}</div>
                        <div className="step-bar" />
                        <div className="step"><span className="step-num">3</span>{t.steps[2]}</div>
                    </div>
                </div>

                {/* Page head */}
                <div className="page-head">
                    <span className="eyebrow">{t.head.eyebrow}</span>
                    <h1>{t.head.title[0]}<em>{t.head.title[1]}</em>{t.head.title[2]}</h1>
                    <p>{t.head.desc}</p>
                </div>

                {/* Main grid */}
                <div className="main-grid">

                    {/* Calendar card */}
                    <div className="card">
                        <div className="card-h">
                            <div className="card-h-l">
                                <span className="card-h-title">{t.cal.title}</span>
                                <span className="card-h-sub">{t.cal.sub}</span>
                            </div>
                            <span className="card-h-r">{t.cal.rating}</span>
                        </div>

                        <div className="cal-bar">
                            <div className="cal-nav">
                                <button className="cal-nav-btn" id="cal-prev" aria-label="Previous month" disabled={isPrevDisabled} onClick={prevMonth}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                                </button>
                                <button className="cal-nav-btn" id="cal-next" aria-label="Next month" onClick={nextMonth}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                                </button>
                            </div>
                            <div className="cal-legend">
                                <span className="cal-legend-item"><span className="legend-sw avail" />{t.cal.avail}</span>
                                <span className="cal-legend-item"><span className="legend-sw range" />{t.cal.selected}</span>
                                <span className="cal-legend-item">
                                    <span className="legend-apartment-dots" aria-hidden="true">
                                        {APTS_BASE.map((apt) => (
                                            <span key={`legend-dot-${apt.id}`} className="legend-apartment-dot" style={{ backgroundColor: apt.color }} />
                                        ))}
                                    </span>
                                    {t.cal.apartmentBooked}
                                </span>
                            </div>
                        </div>

                        <div className="cal-months" id="cal-months">
                            {renderCalMonths()}
                        </div>

                        <div className="cal-help">
                            <span className="cal-help-text">{calStatus()}</span>
                            <button className="cal-help-clear" onClick={() => { setCi(null); setCo(null); setAptId(null); }}>
                                {t.cal.clear}
                            </button>
                        </div>
                    </div>

                    {/* Summary sidebar */}
                    <aside className="summary">
                        <div className="sm-card">
                            <div className="sm-title">{t.summary.title}</div>
                            <p className="sm-sub">{t.summary.sub}</p>

                            <div className="sm-dates">
                                <div className="sm-dt">
                                    <span className="sm-dt-lbl">{t.summary.checkIn}</span>
                                    <span className={`sm-dt-val${!ci ? ' dim' : ''}`}>{ci ? fmtDateLong(ci, t.locale) : t.summary.selectDate}</span>
                                </div>
                                <div className="sm-arrow">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                </div>
                                <div className="sm-dt">
                                    <span className="sm-dt-lbl">{t.summary.checkOut}</span>
                                    <span className={`sm-dt-val${!co ? ' dim' : ''}`}>{co ? fmtDateLong(co, t.locale) : t.summary.selectDate}</span>
                                </div>
                            </div>

                            {[
                                { label: t.summary.adults, sub: t.summary.adultsAge, val: adults, inc: () => setAdults((v) => Math.min(v + 1, 10)), dec: () => setAdults((v) => Math.max(v - 1, 1)), decDisabled: adults <= 1 },
                                { label: t.summary.children, sub: t.summary.childrenAge, val: children, inc: () => setChildren((v) => Math.min(v + 1, 8)), dec: () => setChildren((v) => Math.max(v - 1, 0)), decDisabled: children <= 0 },
                                { label: t.summary.infants, sub: t.summary.infantsAge, val: infants, inc: () => setInfants((v) => Math.min(v + 1, 4)), dec: () => setInfants((v) => Math.max(v - 1, 0)), decDisabled: infants <= 0 },
                            ].map((row) => (
                                <div key={row.label} className="sm-row">
                                    <div className="sm-row-l">
                                        <span className="sm-row-lbl">{row.label}</span>
                                        <span className="sm-row-sub">{row.sub}</span>
                                    </div>
                                    <div className="sm-stepper">
                                        <button className="sm-step-btn" disabled={row.decDisabled} onClick={row.dec}>−</button>
                                        <span className="sm-step-cnt">{row.val}</span>
                                        <button className="sm-step-btn" onClick={row.inc}>+</button>
                                    </div>
                                </div>
                            ))}

                            <button className="sm-cta" disabled={!ctaEnabled} onClick={goToCheckout}>
                                {ctaText()}
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    {ctaEnabled
                                        ? <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>
                                        : <polyline points="6 9 12 15 18 9"/>
                                    }
                                </svg>
                            </button>
                            <p className="sm-help-foot">{t.summary.foot}</p>
                        </div>
                    </aside>
                </div>

                {/* Apartment selection */}
                <section className="apt-sec">
                    <div className="apt-sec-head">
                        <h2>{t.apts.title[0]}<em>{t.apts.title[1]}</em></h2>
                        <p>
                            {ci && co
                                ? t.apts.priceRange(numNights, fmtRange(ci, co, t.locale))
                                : t.apts.priceAny
                            }
                        </p>
                    </div>
                    <div className="apt-list">
                        {apts.map((apt, i) => {
                            const isAvail = aptAvailable(apt);
                            const isCapOk = aptCapacityOk(apt);
                            return (
                                <AptRow key={apt.id} apt={apt} aptText={{ ...t.aptData[i], name: getAptName(apt.id) || t.aptData[i].name }}
                                    isSelected={aptId === apt.id && isAvail && isCapOk}
                                    isAvail={isAvail} isCapOk={isCapOk}
                                    numNights={numNights} apts={t.apts} setAptId={setAptId} />
                            );
                        })}
                    </div>
                </section>

            </div>

            {/* Sticky bar */}
            <div className={`stickybar${showStickyBar ? ' show' : ''}`}>
                <div className="stickybar-inner">
                    <div className="stickybar-text">
                        <span className="stickybar-title">
                            {selApt ? `${getAptName(selApt.id) || t.aptData[selApt.id - 1].name} · ${t.sticky.night(numNights)}` : ''}
                        </span>
                        <span className="stickybar-sub">{stickySubText()}</span>
                    </div>
                    <button className="stickybar-cta" onClick={goToCheckout}>
                        {t.sticky.cta}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                </div>
            </div>
        </>
    );
}

import { Head, router, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import '../../css/app.css';
import '../../css/pages/booking-shared.css';
import '../../css/pages/checkout.css';
import '../../css/components/legal-modal.css';
import LegalModal from '../components/LegalModal';
import { useScrollReveals } from '../lib/gsapSetup';
import type { LegalDocKey } from '../lib/legalContent';
import { clearBookingPrefs, cn } from '../lib/utils';

/* ── Translations ── */
const TRANSLATIONS = {
    en: {
        pageTitle: 'Complete your booking — Vadása Villa',
        nav: { back: 'Back to dates', secure: 'Encrypted & secure' },
        steps: ['Dates & apartment', 'Guest details', 'Payment'],
        head: {
            eyebrow: 'Final step',
            title: ['Tell us about you, then ', 'complete payment'],
            lede: "No account needed. We'll email your booking confirmation and arrival instructions to the address you give us below.",
        },
        guest: {
            num: 'Lead guest',
            title: 'Your contact details',
            sub: 'Confirmation & arrival info will be sent to this email.',
            noAccount: 'No account required',
            firstName: 'First name',
            firstNamePh: 'Anna',
            lastName: 'Last name',
            lastNamePh: 'Kovács',
            email: 'Email address',
            emailPh: 'anna@example.com',
            emailHint:
                'Your booking confirmation will arrive here within minutes.',
            phone: 'Phone number',
            phonePh: '+36 30 123 4567',
            country: 'Country',
            notes: 'Anything we should know?',
            notesOpt: '(Optional)',
            notesPh:
                'Arrival time, dietary needs, celebration, allergies — anything that helps us prepare for your stay.',
        },
        pay: {
            num: 'Payment',
            title: 'How would you like to pay?',
            sub: 'Charged in HUF. We never store your full card number.',
            secure: '256-bit encrypted',
            card: { name: 'Card', meta: 'Visa, Mastercard, Amex' },
            bank: { name: 'Bank transfer', meta: 'SEPA, EU only' },
            paypal: { name: 'PayPal', meta: 'Pay with your account' },
            cardName: 'Name on card',
            cardNamePh: 'As it appears on the card',
            cardNum: 'Card number',
            cardNumPh: '1234  5678  9012  3456',
            expiry: 'Expiry',
            expiryPh: 'MM / YY',
            cvc: 'CVC',
            cvcPh: '123',
            zip: 'Billing postal code',
            zipPh: '9941',
            bankTitle: 'Pay by SEPA bank transfer',
            bankText:
                "After confirming this booking, you'll receive an email with our IBAN and a unique reference. Your reservation is held for <b>72 hours</b> while we wait for the transfer to arrive.",
            paypalTitle: 'Continue with PayPal',
            paypalText:
                "You'll be redirected to PayPal to authorize the payment securely after you press <b>Confirm and pay</b>. Your booking is held while you complete the transaction.",
            termsPrefix: 'I agree to the ',
            houseRules: 'house rules',
            termsSep1: ', ',
            termsOfStay: 'terms of stay',
            termsSep2: ', and the ',
            cancelPolicy: 'cancellation policy',
            termsSuffix:
                '. Free cancellation up to 7 days before check-in; 50% refund within 7 days.',
            marketing:
                'Send me occasional emails about Vadása Villa, special offers, and seasonal updates. (You can unsubscribe anytime.)',
        },
        sm: {
            aptLabel: (id: number) => `Apartment 0${id}`,
            checkIn: 'Check-in',
            checkOut: 'Check-out',
            afterTime: 'After 3:00 PM',
            beforeTime: 'Before 11:00 AM',
            nights: (n: number, price: number) =>
                `${price.toLocaleString('hu-HU')} Ft × ${n} night${n !== 1 ? 's' : ''}`,
            guests: (n: number) => `${n} guest${n !== 1 ? 's' : ''}`,
            infants: (n: number) => ` · ${n} infant${n !== 1 ? 's' : ''}`,
            cleaning: 'Cleaning fee',
            cleaningSub: 'One-time, on arrival',
            tax: 'Tourism tax',
            taxSub: '200 Ft / guest / night',
            promoSub: 'Applied to subtotal',
            total: 'Total',
            totalSub: 'All taxes & fees included',
            promoPh: 'Promo code',
            apply: 'Apply',
            promoErr: 'Code not recognised.',
            promoOk: (label: string) => `✓ ${label} applied`,
            cta: 'Confirm and pay',
            bookingError:
                'We could not complete your booking. Please review your dates and try again.',
            trust: [
                {
                    bold: 'Free cancellation',
                    rest: ' up to 7 days before check-in',
                },
                {
                    bold: 'No charge today',
                    rest: ' if paying by bank transfer',
                },
                {
                    bold: 'Instant confirmation',
                    rest: ' by email after payment',
                },
            ],
        },
        success: {
            title: ['Your stay is ', 'booked'],
            body: (em: string) =>
                `A confirmation has been sent to <b style="color:var(--ink)">${em || 'your email'}</b>. Keep an eye out for our welcome message with arrival details, parking info, and the gate code.`,
            confLabel: 'Confirmation',
            paidLabel: 'Total paid',
            cta: 'Return to villa',
        },
        aptData: [
            { name: 'The Main Apartment', tag: 'Ground-floor serenity' },
            { name: 'The Forest Loft', tag: 'Elevated forest-canopy living' },
            { name: 'The Pool Residence', tag: 'Exclusive poolside space' },
        ],
        locale: 'en-GB',
    },
    hu: {
        pageTitle: 'Foglalás befejezése — Vadása Villa',
        nav: {
            back: 'Vissza a dátumokhoz',
            secure: 'Titkosított & biztonságos',
        },
        steps: ['Dátumok és apartman', 'Vendég adatok', 'Fizetés'],
        head: {
            eyebrow: 'Utolsó lépés',
            title: ['Adja meg adatait, majd ', 'fizessen'],
            lede: 'Nincs szükség fiókra. A foglalás megerősítését és az érkezési útmutatót elküldjük az alábbi e-mail-címre.',
        },
        guest: {
            num: 'Fővendég',
            title: 'Kapcsolati adatok',
            sub: 'A megerősítést és az érkezési információkat erre az e-mail-címre küldjük.',
            noAccount: 'Fiók nélkül',
            firstName: 'Keresztnév',
            firstNamePh: 'Anna',
            lastName: 'Vezetéknév',
            lastNamePh: 'Kovács',
            email: 'E-mail cím',
            emailPh: 'anna@example.com',
            emailHint: 'A foglalási visszaigazolás perceken belül megérkezik.',
            phone: 'Telefonszám',
            phonePh: '+36 30 123 4567',
            country: 'Ország',
            notes: 'Van valami, amit tudnunk kell?',
            notesOpt: '(Opcionális)',
            notesPh:
                'Érkezési idő, ételallergia, különleges alkalom — bármi, ami segít felkészülni.',
        },
        pay: {
            num: 'Fizetés',
            title: 'Hogyan szeretne fizetni?',
            sub: 'HUF-ban számlázunk. A teljes kártyaszámot soha nem tároljuk.',
            secure: '256 bites titkosítás',
            card: { name: 'Bankkártya', meta: 'Visa, Mastercard, Amex' },
            bank: { name: 'Banki átutalás', meta: 'SEPA, csak EU' },
            paypal: { name: 'PayPal', meta: 'Fizetés PayPal-fiókkal' },
            cardName: 'Kártyán szereplő név',
            cardNamePh: 'Ahogy a kártyán szerepel',
            cardNum: 'Kártyaszám',
            cardNumPh: '1234  5678  9012  3456',
            expiry: 'Lejárat',
            expiryPh: 'HH / ÉÉ',
            cvc: 'CVC',
            cvcPh: '123',
            zip: 'Számlázási irányítószám',
            zipPh: '9941',
            bankTitle: 'Fizetés SEPA banki átutalással',
            bankText:
                'A foglalás megerősítése után e-mailt kap IBAN-számunkkal és egy egyedi hivatkozással. A foglalást <b>72 óráig</b> tartjuk fenn az átutalás megérkezéséig.',
            paypalTitle: 'Folytatás PayPal-lal',
            paypalText:
                'A <b>Megerősítés és fizetés</b> gombra kattintva átirányítjuk a PayPal oldalára. A foglalás a tranzakció elvégzéséig érvényes.',
            termsPrefix: 'Elfogadom a ',
            houseRules: 'házirend',
            termsSep1: ', ',
            termsOfStay: 'tartózkodási feltételek',
            termsSep2: ' és a ',
            cancelPolicy: 'lemondási szabályzat',
            termsSuffix:
                ' feltételeit. Ingyenes lemondás az érkezés előtt 7 nappal; 50% visszatérítés 7 napon belül.',
            marketing:
                'Szeretnék alkalmi e-maileket kapni a Vadása Villáról, különleges ajánlatokról és szezonális hírekről. (Bármikor leiratkozhatok.)',
        },
        sm: {
            aptLabel: (id: number) => `0${id}. apartman`,
            checkIn: 'Érkezés',
            checkOut: 'Távozás',
            afterTime: '15:00 után',
            beforeTime: '11:00 előtt',
            nights: (n: number, price: number) =>
                `${price.toLocaleString('hu-HU')} Ft × ${n} éjszaka`,
            guests: (n: number) => `${n} vendég`,
            infants: (n: number) => ` · ${n} csecsemő`,
            cleaning: 'Takarítási díj',
            cleaningSub: 'Egyszeri, érkezéskor',
            tax: 'Idegenforgalmi adó',
            taxSub: '200 Ft / vendég / éj',
            promoSub: 'Részösszegre alkalmazva',
            total: 'Összesen',
            totalSub: 'Minden adóval és díjjal együtt',
            promoPh: 'Promóciós kód',
            apply: 'Alkalmaz',
            promoErr: 'Ismeretlen promóciós kód.',
            promoOk: (label: string) => `✓ ${label} alkalmazva`,
            cta: 'Megerősítés és fizetés',
            bookingError:
                'Nem sikerült befejezni a foglalást. Kérjük, ellenőrizze a dátumokat és próbálja újra.',
            trust: [
                {
                    bold: 'Ingyenes lemondás',
                    rest: ' az érkezés előtt 7 nappal',
                },
                { bold: 'Banki átutalásnál ma nem terheljük meg', rest: '' },
                {
                    bold: 'Azonnali visszaigazolás',
                    rest: ' e-mailben fizetés után',
                },
            ],
        },
        success: {
            title: ['A tartózkodása ', 'lefoglalva'],
            body: (em: string) =>
                `A visszaigazolást elküldtük: <b style="color:var(--ink)">${em || 'az e-mail-címére'}</b>. Hamarosan érkezik üdvözlő üzenetünk az érkezési részletekkel, parkolási információkkal és a kapukóddal.`,
            confLabel: 'Foglalási szám',
            paidLabel: 'Fizetett összeg',
            cta: 'Vissza a villához',
        },
        aptData: [
            { name: 'A Fő Apartman', tag: 'Földszinti nyugalom' },
            { name: 'Az Erdei Loft', tag: 'Emelt szintű erdei életérzés' },
            {
                name: 'Az Emelt Rezidencia',
                tag: 'Kizárólagos medencehozzáférés',
            },
        ],
        locale: 'hu-HU',
    },
    de: {
        pageTitle: 'Buchung abschließen — Vadása Villa',
        nav: {
            back: 'Zurück zu den Terminen',
            secure: 'Verschlüsselt & sicher',
        },
        steps: ['Termine & Apartment', 'Gästeinformationen', 'Zahlung'],
        head: {
            eyebrow: 'Letzter Schritt',
            title: ['Angaben zur Person, dann ', 'Zahlung abschließen'],
            lede: 'Kein Konto erforderlich. Wir senden Ihre Buchungsbestätigung und Anreiseinformationen an die unten angegebene E-Mail-Adresse.',
        },
        guest: {
            num: 'Hauptgast',
            title: 'Ihre Kontaktdaten',
            sub: 'Bestätigung und Anreiseinformationen werden an diese E-Mail gesendet.',
            noAccount: 'Kein Konto nötig',
            firstName: 'Vorname',
            firstNamePh: 'Anna',
            lastName: 'Nachname',
            lastNamePh: 'Kovács',
            email: 'E-Mail-Adresse',
            emailPh: 'anna@example.com',
            emailHint:
                'Ihre Buchungsbestätigung wird innerhalb von Minuten eingehen.',
            phone: 'Telefonnummer',
            phonePh: '+36 30 123 4567',
            country: 'Land',
            notes: 'Gibt es etwas, das wir wissen sollten?',
            notesOpt: '(Optional)',
            notesPh:
                'Ankunftszeit, Ernährungsbedürfnisse, besondere Anlässe, Allergien — alles, was uns hilft, Ihren Aufenthalt vorzubereiten.',
        },
        pay: {
            num: 'Zahlung',
            title: 'Wie möchten Sie bezahlen?',
            sub: 'Abrechnung in HUF. Wir speichern Ihre vollständige Kartennummer nie.',
            secure: '256-Bit-Verschlüsselung',
            card: { name: 'Karte', meta: 'Visa, Mastercard, Amex' },
            bank: { name: 'Banküberweisung', meta: 'SEPA, nur EU' },
            paypal: { name: 'PayPal', meta: 'Mit Konto bezahlen' },
            cardName: 'Name auf der Karte',
            cardNamePh: 'Wie auf der Karte angegeben',
            cardNum: 'Kartennummer',
            cardNumPh: '1234  5678  9012  3456',
            expiry: 'Ablaufdatum',
            expiryPh: 'MM / JJ',
            cvc: 'CVC',
            cvcPh: '123',
            zip: 'Postleitzahl (Rechnungsadresse)',
            zipPh: '9941',
            bankTitle: 'Per SEPA-Banküberweisung bezahlen',
            bankText:
                'Nach der Bestätigung erhalten Sie eine E-Mail mit unserer IBAN und einer eindeutigen Referenz. Ihre Reservierung wird <b>72 Stunden</b> lang gehalten.',
            paypalTitle: 'Mit PayPal fortfahren',
            paypalText:
                'Nach dem Klick auf <b>Bestätigen und bezahlen</b> werden Sie zu PayPal weitergeleitet. Ihre Buchung wird während der Transaktion gehalten.',
            termsPrefix: 'Ich stimme den ',
            houseRules: 'Hausregeln',
            termsSep1: ', den ',
            termsOfStay: 'Aufenthaltsbedingungen',
            termsSep2: ' und der ',
            cancelPolicy: 'Stornierungsrichtlinie',
            termsSuffix:
                ' zu. Kostenlose Stornierung bis 7 Tage vor Check-in; 50% Rückerstattung innerhalb von 7 Tagen.',
            marketing:
                'Ich möchte gelegentlich E-Mails über Vadása Villa, Sonderangebote und saisonale Neuigkeiten erhalten. (Jederzeit abbestellbar.)',
        },
        sm: {
            aptLabel: (id: number) => `Apartment 0${id}`,
            checkIn: 'Ankunft',
            checkOut: 'Abreise',
            afterTime: 'Ab 15:00 Uhr',
            beforeTime: 'Bis 11:00 Uhr',
            nights: (n: number, price: number) =>
                `${price.toLocaleString('hu-HU')} Ft × ${n} Nacht${n !== 1 ? 'ächte' : ''}`,
            guests: (n: number) => `${n} Gäste`,
            infants: (n: number) => ` · ${n} Kleinkind${n !== 1 ? 'er' : ''}`,
            cleaning: 'Reinigungsgebühr',
            cleaningSub: 'Einmalig bei Ankunft',
            tax: 'Kurtaxe',
            taxSub: '200 Ft / Gast / Nacht',
            promoSub: 'Auf Zwischensumme angewendet',
            total: 'Gesamt',
            totalSub: 'Alle Steuern und Gebühren inbegriffen',
            promoPh: 'Aktionscode',
            apply: 'Anwenden',
            promoErr: 'Ungültiger Aktionscode.',
            promoOk: (label: string) => `✓ ${label} angewendet`,
            cta: 'Bestätigen und bezahlen',
            bookingError:
                'Die Buchung konnte nicht abgeschlossen werden. Bitte überprüfen Sie Ihre Daten und versuchen Sie es erneut.',
            trust: [
                {
                    bold: 'Kostenlose Stornierung',
                    rest: ' bis 7 Tage vor Check-in',
                },
                { bold: 'Bei Banküberweisung heute keine Belastung', rest: '' },
                {
                    bold: 'Sofortige Bestätigung',
                    rest: ' per E-Mail nach Zahlung',
                },
            ],
        },
        success: {
            title: ['Ihr Aufenthalt ist ', 'gebucht'],
            body: (em: string) =>
                `Eine Bestätigung wurde an <b style="color:var(--ink)">${em || 'Ihre E-Mail-Adresse'}</b> gesendet. Halten Sie Ausschau nach unserer Willkommensnachricht mit Anreiseinformationen und dem Zugangscode.`,
            confLabel: 'Bestätigung',
            paidLabel: 'Bezahlter Betrag',
            cta: 'Zurück zur Villa',
        },
        aptData: [
            { name: 'Die Gartensuite', tag: 'Erdgeschossige Ruhe' },
            { name: 'Das Waldloft', tag: 'Erhöhtes Waldleben' },
            { name: 'Die Pool-Residenz', tag: 'Exklusiver Poolbereich' },
        ],
        locale: 'de-DE',
    },
} as const;

type Lang = keyof typeof TRANSLATIONS;

/* ── Static apt data (non-text) ── */
const APTS_BASE: Record<
    number,
    { price: number; guests: number; color: string; tint: string }
> = {
    1: {
        price: 199,
        guests: 4,
        color: '#5DAAD6',
        tint: 'rgba(93,170,214,.22)',
    },
    2: {
        price: 169,
        guests: 4,
        color: '#A3B65A',
        tint: 'rgba(163,182,90,.20)',
    },
    3: {
        price: 229,
        guests: 6,
        color: '#D2A85D',
        tint: 'rgba(210,168,93,.18)',
    },
};

function parseDate(s: string | null): Date | null {
    if (!s) {
        return null;
    }

    const [y, m, d] = s.split('-').map(Number);

    return new Date(y, m - 1, d);
}
function fmtDate(d: Date, locale: string) {
    return d.toLocaleDateString(locale, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    });
}
function nights(ci: Date, co: Date) {
    return Math.max(0, Math.round((co.getTime() - ci.getTime()) / 86400000));
}

export default function Checkout() {
    const { props } = usePage<{
        apartments: {
            id: number;
            name: string;
            name_en: string;
            name_de: string;
            price_per_night: number;
        }[];
        paymentMethods: string[];
    }>();
    const enabledMethods = props.paymentMethods ?? ['bank_transfer'];
    const [isLight, setIsLight] = useState(true);
    const pageRef = useRef<HTMLDivElement>(null);
    useScrollReveals(pageRef);
    /* Stable per-attempt key so a double-submit / retry can't create a second
       booking — the server returns the same confirmation for the same key. */
    const idempotencyKey = useRef<string>(
        globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    );
    const [lang, setLang] = useState<Lang>('hu');

    /* ── URL params — start empty so SSR and initial client render match,
          then populate on mount to avoid hydration mismatch ── */
    const [urlParams, setUrlParams] = useState(new URLSearchParams());

    useEffect(() => {
        setUrlParams(new URLSearchParams(window.location.search));
    }, []);

    // Support both new ?apts=1,2,3 and legacy ?apt=1
    const aptsRaw = urlParams.get('apts') ?? urlParams.get('apt') ?? '1';
    const aptIds = aptsRaw
        .split(',')
        .map(Number)
        .filter((id) => id in APTS_BASE);

    const ci = parseDate(urlParams.get('checkin'));
    const co = parseDate(urlParams.get('checkout'));
    const numAdults = Number(urlParams.get('adults') || 2);
    const numChildren = Number(urlParams.get('children') || 0);
    const numInfants = Number(urlParams.get('infants') || 0);
    const numNights = ci && co ? nights(ci, co) : 3;
    const guestCount = numAdults + numChildren;

    // Build selected apt objects merging DB prices (names resolved later via resolvedApts)
    const selectedApts = aptIds.map((id) => {
        const base = APTS_BASE[id] ?? APTS_BASE[1];
        const dbApt = props.apartments?.find((a) => a.id === id);
        const price = dbApt?.price_per_night ?? base.price;

        return { id, ...base, price, name: '', tag: '' };
    });

    const primaryApt = selectedApts[0] ?? {
        id: 1,
        ...APTS_BASE[1],
        price: APTS_BASE[1].price,
        name: '',
        tag: '',
    };

    /* ── Form state ── */
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [country, setCountry] = useState('HU');
    const [notes, setNotes] = useState('');

    /* ── Payment ── */
    const defaultPayMethod = enabledMethods.includes('bank_transfer')
        ? 'bank'
        : 'card';
    const [payMethod, setPayMethod] = useState<'card' | 'bank'>(
        defaultPayMethod,
    );
    const [ccName, setCcName] = useState('');
    const [ccNum, setCcNum] = useState('');
    const [ccExp, setCcExp] = useState('');
    const [ccCvc, setCcCvc] = useState('');
    const [ccZip, setCcZip] = useState('');

    /* ── Legal ── */
    const [acceptTerms, setAcceptTerms] = useState(true);
    const [acceptMarketing, setAcceptMarketing] = useState(false);
    const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);

    /* ── Promo ── */
    const [promoInput, setPromoInput] = useState('');
    const [promoApplied, setPromoApplied] = useState<{
        code: string;
        label: string;
        type: 'pct' | 'flat';
        value: number;
    } | null>(null);
    const [promoFeedback, setPromoFeedback] = useState('');
    const [promoLoading, setPromoLoading] = useState(false);

    /* ── Success ── */
    const [showSuccess, setShowSuccess] = useState(false);
    const [confirmCode, setConfirmCode] = useState('');
    const [bookingError, setBookingError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    /* ── Theme & language ── */
    useEffect(() => {
        try {
            setIsLight(localStorage.getItem('vadasa-theme') !== 'dark');
            const savedLang = localStorage.getItem(
                'vadasa-lang',
            ) as Lang | null;

            if (savedLang && savedLang in TRANSLATIONS) {
                setLang(savedLang);
            }
        } catch {}
    }, []);

    useEffect(() => {
        document.body.classList.toggle('theme-dark', !isLight);
        document.body.classList.toggle('theme-light', isLight);

        try {
            localStorage.setItem('vadasa-theme', isLight ? 'light' : 'dark');
        } catch {}
    }, [isLight]);

    const t = TRANSLATIONS[lang];

    // Re-resolve names now that `t` is available (lang may have changed after mount)
    const resolvedApts = selectedApts.map((a) => {
        const dbApt = props.apartments?.find((db) => db.id === a.id);

        return {
            ...a,
            name: dbApt
                ? lang === 'de'
                    ? dbApt.name_de
                    : lang === 'en'
                      ? dbApt.name_en
                      : dbApt.name
                : (t.aptData[a.id - 1]?.name ?? a.name),
            tag: t.aptData[a.id - 1]?.tag ?? a.tag,
        };
    });

    /* ── Totals ── */
    const rawSubtotal = resolvedApts.reduce(
        (sum, a) => sum + numNights * a.price,
        0,
    );
    const promoDiscount = promoApplied
        ? promoApplied.type === 'pct'
            ? Math.round((rawSubtotal * promoApplied.value) / 100)
            : promoApplied.value
        : 0;
    const grandTotal = Math.max(0, rawSubtotal - promoDiscount);

    async function applyPromo() {
        const code = promoInput.trim().toUpperCase();

        if (!code || promoLoading) {
return;
}

        setPromoLoading(true);
        setPromoFeedback('');

        try {
            const res = await fetch('/promo/validate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        (
                            document.querySelector(
                                'meta[name="csrf-token"]',
                            ) as HTMLMetaElement
                        )?.content ?? '',
                },
                body: JSON.stringify({ code }),
            });

            if (res.ok) {
                const data = (await res.json()) as {
                    valid: boolean;
                    type: 'pct' | 'flat';
                    value: number;
                    label: string;
                };
                setPromoApplied({
                    code,
                    type: data.type,
                    value: data.value,
                    label: data.label,
                });
                setPromoFeedback(t.sm.promoOk(data.label));
            } else {
                setPromoApplied(null);
                setPromoFeedback(t.sm.promoErr);
            }
        } catch {
            setPromoApplied(null);
            setPromoFeedback(t.sm.promoErr);
        } finally {
            setPromoLoading(false);
        }
    }

    function handlePay() {
        if (!acceptTerms || submitting) {
            return;
        }

        setSubmitting(true);
        setBookingError(null);
        router.post(
            '/checkout',
            {
                first_name: firstName,
                last_name: lastName,
                email,
                phone_number: phone,
                country,
                notes: notes || null,
                apartment_ids: aptIds,
                promo_code: promoApplied?.code ?? null,
                lang,
                arrival_date: urlParams.get('checkin'),
                checkout_date: urlParams.get('checkout'),
                nights_stay: numNights,
                total_price: grandTotal,
                payment_method:
                    payMethod === 'bank' ? 'bank_transfer' : payMethod,
                idempotency_key: idempotencyKey.current,
            },
            {
                onSuccess: (page) => {
                    clearBookingPrefs();

                    const code = (
                        page.props as { flash?: { confirmationCode?: string } }
                    ).flash?.confirmationCode;

                    if (code) {
                        setConfirmCode(code);
                    }

                    setShowSuccess(true);
                },
                onError: (errors) => {
                    const msg =
                        errors.booking ||
                        errors.arrival_date ||
                        errors.checkout_date ||
                        Object.values(errors)[0] ||
                        t.sm.bookingError;
                    setBookingError(msg);
                },
                onFinish: () => setSubmitting(false),
            },
        );
    }

    function handleCcNum(v: string) {
        const digits = v.replace(/\D/g, '').slice(0, 16);
        const parts = digits.match(/.{1,4}/g) || [];
        setCcNum(parts.join('  '));
    }
    function handleCcExp(v: string) {
        const digits = v.replace(/\D/g, '').slice(0, 4);

        if (digits.length > 2) {
            setCcExp(digits.slice(0, 2) + ' / ' + digits.slice(2));
        } else {
            setCcExp(digits);
        }
    }

    const brand = ccNum.replace(/\s/g, '').startsWith('4')
        ? 'visa'
        : ccNum.replace(/\s/g, '').startsWith('5')
          ? 'mc'
          : null;

    return (
        <div className="pg-booking pg-checkout">
            <Head title={t.pageTitle} />

            <div className="ambient" />
            <div className="page" ref={pageRef}>
                {/* Nav */}
                <div className="nav-wrap">
                    <nav className="topbar">
                        <a href="/" className="logo">
                            <div className="logo-mark">
                                <img
                                    src="/favicon.svg"
                                    alt="Vadása Villa"
                                    style={{ width: '100%', height: '100%' }}
                                />
                            </div>
                            <span className="logo-word">Vadása Villa</span>
                        </a>
                        <a href="/book" className="nav-back">
                            <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                            {t.nav.back}
                        </a>
                        <div className="nav-secure">
                            <button
                                className="theme-toggle-btn"
                                id="theme-toggle"
                                aria-label="Toggle theme"
                                onClick={() => setIsLight((v) => !v)}
                            >
                                <svg
                                    className="theme-icon theme-sun"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                                </svg>
                                <svg
                                    className="theme-icon theme-moon"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                                </svg>
                            </button>
                            <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect
                                    x="3"
                                    y="11"
                                    width="18"
                                    height="11"
                                    rx="2"
                                />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            {t.nav.secure}
                        </div>
                    </nav>
                </div>

                {/* Steps */}
                <div className="steps-wrap">
                    <div className="steps">
                        <div className="step done">
                            <span className="step-num">✓</span>
                            {t.steps[0]}
                        </div>
                        <div className="step-bar done" />
                        <div className="step active">
                            <span className="step-num">2</span>
                            {t.steps[1]}
                        </div>
                        <div className="step-bar" />
                        <div className="step">
                            <span className="step-num">3</span>
                            {t.steps[2]}
                        </div>
                    </div>
                </div>

                {/* Head */}
                <div className="page-head" data-reveal>
                    <span className="eyebrow">{t.head.eyebrow}</span>
                    <h1 className="title">
                        {t.head.title[0]}
                        <em>{t.head.title[1]}</em>
                    </h1>
                    <p className="lede">{t.head.lede}</p>
                </div>

                {/* Main grid */}
                <div className="main-grid" id="mainGrid">
                    {/* Left column */}
                    <div className="col-l">
                        {/* 1. Guest details */}
                        <div className="card" id="card-guest" data-reveal>
                            <div className="section-h">
                                <div className="section-h-l">
                                    <span
                                        className="section-h-num"
                                        data-num="1"
                                    >
                                        {t.guest.num}
                                    </span>
                                    <span className="section-h-title">
                                        {t.guest.title}
                                    </span>
                                    <span className="section-h-sub">
                                        {t.guest.sub}
                                    </span>
                                </div>
                                <span className="section-h-r">
                                    <svg
                                        width="13"
                                        height="13"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect
                                            x="3"
                                            y="11"
                                            width="18"
                                            height="11"
                                            rx="2"
                                        />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                    {t.guest.noAccount}
                                </span>
                            </div>
                            <div className="form-grid">
                                <div className="field">
                                    <label htmlFor="f-first">
                                        {t.guest.firstName}
                                    </label>
                                    <input
                                        className="input"
                                        type="text"
                                        id="f-first"
                                        placeholder={t.guest.firstNamePh}
                                        autoComplete="given-name"
                                        value={firstName}
                                        onChange={(e) =>
                                            setFirstName(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="field">
                                    <label htmlFor="f-last">
                                        {t.guest.lastName}
                                    </label>
                                    <input
                                        className="input"
                                        type="text"
                                        id="f-last"
                                        placeholder={t.guest.lastNamePh}
                                        autoComplete="family-name"
                                        value={lastName}
                                        onChange={(e) =>
                                            setLastName(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="field full">
                                    <label htmlFor="f-email">
                                        {t.guest.email}
                                    </label>
                                    <div className="field-input-wrap">
                                        <span className="ico">
                                            <svg
                                                width="15"
                                                height="15"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        </span>
                                        <input
                                            className="input has-icon"
                                            type="email"
                                            id="f-email"
                                            placeholder={t.guest.emailPh}
                                            autoComplete="email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                        />
                                    </div>
                                    <span className="field-hint">
                                        {t.guest.emailHint}
                                    </span>
                                </div>
                                <div className="field">
                                    <label htmlFor="f-phone">
                                        {t.guest.phone}
                                    </label>
                                    <div className="field-input-wrap">
                                        <span className="ico">
                                            <svg
                                                width="15"
                                                height="15"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </span>
                                        <input
                                            className="input has-icon"
                                            type="tel"
                                            id="f-phone"
                                            placeholder={t.guest.phonePh}
                                            autoComplete="tel"
                                            value={phone}
                                            onChange={(e) =>
                                                setPhone(e.target.value)
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="field">
                                    <label htmlFor="f-country">
                                        {t.guest.country}
                                    </label>
                                    <select
                                        className="select"
                                        id="f-country"
                                        autoComplete="country-name"
                                        value={country}
                                        onChange={(e) =>
                                            setCountry(e.target.value)
                                        }
                                    >
                                        <option value="HU">Hungary</option>
                                        <option value="AT">Austria</option>
                                        <option value="DE">Germany</option>
                                        <option value="CH">Switzerland</option>
                                        <option value="GB">
                                            United Kingdom
                                        </option>
                                        <option value="FR">France</option>
                                        <option value="IT">Italy</option>
                                        <option value="NL">Netherlands</option>
                                        <option value="US">
                                            United States
                                        </option>
                                        <option value="OTHER">Other…</option>
                                    </select>
                                </div>
                                <div className="field full">
                                    <label htmlFor="f-notes">
                                        {t.guest.notes}{' '}
                                        <span className="opt">
                                            {t.guest.notesOpt}
                                        </span>
                                    </label>
                                    <textarea
                                        className="textarea"
                                        id="f-notes"
                                        placeholder={t.guest.notesPh}
                                        value={notes}
                                        onChange={(e) =>
                                            setNotes(e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        {/* 2. Payment */}
                        <div className="card" id="card-payment" data-reveal>
                            <div className="section-h">
                                <div className="section-h-l">
                                    <span
                                        className="section-h-num"
                                        data-num="2"
                                    >
                                        {t.pay.num}
                                    </span>
                                    <span className="section-h-title">
                                        {t.pay.title}
                                    </span>
                                    <span className="section-h-sub">
                                        {t.pay.sub}
                                    </span>
                                </div>
                                <span className="section-h-r">
                                    <svg
                                        width="13"
                                        height="13"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                    {t.pay.secure}
                                </span>
                            </div>

                            <div className="pay-methods">
                                {[
                                    {
                                        key: 'card' as const,
                                        dbKey: 'card',
                                        data: t.pay.card,
                                        logos: (
                                            <>
                                                <span className="badge visa">
                                                    VISA
                                                </span>
                                                <span className="badge mc" />
                                            </>
                                        ),
                                    },
                                    {
                                        key: 'bank' as const,
                                        dbKey: 'bank_transfer',
                                        data: t.pay.bank,
                                        logos: (
                                            <svg
                                                width="22"
                                                height="22"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <line
                                                    x1="3"
                                                    y1="21"
                                                    x2="21"
                                                    y2="21"
                                                />
                                                <line
                                                    x1="3"
                                                    y1="10"
                                                    x2="21"
                                                    y2="10"
                                                />
                                                <polyline points="5 6 12 3 19 6" />
                                                <line
                                                    x1="4"
                                                    y1="10"
                                                    x2="4"
                                                    y2="21"
                                                />
                                                <line
                                                    x1="20"
                                                    y1="10"
                                                    x2="20"
                                                    y2="21"
                                                />
                                                <line
                                                    x1="8"
                                                    y1="14"
                                                    x2="8"
                                                    y2="17"
                                                />
                                                <line
                                                    x1="12"
                                                    y1="14"
                                                    x2="12"
                                                    y2="17"
                                                />
                                                <line
                                                    x1="16"
                                                    y1="14"
                                                    x2="16"
                                                    y2="17"
                                                />
                                            </svg>
                                        ),
                                    },
                                ]
                                    .filter((pm) =>
                                        enabledMethods.includes(pm.dbKey),
                                    )
                                    .map((pm) => (
                                        <div
                                            key={pm.key}
                                            className={cn('pay-method', {
                                                active: payMethod === pm.key,
                                            })}
                                            onClick={() => setPayMethod(pm.key)}
                                        >
                                            <div className="pay-method-radio" />
                                            <div className="pay-method-info">
                                                <span className="pay-method-name">
                                                    {pm.data.name}
                                                </span>
                                                <span className="pay-method-meta">
                                                    {pm.data.meta}
                                                </span>
                                            </div>
                                            {pm.key === 'card' ? (
                                                <div className="pay-method-logos">
                                                    {pm.logos}
                                                </div>
                                            ) : (
                                                pm.logos
                                            )}
                                        </div>
                                    ))}
                            </div>

                            {payMethod === 'card' && (
                                <div id="pay-form-card">
                                    <div className="form-grid">
                                        <div className="field full">
                                            <label htmlFor="cc-name">
                                                {t.pay.cardName}
                                            </label>
                                            <input
                                                className="input"
                                                type="text"
                                                id="cc-name"
                                                placeholder={t.pay.cardNamePh}
                                                autoComplete="cc-name"
                                                value={ccName}
                                                onChange={(e) =>
                                                    setCcName(e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="field full">
                                            <label htmlFor="cc-num">
                                                {t.pay.cardNum}
                                            </label>
                                            <div className="card-num-wrap">
                                                <input
                                                    className="input"
                                                    type="text"
                                                    id="cc-num"
                                                    placeholder={
                                                        t.pay.cardNumPh
                                                    }
                                                    maxLength={23}
                                                    inputMode="numeric"
                                                    autoComplete="cc-number"
                                                    value={ccNum}
                                                    onChange={(e) =>
                                                        handleCcNum(
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <div className="card-num-brand">
                                                    <span
                                                        className={cn(
                                                            'card-brand-mark',
                                                            {
                                                                active:
                                                                    brand ===
                                                                    'visa',
                                                            },
                                                        )}
                                                    >
                                                        VISA
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            'card-brand-mark mc',
                                                            {
                                                                active:
                                                                    brand ===
                                                                    'mc',
                                                            },
                                                        )}
                                                    >
                                                        MC
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field">
                                            <label htmlFor="cc-exp">
                                                {t.pay.expiry}
                                            </label>
                                            <input
                                                className="input"
                                                type="text"
                                                id="cc-exp"
                                                placeholder={t.pay.expiryPh}
                                                maxLength={7}
                                                inputMode="numeric"
                                                autoComplete="cc-exp"
                                                value={ccExp}
                                                onChange={(e) =>
                                                    handleCcExp(e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="field">
                                            <label htmlFor="cc-cvc">
                                                {t.pay.cvc}
                                            </label>
                                            <input
                                                className="input"
                                                type="text"
                                                id="cc-cvc"
                                                placeholder={t.pay.cvcPh}
                                                maxLength={4}
                                                inputMode="numeric"
                                                autoComplete="cc-csc"
                                                value={ccCvc}
                                                onChange={(e) =>
                                                    setCcCvc(e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="field full">
                                            <label htmlFor="cc-zip">
                                                {t.pay.zip}
                                            </label>
                                            <input
                                                className="input"
                                                type="text"
                                                id="cc-zip"
                                                placeholder={t.pay.zipPh}
                                                autoComplete="postal-code"
                                                value={ccZip}
                                                onChange={(e) =>
                                                    setCcZip(e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {payMethod === 'bank' && (
                                <div id="pay-form-bank" className="alt-pay">
                                    <div className="alt-pay-icon">
                                        <svg
                                            width="22"
                                            height="22"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line
                                                x1="3"
                                                y1="21"
                                                x2="21"
                                                y2="21"
                                            />
                                            <line
                                                x1="3"
                                                y1="10"
                                                x2="21"
                                                y2="10"
                                            />
                                            <polyline points="5 6 12 3 19 6" />
                                            <line
                                                x1="4"
                                                y1="10"
                                                x2="4"
                                                y2="21"
                                            />
                                            <line
                                                x1="20"
                                                y1="10"
                                                x2="20"
                                                y2="21"
                                            />
                                            <line
                                                x1="8"
                                                y1="14"
                                                x2="8"
                                                y2="17"
                                            />
                                            <line
                                                x1="12"
                                                y1="14"
                                                x2="12"
                                                y2="17"
                                            />
                                            <line
                                                x1="16"
                                                y1="14"
                                                x2="16"
                                                y2="17"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="alt-pay-title">
                                        {t.pay.bankTitle}
                                    </h3>
                                    <p
                                        className="alt-pay-text"
                                        dangerouslySetInnerHTML={{
                                            __html: t.pay.bankText,
                                        }}
                                    />
                                </div>
                            )}

                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    marginTop: '24px',
                                    paddingTop: '24px',
                                    borderTop: '1px solid var(--line-soft)',
                                }}
                            >
                                <div
                                    className="legal-row"
                                    onClick={() => setAcceptTerms((v) => !v)}
                                >
                                    <div
                                        className={cn('legal-cb', {
                                            checked: acceptTerms,
                                        })}
                                    />
                                    <p className="legal-text">
                                        {t.pay.termsPrefix}
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                setLegalDoc('houseRules');
                                            }}
                                        >
                                            {t.pay.houseRules}
                                        </a>
                                        {t.pay.termsSep1}
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                setLegalDoc('termsOfStay');
                                            }}
                                        >
                                            {t.pay.termsOfStay}
                                        </a>
                                        {t.pay.termsSep2}
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                setLegalDoc(
                                                    'cancellationPolicy',
                                                );
                                            }}
                                        >
                                            {t.pay.cancelPolicy}
                                        </a>
                                        {t.pay.termsSuffix}
                                    </p>
                                </div>
                                <div
                                    className="legal-row"
                                    onClick={() =>
                                        setAcceptMarketing((v) => !v)
                                    }
                                >
                                    <div
                                        className={cn('legal-cb', {
                                            checked: acceptMarketing,
                                        })}
                                    />
                                    <p className="legal-text">
                                        {t.pay.marketing}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right column: Summary */}
                    <aside className="summary">
                        <div className="sm-card" data-reveal="right">
                            <div
                                className="sm-cover"
                                id="sm-cover"
                                style={
                                    {
                                        '--apt-tint': primaryApt.tint,
                                        '--apt-color': primaryApt.color,
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src={`/assets/ap${primaryApt.id}/main_image_ap${primaryApt.id}.webp`}
                                    alt={resolvedApts[0]?.name ?? ''}
                                    loading="lazy"
                                />
                                <span className="sm-cover-tag">
                                    {resolvedApts
                                        .map((a) => t.sm.aptLabel(a.id))
                                        .join(' · ')}
                                </span>
                            </div>
                            <div className="sm-body">
                                <span className="sm-name">
                                    {resolvedApts
                                        .map((a) => a.name)
                                        .join(' + ')}
                                </span>
                                <span className="sm-tag">
                                    {resolvedApts.map((a) => a.tag).join(' · ')}
                                </span>

                                <div className="sm-divider" />

                                <div className="sm-stay">
                                    <div className="sm-stay-cell">
                                        <span className="sm-stay-lbl">
                                            {t.sm.checkIn}
                                        </span>
                                        <span className="sm-stay-val">
                                            {ci ? fmtDate(ci, t.locale) : '—'}
                                        </span>
                                        <span className="sm-stay-sub">
                                            {t.sm.afterTime}
                                        </span>
                                    </div>
                                    <div className="sm-stay-cell">
                                        <span className="sm-stay-lbl">
                                            {t.sm.checkOut}
                                        </span>
                                        <span className="sm-stay-val">
                                            {co ? fmtDate(co, t.locale) : '—'}
                                        </span>
                                        <span className="sm-stay-sub">
                                            {t.sm.beforeTime}
                                        </span>
                                    </div>
                                </div>

                                <div className="sm-divider" />

                                <div style={{ padding: '8px 0 4px' }}>
                                    {resolvedApts.map((a, i) => (
                                        <div key={a.id} className="sm-line">
                                            <span className="lbl">
                                                {a.name}
                                                <span className="sublbl">
                                                    {t.sm.nights(
                                                        numNights,
                                                        a.price,
                                                    )}
                                                    {i === 0 && (
                                                        <>
                                                            {' · '}
                                                            {t.sm.guests(
                                                                guestCount,
                                                            )}
                                                            {numInfants > 0
                                                                ? t.sm.infants(
                                                                      numInfants,
                                                                  )
                                                                : ''}
                                                        </>
                                                    )}
                                                </span>
                                            </span>
                                            <span className="val">
                                                {(
                                                    numNights * a.price
                                                ).toLocaleString('hu-HU')}{' '}
                                                Ft
                                            </span>
                                        </div>
                                    ))}
                                    {promoApplied && (
                                        <div className="sm-line">
                                            <span
                                                className="lbl"
                                                style={{ color: 'var(--ok)' }}
                                            >
                                                Promo <b>{promoApplied.code}</b>
                                                <span className="sublbl">
                                                    {t.sm.promoSub}
                                                </span>
                                            </span>
                                            <span
                                                className="val"
                                                style={{ color: 'var(--ok)' }}
                                            >
                                                −
                                                {promoDiscount.toLocaleString(
                                                    'hu-HU',
                                                )}{' '}
                                                Ft
                                            </span>
                                        </div>
                                    )}
                                    <div className="sm-line total">
                                        <span className="lbl">
                                            {t.sm.total}
                                            <span className="sublbl">
                                                {t.sm.totalSub}
                                            </span>
                                        </span>
                                        <span className="val">
                                            {grandTotal.toLocaleString('hu-HU')}{' '}
                                            Ft
                                        </span>
                                    </div>
                                </div>

                                <div style={{ marginTop: '18px' }}>
                                    <div className="promo-row">
                                        <input
                                            className="promo-input"
                                            type="text"
                                            placeholder={t.sm.promoPh}
                                            value={promoInput}
                                            onChange={(e) =>
                                                setPromoInput(e.target.value)
                                            }
                                            onKeyDown={(e) =>
                                                e.key === 'Enter' &&
                                                applyPromo()
                                            }
                                        />
                                        <button
                                            className="promo-btn"
                                            onClick={applyPromo}
                                            disabled={promoLoading}
                                        >
                                            {promoLoading ? '…' : t.sm.apply}
                                        </button>
                                    </div>
                                    {promoFeedback && (
                                        <div
                                            style={{
                                                fontSize: '11.5px',
                                                color: promoApplied
                                                    ? '#B8D26F'
                                                    : 'var(--muted)',
                                                marginTop: '8px',
                                                paddingLeft: '4px',
                                            }}
                                        >
                                            {promoFeedback}
                                        </div>
                                    )}
                                </div>

                                {bookingError && (
                                    <div className="sm-error" role="alert">
                                        {bookingError}
                                    </div>
                                )}

                                <button
                                    className="sm-cta"
                                    disabled={!acceptTerms || submitting}
                                    onClick={handlePay}
                                >
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect
                                            x="3"
                                            y="11"
                                            width="18"
                                            height="11"
                                            rx="2"
                                        />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                    {submitting ? '…' : t.sm.cta}
                                    <span className="price">
                                        {grandTotal.toLocaleString('hu-HU')} Ft
                                    </span>
                                </button>

                                <div className="sm-trust">
                                    {t.sm.trust.map((row, i) => (
                                        <div key={i} className="sm-trust-row">
                                            <svg
                                                width="15"
                                                height="15"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>
                                                <b>{row.bold}</b>
                                                {row.rest}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Success dialog */}
            <div className={cn('success-overlay', { show: showSuccess })}>
                <div className="success-dialog">
                    <div className="success-icon">
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </div>
                    <h2>
                        {t.success.title[0]}
                        <em>{t.success.title[1]}</em>
                    </h2>
                    <p
                        dangerouslySetInnerHTML={{
                            __html: t.success.body(email),
                        }}
                    />
                    <div className="success-meta">
                        <div>
                            <div className="success-meta-lbl">
                                {t.success.confLabel}
                            </div>
                            <div className="success-meta-val">
                                {confirmCode}
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div className="success-meta-lbl">
                                {t.success.paidLabel}
                            </div>
                            <div className="success-meta-val">
                                {grandTotal.toLocaleString('hu-HU')} Ft
                            </div>
                        </div>
                    </div>
                    <a href="/" className="success-cta">
                        {t.success.cta}
                        <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                        >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </a>
                </div>
            </div>

            {legalDoc && (
                <LegalModal
                    lang={lang}
                    initialDoc={legalDoc}
                    tabLabels={{
                        houseRules: t.pay.houseRules,
                        termsOfStay: t.pay.termsOfStay,
                        cancellationPolicy: t.pay.cancelPolicy,
                    }}
                    closeLabel={
                        { en: 'Close', hu: 'Bezárás', de: 'Schließen' }[lang]
                    }
                    onClose={() => setLegalDoc(null)}
                />
            )}
        </div>
    );
}

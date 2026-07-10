import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import '../../css/app.css';
import '../../css/pages/welcome.css';
import LegalModal from '../components/LegalModal';
import {
    gsap,
    prefersReducedMotion,
    scrollToSection,
    useGSAP,
    useScrollReveals,
    useSmoothScroll,
} from '../lib/gsapSetup';
import type { LegalDocKey } from '../lib/legalContent';
import { cn } from '../lib/utils';
import {
    APT_IMAGES,
    APT_SPECS,
    LANG_META,
    T,
    VILLA_IMAGES,
} from '../lib/welcomeContent';
import type { Lang, SharedApartment } from '../lib/welcomeContent';
import '../../css/components/legal-modal.css';

const MAP_EMBED =
    'https://maps.google.com/maps?q=46.8776,16.5483&z=14&output=embed';
const MAP_DIRECTIONS =
    'https://www.google.com/maps/dir/?api=1&destination=46.8776,16.5483';

/* Footer legal centre — short tab labels per language. */
const LEGAL_TAB_LABELS: Record<Lang, Record<LegalDocKey, string>> = {
    en: {
        imprint: 'Imprint',
        privacy: 'Privacy',
        cookiePolicy: 'Cookies',
        houseRules: 'House rules',
        termsOfStay: 'Terms',
        cancellationPolicy: 'Cancellation',
    },
    hu: {
        imprint: 'Impresszum',
        privacy: 'Adatkezelés',
        cookiePolicy: 'Sütik',
        houseRules: 'Házirend',
        termsOfStay: 'ÁSZF',
        cancellationPolicy: 'Lemondás',
    },
    de: {
        imprint: 'Impressum',
        privacy: 'Datenschutz',
        cookiePolicy: 'Cookies',
        houseRules: 'Hausordnung',
        termsOfStay: 'AGB',
        cancellationPolicy: 'Stornierung',
    },
};

const FOOTER_LEGAL_DOCS: LegalDocKey[] = [
    'imprint',
    'privacy',
    'cookiePolicy',
    'termsOfStay',
    'houseRules',
    'cancellationPolicy',
];

const LEGAL_CLOSE_LABEL: Record<Lang, string> = {
    en: 'Close',
    hu: 'Bezárás',
    de: 'Schließen',
};

const COOKIE_NOTE: Record<
    Lang,
    { text: string; accept: string; more: string }
> = {
    en: {
        text: 'We use only essential cookies needed for the site to work — no tracking.',
        accept: 'Got it',
        more: 'Cookie notice',
    },
    hu: {
        text: 'Csak a működéshez szükséges sütiket használunk — nincs nyomkövetés.',
        accept: 'Rendben',
        more: 'Süti tájékoztató',
    },
    de: {
        text: 'Wir verwenden nur notwendige Cookies für den Betrieb — kein Tracking.',
        accept: 'Verstanden',
        more: 'Cookie-Hinweis',
    },
};

/* HugeIcons-style stroke glyphs (24×24), embedded inline so no extra dependency. */
const ICON_PATHS = {
    pool: (
        <>
            <path d="M2.5 16.5c1.4 1.2 2.8 1.2 4.2 0s2.8-1.2 4.2 0 2.8 1.2 4.2 0 2.8-1.2 4.2 0" />
            <path d="M2.5 20.5c1.4 1.2 2.8 1.2 4.2 0s2.8-1.2 4.2 0 2.8 1.2 4.2 0 2.8-1.2 4.2 0" />
            <path d="M8 13.5V6a2.5 2.5 0 0 1 5 0v7.5M8 9.5h5" />
        </>
    ),
    pavilion: (
        <>
            <path d="M3 21h18M5.5 21V10.5M18.5 21V10.5" />
            <path d="M3 10.5 12 4l9 6.5" />
            <path d="M8.5 21v-4.5a3.5 3.5 0 0 1 7 0V21" />
        </>
    ),
    bbq: (
        <>
            <path d="M4 7.5h16l-1.4 6.2a6.5 6.5 0 0 1-13.2 0L4 7.5Z" />
            <path d="M8.5 17.5 7 21M15.5 17.5 17 21" />
            <path d="M9.5 3.5c.7.6.7 1.4 0 2M13 3.5c.7.6.7 1.4 0 2" />
        </>
    ),
    garden: (
        <>
            <path d="M12 21v-7.5" />
            <path d="M12 13.5c0-3.3 2.6-6 5.9-6 0 3.3-2.6 6-5.9 6Z" />
            <path d="M12 16.5c0-2.7-2.2-4.9-4.9-4.9 0 2.7 2.2 4.9 4.9 4.9Z" />
        </>
    ),
    wifi: (
        <>
            <path d="M4.5 11.5a11 11 0 0 1 15 0" />
            <path d="M7.5 15a7 7 0 0 1 9 0" />
            <path d="M12 18.7h.01" />
        </>
    ),
    kitchen: (
        <>
            <path d="M3.5 10h17v2.5a6.5 6.5 0 0 1-6.5 6.5h-4A6.5 6.5 0 0 1 3.5 12.5V10Z" />
            <path d="M2.5 10h19" />
            <path d="M9 6.5c-.7-1 .1-2 .8-2.7M13 6.5c-.7-1 .1-2 .8-2.7" />
        </>
    ),
    parking: (
        <>
            <rect x="4" y="3.5" width="16" height="17" rx="3.5" />
            <path d="M9.5 16.5v-9h3.2a3 3 0 0 1 0 6H9.5" />
        </>
    ),
    entrance: (
        <>
            <path d="M5.5 21V4.2a1.2 1.2 0 0 1 1.2-1.2h10.6a1.2 1.2 0 0 1 1.2 1.2V21" />
            <path d="M3.5 21h17" />
            <path d="M13.6 12.2h.02" />
        </>
    ),
    family: (
        <>
            <circle cx="8" cy="6" r="2.6" />
            <circle cx="16.5" cy="6.5" r="2.1" />
            <path d="M3.5 20v-3a4.5 4.5 0 0 1 9 0v3" />
            <path d="M14 20v-3a3.5 3.5 0 0 1 6.6-1.7" />
        </>
    ),
    trails: (
        <>
            <path d="M12 3 6.5 11.5H10L6 17h12l-4-5.5h3.5L12 3Z" />
            <path d="M12 17v4" />
        </>
    ),
    terrace: (
        <>
            <circle cx="12" cy="12" r="3.8" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
        </>
    ),
    concierge: (
        <>
            <path d="M21 11.4a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.4-.7L3 21l1.9-5.6A8.4 8.4 0 0 1 12 3a8.5 8.5 0 0 1 9 8.4Z" />
            <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
        </>
    ),
    jacuzzi: (
        <>
            <path d="M3 17.5c1.3 1.1 2.6 1.1 3.9 0s2.6-1.1 3.9 0 2.6 1.1 3.9 0 2.6-1.1 3.9 0" />
            <path d="M4 17V9.5A2.5 2.5 0 0 1 6.5 7h11A2.5 2.5 0 0 1 20 9.5V17" />
            <circle cx="9" cy="11" r="0.6" />
            <circle cx="12" cy="9.5" r="0.6" />
            <circle cx="15" cy="11" r="0.6" />
        </>
    ),
    sauna: (
        <>
            <path d="M4 10.5 12 4l8 6.5" />
            <path d="M5.5 10.5V20h13v-9.5" />
            <path d="M9 20v-4.5a3 3 0 0 1 6 0V20" />
            <path d="M9.5 14h5" />
        </>
    ),
} as const;

type IconName = keyof typeof ICON_PATHS;

function GlyphIcon({ name, size = 22 }: { name: IconName; size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {ICON_PATHS[name]}
        </svg>
    );
}

/* Amenities that get a full-photo treatment: index into the items list + image + icon. */
const AMENITY_FEATURED: { idx: number; img: string; icon: IconName }[] = [
    { idx: 0, img: VILLA_IMAGES.poolView, icon: 'pool' },
    { idx: 1, img: VILLA_IMAGES.pavilion, icon: 'pavilion' },
    { idx: 3, img: VILLA_IMAGES.garden, icon: 'garden' },
    { idx: 10, img: VILLA_IMAGES.terrace, icon: 'terrace' },
    { idx: 12, img: VILLA_IMAGES.jacuzzi, icon: 'jacuzzi' },
    { idx: 13, img: VILLA_IMAGES.sauna, icon: 'sauna' },
];

/* Icon per amenity index, matching the order of the translated items list. */
const AMENITY_ICON_KEYS: IconName[] = [
    'pool',
    'pavilion',
    'bbq',
    'garden',
    'wifi',
    'kitchen',
    'parking',
    'entrance',
    'family',
    'trails',
    'terrace',
    'concierge',
    'jacuzzi',
    'sauna',
];

/* Oversized glyphs that drift behind the amenities section on scroll. */
const AMENITY_BG_ICONS: IconName[] = [
    'pool',
    'garden',
    'terrace',
    'wifi',
    'bbq',
    'trails',
];

const LOCATION_ICONS: React.ReactNode[] = [
    <path
        key="pin"
        d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />,
    <path
        key="car"
        d="M5 16 7 9h10l2 7M5 16h14M5 16v3h2v-2h10v2h2v-3M8.5 13h.01M15.5 13h.01"
    />,
    <path key="wine" d="M8 3h8c0 5-1.5 8-4 8s-4-3-4-8ZM12 11v8M8 21h8" />,
];

export default function Welcome() {
    const { props } = usePage<{
        apartments: SharedApartment[];
        detectedLang: Lang;
    }>();
    const dbApts = props.apartments ?? [];
    const aptPrices = dbApts.length
        ? dbApts.map((a) => a.price_per_night)
        : [199, 189, 249];

    const [lang, setLang] = useState<Lang>('en');
    const [langOpen, setLangOpen] = useState(false);
    const [isLight, setIsLight] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [lightbox, setLightbox] = useState<{
        images: readonly string[];
        idx: number;
    } | null>(null);
    const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
    const [cookieAck, setCookieAck] = useState(true);

    const pageRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const langRef = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLDivElement>(null);

    const t = T[lang];

    const getAptName = (idx: number, fallback: string): string => {
        const db = dbApts[idx];

        if (!db) {
            return fallback;
        }

        if (lang === 'de') {
            return db.name_de;
        }

        if (lang === 'en') {
            return db.name_en;
        }

        return db.name;
    };

    /* ── Persisted preferences ── */
    useEffect(() => {
        try {
            const savedLang = localStorage.getItem(
                'vadasa-lang',
            ) as Lang | null;

            if (savedLang && savedLang in T) {
                setLang(savedLang);
            } else if (props.detectedLang in T) {
                setLang(props.detectedLang);
            }

            setIsLight(localStorage.getItem('vadasa-theme') !== 'dark');
            setCookieAck(localStorage.getItem('vadasa-cookie-ack') === '1');
        } catch {}
    }, []);

    const acceptCookies = () => {
        setCookieAck(true);

        try {
            localStorage.setItem('vadasa-cookie-ack', '1');
        } catch {}
    };

    useEffect(() => {
        document.body.classList.toggle('theme-dark', !isLight);
        document.body.classList.toggle('theme-light', isLight);

        try {
            localStorage.setItem('vadasa-theme', isLight ? 'light' : 'dark');
        } catch {}
    }, [isLight]);

    useEffect(() => {
        try {
            localStorage.setItem('vadasa-lang', lang);
        } catch {}
    }, [lang]);

    /* ── Nav chrome ── */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (
                langRef.current &&
                !langRef.current.contains(e.target as Node)
            ) {
                setLangOpen(false);
            }
        };
        document.addEventListener('click', handler);

        return () => document.removeEventListener('click', handler);
    }, []);

    /* ── Lightbox keyboard / scroll lock ── */
    useEffect(() => {
        if (!lightbox) {
            return;
        }

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setLightbox(null);
            }

            if (e.key === 'ArrowLeft') {
                setLightbox(
                    (m) =>
                        m && {
                            ...m,
                            idx:
                                (m.idx - 1 + m.images.length) % m.images.length,
                        },
                );
            }

            if (e.key === 'ArrowRight') {
                setLightbox(
                    (m) => m && { ...m, idx: (m.idx + 1) % m.images.length },
                );
            }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [lightbox]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    /* ── GSAP ── */
    useSmoothScroll();
    useScrollReveals(pageRef);

    useGSAP(
        () => {
            const intro = introRef.current;

            if (prefersReducedMotion()) {
                if (intro) {
                    gsap.set(intro, { display: 'none' });
                }

                return;
            }

            /* Hero reveal — built paused so the intro curtain can hand off to it. */
            const heroTl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                paused: true,
            });
            heroTl
                .from(
                    '.hero-bg img',
                    { scale: 1.12, duration: 2.2, ease: 'power2.out' },
                    0,
                )
                .from(
                    '.hero .eyebrow',
                    { y: 24, opacity: 0, duration: 0.9 },
                    0.35,
                )
                .from(
                    '.hero-title .line > span',
                    { yPercent: 112, duration: 1.15, stagger: 0.14 },
                    0.45,
                )
                .from('.hero-sub', { y: 28, opacity: 0, duration: 0.9 }, 0.95)
                .from(
                    '.hero-actions',
                    { y: 24, opacity: 0, duration: 0.9 },
                    1.1,
                )
                .from(
                    '.hero-chips .hero-chip',
                    { y: 18, opacity: 0, duration: 0.6, stagger: 0.06 },
                    1.2,
                )
                .from('.hero-scroll-hint', { opacity: 0, duration: 1 }, 1.5)
                .from(
                    '.site-nav-inner',
                    { y: -28, opacity: 0, duration: 0.9 },
                    0.6,
                );

            /* Opening sequence: branded curtain that lifts to reveal the hero.
               Plays on every load; the hero reveal is handed off as it lifts. */
            if (intro) {
                document.documentElement.classList.add('intro-active');

                const counter =
                    intro.querySelector<HTMLElement>('.intro-count');
                const counterVal = { v: 0 };

                const master = gsap.timeline({
                    defaults: { ease: 'power3.out' },
                    onComplete: () => {
                        document.documentElement.classList.remove(
                            'intro-active',
                        );
                        gsap.set(intro, { display: 'none' });
                    },
                });

                master
                    .from(
                        '.intro-word-inner',
                        { yPercent: 110, duration: 1.05, ease: 'power4.out' },
                        0.15,
                    )
                    .from(
                        '.intro-eyebrow',
                        { y: 18, opacity: 0, duration: 0.8 },
                        0.35,
                    )
                    .fromTo(
                        '.intro-line',
                        { scaleX: 0 },
                        { scaleX: 1, duration: 1.2, ease: 'power2.inOut' },
                        0.35,
                    )
                    .to(
                        counterVal,
                        {
                            v: 100,
                            duration: 1.7,
                            ease: 'power1.inOut',
                            onUpdate: () => {
                                if (counter) {
                                    counter.textContent = `${Math.round(counterVal.v)}%`;
                                }
                            },
                        },
                        0.2,
                    )
                    .to(
                        '.intro-center',
                        {
                            autoAlpha: 0,
                            yPercent: -12,
                            duration: 0.6,
                            ease: 'power2.in',
                        },
                        '+=0.12',
                    )
                    .to(
                        '.intro-panel',
                        {
                            yPercent: -100,
                            duration: 1.05,
                            ease: 'power4.inOut',
                            stagger: 0.07,
                        },
                        '<0.05',
                    )
                    /* explicitly play the hero reveal as the curtain lifts — a
                       paused child timeline added via .add() does not reliably
                       resume, which left the hero text stuck hidden. */
                    .call(() => heroTl.play(), undefined, '<0.4');
            } else {
                if (intro) {
                    gsap.set(intro, { display: 'none' });
                }

                heroTl.play();
            }

            gsap.to('.hero-bg', {
                yPercent: 14,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            /* ── Amenities: feature cards swim in/out, image parallax, drifting glyphs ── */
            const amenities = document.getElementById('amenities');

            if (amenities) {
                amenities
                    .querySelectorAll('[data-amenity-feature]')
                    .forEach((card, i) => {
                        const dir = i % 2 === 0 ? -1 : 1;
                        gsap.fromTo(
                            card,
                            {
                                autoAlpha: 0,
                                xPercent: 9 * dir,
                                y: 60,
                                scale: 0.93,
                                rotateZ: 1.4 * dir,
                            },
                            {
                                autoAlpha: 1,
                                xPercent: 0,
                                y: 0,
                                scale: 1,
                                rotateZ: 0,
                                ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: card,
                                    start: 'top 95%',
                                    end: 'top 56%',
                                    scrub: 0.6,
                                },
                            },
                        );
                    });

                amenities
                    .querySelectorAll('[data-amenity-feature-img]')
                    .forEach((img) => {
                        gsap.fromTo(
                            img,
                            { yPercent: -7, scale: 1.16 },
                            {
                                yPercent: 7,
                                scale: 1.16,
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: img.closest(
                                        '[data-amenity-feature]',
                                    ),
                                    start: 'top bottom',
                                    end: 'bottom top',
                                    scrub: true,
                                },
                            },
                        );
                    });

                amenities
                    .querySelectorAll('[data-amenity-float]')
                    .forEach((el, i) => {
                        const dist = 36 + i * 16;
                        const rot = (i % 2 === 0 ? 1 : -1) * (8 + i * 5);
                        gsap.fromTo(
                            el,
                            { yPercent: -dist * 0.6, rotate: -rot * 0.5 },
                            {
                                yPercent: dist,
                                rotate: rot,
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: amenities,
                                    start: 'top bottom',
                                    end: 'bottom top',
                                    scrub: true,
                                },
                            },
                        );
                    });
            }
        },
        { scope: pageRef },
    );

    const goTo = (id: string) => {
        setMenuOpen(false);
        scrollToSection(id);
    };

    const navItems: [string, string][] = [
        [t.nav.theVilla, 'story'],
        [t.nav.apartments, 'apartments'],
        [t.nav.amenities, 'amenities'],
        [t.nav.gallery, 'gallery'],
        [t.nav.location, 'location'],
    ];

    const galleryImages = [
        VILLA_IMAGES.poolView,
        VILLA_IMAGES.garden,
        VILLA_IMAGES.pavilion,
        APT_IMAGES[0][1],
        APT_IMAGES[1][1],
        VILLA_IMAGES.jacuzziWide,
        VILLA_IMAGES.showerSauna,
    ] as const;

    return (
        <div ref={pageRef} className="pg-welcome">
            <Head title={t.pageTitle} />

            {/* ── Opening sequence (curtain reveal) ── */}
            <div className="intro" ref={introRef} aria-hidden="true">
                <div className="intro-panels">
                    <span className="intro-panel" />
                    <span className="intro-panel" />
                    <span className="intro-panel" />
                    <span className="intro-panel" />
                    <span className="intro-panel" />
                </div>
                <div className="intro-center">
                    <span className="intro-eyebrow">Vadása · Hungary</span>
                    <span className="intro-word">
                        <span className="intro-word-inner">Vadása Villa</span>
                    </span>
                    <span className="intro-line" />
                    <span className="intro-count">0%</span>
                </div>
            </div>

            {/* ── Navigation ── */}
            <header
                className={cn('site-nav', {
                    scrolled: scrolled || menuOpen,
                    'menu-open': menuOpen,
                })}
            >
                <div className="site-nav-inner">
                    <a href="/" className="logo">
                        <div className="logo-mark">
                            <img src="/favicon.svg" alt="Vadása Villa" />
                        </div>
                        <span className="logo-word">Vadása Villa</span>
                    </a>
                    <nav className="nav-links" aria-label="Sections">
                        {navItems.map(([label, id]) => (
                            <button
                                key={id}
                                className="nav-link"
                                onClick={() => goTo(id)}
                            >
                                {label}
                            </button>
                        ))}
                    </nav>
                    <div className="nav-right">
                        <button
                            className="icon-btn"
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
                        <div className="lang-selector" ref={langRef}>
                            <button
                                className="icon-btn lang-btn"
                                aria-label="Select language"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLangOpen((v) => !v);
                                }}
                            >
                                <img
                                    className="lang-flag"
                                    src={LANG_META[lang].flagSrc}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <span className="lang-code">
                                    {LANG_META[lang].code}
                                </span>
                            </button>
                            {langOpen && (
                                <div className="lang-dropdown">
                                    {(['en', 'hu', 'de'] as Lang[]).map((l) => (
                                        <button
                                            key={l}
                                            className={cn('lang-opt', {
                                                active: l === lang,
                                            })}
                                            onClick={() => {
                                                setLang(l);
                                                setLangOpen(false);
                                            }}
                                        >
                                            <img
                                                className="lang-flag"
                                                src={LANG_META[l].flagSrc}
                                                alt=""
                                                aria-hidden="true"
                                            />
                                            {LANG_META[l].label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <Link
                            href="/book"
                            prefetch
                            className="btn btn-solid nav-book"
                        >
                            {t.nav.bookNow}
                        </Link>
                        <button
                            className="icon-btn burger"
                            aria-label="Menu"
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((v) => !v)}
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Mobile menu ── */}
            <div className={cn('mobile-menu', { open: menuOpen })}>
                {navItems.map(([label, id]) => (
                    <button
                        key={id}
                        className="mobile-menu-link"
                        onClick={() => goTo(id)}
                    >
                        {label}
                    </button>
                ))}
                <Link
                    href="/book"
                    prefetch
                    className="btn btn-solid"
                    onClick={() => setMenuOpen(false)}
                >
                    {t.nav.bookNow}
                </Link>
            </div>

            {/* ── Hero ── */}
            <section className="hero" ref={heroRef}>
                <div className="hero-bg">
                    <img
                        src={VILLA_IMAGES.hero}
                        alt="Vadása Villa surrounded by forest"
                        fetchPriority="high"
                    />
                </div>
                <div className="hero-scrim" />
                <div className="hero-content">
                    <span className="eyebrow">{t.hero.eyebrow}</span>
                    <h1 className="hero-title">
                        <span className="line">
                            <span>{t.hero.h1.l1}</span>
                        </span>
                        <span className="line">
                            <span>
                                <em>{t.hero.h1.em}</em>
                                {t.hero.h1.l2}
                            </span>
                        </span>
                        <span className="line">
                            <span>{t.hero.h1.l3}</span>
                        </span>
                    </h1>
                    <p className="hero-sub">{t.hero.sub}</p>
                    <div className="hero-actions">
                        <Link href="/book" prefetch className="btn btn-solid">
                            {t.booking.checkAvailability}
                        </Link>
                        <button
                            className="btn btn-hero-ghost"
                            onClick={() => goTo('apartments')}
                        >
                            {t.nav.apartments}
                        </button>
                    </div>
                    <div className="hero-chips">
                        {t.hero.chips.map((chip) => (
                            <span key={chip} className="hero-chip">
                                {chip}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="hero-scroll-hint">Scroll</div>
            </section>

            {/* ── Story ── */}
            <section id="story">
                <div className="story-grid container">
                    <div className="story-media" data-reveal="left">
                        <div className="story-media-frame">
                            <img
                                src={VILLA_IMAGES.pool}
                                alt={t.story.badge[0]}
                                data-parallax="7"
                                loading="lazy"
                            />
                        </div>
                        <div className="story-badge">
                            <b>{t.story.badge[0]}</b>
                            <span>{t.story.badge[1]}</span>
                        </div>
                    </div>
                    <div className="story-copy">
                        <span className="eyebrow" data-reveal>
                            {t.story.eyebrow}
                        </span>
                        <h2 className="section-title" data-reveal>
                            {t.story.title[0]}
                            <em>{t.story.title[1]}</em>
                            {t.story.title[2]}
                        </h2>
                        {t.story.body.map((p, i) => (
                            <p key={i} data-reveal>
                                {p}
                            </p>
                        ))}
                        <div className="story-stats" data-reveal-group>
                            <div className="story-stat">
                                <b>3</b>
                                <span>{t.story.statLabels[0]}</span>
                            </div>
                            <div className="story-stat">
                                <b>14</b>
                                <span>{t.story.statLabels[1]}</span>
                            </div>
                            <div className="story-stat">
                                <b>
                                    2400 <span className="unit">m²</span>
                                </b>
                                <span>{t.story.statLabels[2]}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Apartments ── */}
            <section id="apartments" className="apartments">
                <div className="container">
                    <div className="section-head">
                        <span className="eyebrow" data-reveal>
                            {t.aptsSection.eyebrow}
                        </span>
                        <h2 className="section-title" data-reveal>
                            {t.aptsSection.title[0]}{' '}
                            <em>{t.aptsSection.title[1]}</em>
                            {t.aptsSection.title[2]}
                        </h2>
                        <p className="lede" data-reveal>
                            {t.aptsSection.lede}
                        </p>
                    </div>
                    <div className="apt-list">
                        {t.aptData.map((apt, idx) => {
                            const spec = APT_SPECS[idx];

                            return (
                                <article
                                    key={apt.label}
                                    className={cn('apt-card', {
                                        flip: idx % 2 === 1,
                                    })}
                                >
                                    <div
                                        className="apt-media"
                                        data-reveal={
                                            idx % 2 === 1 ? 'right' : 'left'
                                        }
                                        onClick={() =>
                                            setLightbox({
                                                images: APT_IMAGES[idx],
                                                idx: 0,
                                            })
                                        }
                                    >
                                        <img
                                            src={APT_IMAGES[idx][0]}
                                            alt={getAptName(idx, apt.name)}
                                            data-parallax="7"
                                            loading="lazy"
                                        />
                                        <span className="apt-media-count">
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
                                                    y="3"
                                                    width="18"
                                                    height="18"
                                                    rx="3"
                                                />
                                                <circle cx="9" cy="9" r="2" />
                                                <path d="m21 15-3.5-3.5L7 22" />
                                            </svg>
                                            {APT_IMAGES[idx].length}
                                        </span>
                                    </div>
                                    <div className="apt-body" data-reveal>
                                        <span className="apt-num">
                                            № {idx + 1}
                                        </span>
                                        <h3 className="apt-name">
                                            {getAptName(idx, apt.name)}
                                        </h3>
                                        <span className="apt-tagline">
                                            {apt.tagline}
                                        </span>
                                        <p className="apt-desc">{apt.desc}</p>
                                        <div className="apt-specs">
                                            <div className="apt-spec">
                                                <b>{spec.guests}</b>
                                                <span>
                                                    {t.aptShared.guests}
                                                </span>
                                            </div>
                                            <div className="apt-spec">
                                                <b>{spec.bedrooms}</b>
                                                <span>
                                                    {t.aptShared.bedrooms}
                                                </span>
                                            </div>
                                            <div className="apt-spec">
                                                <b>{spec.size} m²</b>
                                                <span>{t.aptShared.size}</span>
                                            </div>
                                        </div>
                                        <div className="apt-feats">
                                            {apt.feats.map((f) => (
                                                <span
                                                    key={f}
                                                    className="apt-feat"
                                                >
                                                    {f}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="apt-foot">
                                            <div className="apt-price">
                                                <small>
                                                    {t.aptShared.from}
                                                </small>
                                                <b>
                                                    {aptPrices[
                                                        idx
                                                    ]?.toLocaleString(
                                                        'hu-HU',
                                                    )}{' '}
                                                    Ft{' '}
                                                    <span>
                                                        {t.aptShared.perNight}
                                                    </span>
                                                </b>
                                            </div>
                                            <Link
                                                href={`/book?apt=${spec.id}`}
                                                prefetch
                                                className="btn btn-solid"
                                            >
                                                {t.aptShared.bookNow}
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── Amenities ── */}
            <section id="amenities" className="amenities">
                <div className="amenity-bg" aria-hidden="true">
                    {AMENITY_BG_ICONS.map((name, i) => (
                        <span
                            key={name}
                            className={`amenity-bg-icon abg-${i}`}
                            data-amenity-float
                        >
                            <GlyphIcon name={name} size={170} />
                        </span>
                    ))}
                </div>
                <div className="container">
                    <div className="section-head">
                        <span className="eyebrow" data-reveal>
                            {t.amenities.eyebrow}
                        </span>
                        <h2 className="section-title" data-reveal>
                            {t.amenities.title}
                        </h2>
                        <p className="lede" data-reveal>
                            {t.amenities.lede}
                        </p>
                    </div>

                    <div className="amenity-mosaic">
                        {AMENITY_FEATURED.map(({ idx, img, icon }, i) => {
                            const [title, sub] = t.amenities.items[idx];

                            return (
                                <article
                                    key={title}
                                    className={`amenity-tile amenity-tile-${i}`}
                                    data-amenity-feature
                                >
                                    <div className="amenity-tile-media">
                                        <img
                                            src={img}
                                            alt={title}
                                            loading="lazy"
                                            data-amenity-feature-img
                                        />
                                    </div>
                                    <div className="amenity-tile-text">
                                        <div className="amenity-tile-head">
                                            <span className="amenity-tile-icon">
                                                <GlyphIcon
                                                    name={icon}
                                                    size={24}
                                                />
                                            </span>
                                            <h3>{title}</h3>
                                        </div>
                                        <p>{sub}</p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="amenity-list" data-reveal-group>
                        {t.amenities.items.map(([title, sub], i) =>
                            AMENITY_FEATURED.some((f) => f.idx === i) ? null : (
                                <div key={title} className="amenity-item">
                                    <span className="amenity-item-icon">
                                        <GlyphIcon
                                            name={AMENITY_ICON_KEYS[i]}
                                            size={26}
                                        />
                                    </span>
                                    <div className="amenity-item-text">
                                        <b>{title}</b>
                                        <span>{sub}</span>
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </section>

            {/* ── Gallery ── */}
            <section id="gallery" className="gallery">
                <div className="container">
                    <div className="section-head">
                        <span className="eyebrow" data-reveal>
                            {t.gallery.eyebrow}
                        </span>
                        <h2 className="section-title" data-reveal>
                            {t.gallery.title[0]}
                            <em>{t.gallery.title[1]}</em>
                            {t.gallery.title[2]}
                        </h2>
                    </div>
                    <div className="gallery-grid" data-reveal-group>
                        {galleryImages.map((src, i) => (
                            <div
                                key={src}
                                className="gallery-item"
                                onClick={() =>
                                    setLightbox({
                                        images: galleryImages,
                                        idx: i,
                                    })
                                }
                            >
                                <img
                                    src={src}
                                    alt={t.gallery.labels[i]}
                                    loading="lazy"
                                />
                                <span className="gallery-label">
                                    {t.gallery.labels[i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Location ── */}
            <section id="location">
                <div className="container">
                    <div className="section-head">
                        <span className="eyebrow" data-reveal>
                            {t.location.eyebrow}
                        </span>
                        <h2 className="section-title" data-reveal>
                            {t.location.title[0]}
                            <em>{t.location.title[1]}</em>
                            {t.location.title[2]}
                        </h2>
                        <p className="lede" data-reveal>
                            {t.location.lede}
                        </p>
                    </div>
                    <div className="location-grid">
                        <div className="location-points" data-reveal-group>
                            {t.location.points.map(([title, body], i) => (
                                <div key={title} className="location-point">
                                    <span className="location-point-icon">
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            {LOCATION_ICONS[i]}
                                        </svg>
                                    </span>
                                    <div>
                                        <b>{title}</b>
                                        <p>{body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="location-map" data-reveal="right">
                            <iframe
                                src={MAP_EMBED}
                                title="Vadása Villa map"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="location-map-card">
                                <b>{t.location.mapLabel}</b>
                                <span>
                                    {t.location.mapPlace} ·{' '}
                                    {t.location.mapLocation}
                                </span>
                                <span>{t.location.mapCoords}</span>
                                <a
                                    href={MAP_DIRECTIONS}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {t.location.directions} →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section>
                <div className="container">
                    <div className="cta-band" data-reveal>
                        <div className="cta-band-bg">
                            <img
                                src={VILLA_IMAGES.pavilion}
                                alt=""
                                data-parallax="9"
                                loading="lazy"
                            />
                        </div>
                        <div className="cta-band-content">
                            <h2 className="section-title">
                                {t.cta.title[0]}
                                <em>{t.cta.title[1]}</em>
                                {t.cta.title[2]}
                            </h2>
                            <p>{t.cta.body}</p>
                            <div className="cta-actions">
                                <Link
                                    href="/book"
                                    prefetch
                                    className="btn btn-solid"
                                >
                                    {t.cta.checkAvailability}
                                </Link>
                                <button
                                    className="btn btn-hero-ghost"
                                    onClick={() => goTo('apartments')}
                                >
                                    {t.cta.viewApartments}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="site-footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <a href="/" className="logo">
                                <div className="logo-mark">
                                    <img src="/favicon.svg" alt="" />
                                </div>
                                <span className="logo-word">Vadása Villa</span>
                            </a>
                            <p className="footer-tagline">{t.footer.tagline}</p>
                        </div>
                        <div className="footer-col">
                            <h4>{t.footer.stay}</h4>
                            <ul>
                                {APT_SPECS.map((spec, idx) => (
                                    <li key={spec.id}>
                                        <Link href={`/book?apt=${spec.id}`}>
                                            {getAptName(
                                                idx,
                                                t.aptData[idx].name,
                                            )}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link href="/book">
                                        {t.footer.stayLinks[3]}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>{t.footer.villa}</h4>
                            <ul>
                                {(
                                    [
                                        'story',
                                        'amenities',
                                        'gallery',
                                        'location',
                                    ] as const
                                ).map((id, i) => (
                                    <li key={id}>
                                        <button onClick={() => goTo(id)}>
                                            {t.footer.villaLinks[i]}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>{t.footer.contact}</h4>
                            <ul>
                                <li>
                                    <a href="mailto:vadasa-villa@gyorki.hu">
                                        vadasa-villa@gyorki.hu
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+36305191998">
                                        +36 30 519 1998
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={MAP_DIRECTIONS}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {t.location.mapPlace},{' '}
                                        {t.location.mapLocation}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <span>{t.footer.copyright}</span>
                        <div className="footer-bottom-links">
                            {FOOTER_LEGAL_DOCS.map((key) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setLegalDoc(key)}
                                >
                                    {LEGAL_TAB_LABELS[lang][key]}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>

            {/* ── Legal centre ── */}
            {legalDoc && (
                <LegalModal
                    lang={lang}
                    initialDoc={legalDoc}
                    docs={FOOTER_LEGAL_DOCS}
                    tabLabels={LEGAL_TAB_LABELS[lang]}
                    closeLabel={LEGAL_CLOSE_LABEL[lang]}
                    onClose={() => setLegalDoc(null)}
                />
            )}

            {/* ── Cookie notice ── */}
            {!cookieAck && (
                <div className="cookie-note" role="dialog" aria-live="polite">
                    <p>
                        {COOKIE_NOTE[lang].text}{' '}
                        <button
                            type="button"
                            className="cookie-note-link"
                            onClick={() => setLegalDoc('cookiePolicy')}
                        >
                            {COOKIE_NOTE[lang].more}
                        </button>
                    </p>
                    <button
                        type="button"
                        className="cookie-note-accept"
                        onClick={acceptCookies}
                    >
                        {COOKIE_NOTE[lang].accept}
                    </button>
                </div>
            )}

            {/* ── Lightbox ── */}
            {lightbox && (
                <div className="lightbox" onClick={() => setLightbox(null)}>
                    <img
                        src={lightbox.images[lightbox.idx]}
                        alt=""
                        onClick={(e) => e.stopPropagation()}
                    />
                    <button
                        className="lightbox-btn lightbox-close"
                        aria-label="Close"
                        onClick={() => setLightbox(null)}
                    >
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                    {lightbox.images.length > 1 && (
                        <>
                            <button
                                className="lightbox-btn lightbox-prev"
                                aria-label="Previous"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightbox(
                                        (m) =>
                                            m && {
                                                ...m,
                                                idx:
                                                    (m.idx -
                                                        1 +
                                                        m.images.length) %
                                                    m.images.length,
                                            },
                                    );
                                }}
                            >
                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                            </button>
                            <button
                                className="lightbox-btn lightbox-next"
                                aria-label="Next"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightbox(
                                        (m) =>
                                            m && {
                                                ...m,
                                                idx:
                                                    (m.idx + 1) %
                                                    m.images.length,
                                            },
                                    );
                                }}
                            >
                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </button>
                            <span className="lightbox-counter">
                                {lightbox.idx + 1} / {lightbox.images.length}
                            </span>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

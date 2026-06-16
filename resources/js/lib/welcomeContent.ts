export type Lang = 'en' | 'hu' | 'de';

export const LANG_META: Record<
    Lang,
    { label: string; code: string; flagSrc: string }
> = {
    en: { label: 'English', code: 'EN', flagSrc: '/assets/flags/gb.svg' },
    hu: { label: 'Magyar', code: 'HU', flagSrc: '/assets/flags/hu.svg' },
    de: { label: 'Deutsch', code: 'DE', flagSrc: '/assets/flags/de.svg' },
};

export const APT_COLORS = [
    {
        color: '#5DAAD6',
        tint: 'rgba(93,170,214,.22)',
        featBg: 'rgba(93,170,214,.07)',
        featBorder: 'rgba(93,170,214,.18)',
    },
    {
        color: '#A3B65A',
        tint: 'rgba(163,182,90,.20)',
        featBg: 'rgba(163,182,90,.07)',
        featBorder: 'rgba(163,182,90,.20)',
    },
    {
        color: '#D2A85D',
        tint: 'rgba(210,168,93,.18)',
        featBg: 'rgba(210,168,93,.08)',
        featBorder: 'rgba(210,168,93,.22)',
    },
];

export const APT_IMAGES = [
    [
        '/assets/ap1/main_image_ap1.webp',
        '/assets/ap1/IMG_6996_imp.webp',
        '/assets/ap1/IMG_6998_imp.webp',
        '/assets/ap1/IMG_7005_imp.webp',
        '/assets/ap1/IMG_7007_imp.webp',
        '/assets/ap1/img_7023_imp.webp',
        '/assets/ap1/IMG_7027_imp.webp',
        '/assets/ap1/IMG_7029_imp.webp',
        '/assets/ap1/IMG_7039_imp.webp',
        '/assets/ap1/IMG_7191.jpeg',
    ],
    [
        '/assets/ap2/main_image_ap2.webp',
        '/assets/ap2/IMG_6955_imp.webp',
        '/assets/ap2/IMG_6959_imp.webp',
        '/assets/ap2/IMG_6961_imp.webp',
        '/assets/ap2/IMG_6965_imp.webp',
        '/assets/ap2/IMG_6968_imp.webp',
        '/assets/ap2/IMG_6969_imp.webp',
        '/assets/ap2/IMG_6975_imp.webp',
        '/assets/ap2/IMG_6980_imp.webp',
        '/assets/ap2/IMG_7188.jpeg',
    ],
    [
        '/assets/ap3/main_image_ap3.webp',
        '/assets/ap3/IMG_7063_imp.webp',
        '/assets/ap3/IMG_7064_imp.webp',
        '/assets/ap3/IMG_7069_imp.webp',
        '/assets/ap3/IMG_7071_imp.webp',
        '/assets/ap3/IMG_7073_imp.webp',
        '/assets/ap3/IMG_7075_imp.webp',
        '/assets/ap3/IMG_7099_imp.webp',
        '/assets/IMG_7275_imp.webp',
    ],
];
export type SharedApartment = {
    id: number;
    name: string;
    name_en: string;
    name_de: string;
    price_per_night: number;
};

export const T = {
    en: {
        pageTitle: 'Vadása Villa — Private Forest Retreat',
        sideLabels: ['Explore', 'Apartment 1', 'Apartment 2', 'Apartment 3'],
        months: [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
        ],
        wds: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
        locale: 'en-GB',
        nav: {
            theVilla: 'The Villa',
            apartments: 'Apartments',
            amenities: 'Amenities',
            gallery: 'Gallery',
            location: 'Location',
            bookNow: 'Book now',
        },
        hero: {
            eyebrow: 'Private forest villa',
            h1: {
                l1: 'Discover your',
                em: 'private',
                l2: ' forest',
                l3: 'retreat',
            },
            sub: '3 private apartments. Endless nature.\nOne unforgettable escape.',
            chips: [
                'Private Pool',
                'Outdoor Pavilion',
                'Forest Setting',
                '3 Apartments',
                'BBQ & Garden',
            ],
            ratingLabel: 'Exceptional',
        },
        booking: {
            checkin: 'Check-in',
            checkout: 'Check-out',
            guests: 'Guests',
            addDate: 'Add date',
            addGuests: 'Add guests',
            checkAvailability: 'Check availability',
            adults: 'Adults',
            adultsAge: 'Age 13+',
            children: 'Children',
            childrenAge: 'Ages 2–12',
            infants: 'Infants',
            infantsAge: 'Under 2',
        },
        guestLabel: (a: number, c: number, i: number) => {
            const p: string[] = [];

            if (a > 0) {
                p.push(`${a} adult${a > 1 ? 's' : ''}`);
            }

            if (c > 0) {
                p.push(`${c} child${c > 1 ? 'ren' : ''}`);
            }

            if (i > 0) {
                p.push(`${i} infant${i > 1 ? 's' : ''}`);
            }

            return p.join(', ');
        },
        nightsLabel: (n: number) => `${n} night${n !== 1 ? 's' : ''}`,
        dpSel: [
            'Choose check-in date',
            'Now choose check-out date',
            'Dates selected',
        ],
        dp: {
            title: 'Select your',
            titleItalic: 'dates',
            clear: 'Clear',
            confirm: 'Confirm dates',
        },
        aptShared: {
            available: 'Available',
            guests: 'Guests',
            bedroom: 'Bedroom',
            bedrooms: 'Bedrooms',
            size: 'Size',
            from: 'From',
            perNight: '/ night',
            viewDetails: 'View details',
            bookNow: 'Book now',
        },
        aptData: [
            {
                name: 'The Main Suit',
                tagline: 'Ground-floor serenity with private garden access',
                desc: 'Wake up to birdsong and morning light filtering through the forest. Step directly onto your private stone terrace — a quiet refuge made for slow, unhurried mornings.',
                feats: [
                    'Private terrace',
                    'Garden access',
                    'King bed',
                    'Kitchen',
                ],
                label: 'Main Suit',
            },
            {
                name: 'The Forest Loft',
                tagline: 'Elevated living amid the forest canopy',
                desc: 'Ever-changing canvas of trees and sky. An open-plan loft designed to breathe with the forest around it.',
                feats: [
                    'Forest views',
                    'Open-plan living',
                    'Two bedrooms',
                    'Full kitchen',
                ],
                label: 'Forest Loft',
            },
            {
                name: 'The Elevated Residence',
                tagline:
                    "Exclusive pool bids eye view and the villa's finest space",
                desc: 'The most generous space in the villa, with exclusive poolside access and a wraparound terrace. Ideal for families and groups seeking the full Vadása experience.',
                feats: ['Amazing view', 'Two bedrooms', 'Dining area'],
                label: 'Elevated Residence',
            },
        ],
        story: {
            eyebrow: 'About the villa',
            title: ['A private villa made for ', 'slow days', ' in nature'],
            body: [
                'Vadása sits at the quiet edge of the forest, far enough from the world to feel still, close enough that you never have to choose between seclusion and convenience.',
                'Three self-contained apartments share a single estate — an outdoor pool, a covered pavilion for long dinners, a garden lined with wildflowers, and a forest that begins just past the gate.',
            ],
            statLabels: [
                'Private apartments',
                'Guests total',
                'Private grounds',
            ],
            badge: ['The villa', 'Vadása · Hungary'],
        },
        aptsSection: {
            eyebrow: '3 private apartments',
            title: ['Your private space', 'within', ' the villa'],
            lede: 'Each apartment is fully self-contained, with its own entrance, kitchen, and character. All guests share the pool, pavilion, and garden.',
            checkAll: 'Check availability for all',
            guests: 'guests',
            bedroom: 'bedroom',
            bedrooms: 'bedrooms',
            from: 'From',
            perNight: '/ night',
            bookNow: 'Book now',
            cardAvailable: 'Available',
        },
        amenities: {
            eyebrow: 'Everything included',
            title: 'Villa amenities',
            lede: 'All amenities are included with every stay. The pool, pavilion, BBQ, garden, and forest paths are shared between guests of all three apartments.',
            items: [
                ['Private pool', 'Outdoor pool, guests only'],
                ['Outdoor pavilion', 'Covered dining & lounge'],
                ['BBQ & fire pit', 'For evening cookouts'],
                ['Private garden', 'Landscaped grounds'],
                ['Fast Wi-Fi', 'Throughout the property'],
                ['Full kitchen', 'Equipped for home cooking'],
                ['Free parking', 'Private, on-site'],
                ['Private entrances', 'Each apartment its own'],
                ['Family friendly', 'Safe grounds for children'],
                ['Forest trails', 'Walks from the gate'],
                ['Sun terrace', 'Pool & garden views'],
                ['Concierge', 'By message, anytime'],
                ['Indoor jacuzzi', 'Private bathroom jacuzzi tub'],
                ['Private sauna', 'Wood-lined sauna for two'],
            ] as [string, string][],
        },
        gallery: {
            eyebrow: 'Imagery',
            title: ['A look ', 'around', ' the villa'],
            lede: 'Photography placeholders — these will hold real property images of the pool, pavilion, apartment interiors, and forest paths.',
            labels: [
                'The pool, mid-morning',
                'Forest at dawn',
                'Pavilion dinner',
                'Main Suite living room',
                'Forest Loft bathroom',
                'Jacuzzi bathroom',
                'Shower & sauna nook',
            ],
        },
        location: {
            eyebrow: 'The setting',
            title: ['Forest-edge in ', 'western', ' Hungary'],
            lede: 'Quiet enough to disappear, close enough to come back. The villa sits at the edge of a protected forest, within easy reach of vineyards, thermal baths, and lake country.',
            points: [
                [
                    'Vadása, Vas county',
                    'A village of fewer than 200 people, on the edge of the Őrség national park.',
                ],
                [
                    '2 h 40 min from Budapest',
                    'Direct by car. Train and shuttle options available on request.',
                ],
                [
                    'Nature, water & wine',
                    'Lake Balaton (1h), Sárvár thermal baths (35 min), Villány wine region (1h 45min).',
                ],
            ] as [string, string][],
            mapLabel: '★ Vadása Villa',
            mapPlace: 'Forest edge',
            mapLocation: 'Vas, Hungary',
            mapCoords: '46° 52′ 39″ N · 16° 32′ 54″ E',
            directions: 'Get directions',
        },
        cta: {
            title: ['Your ', 'retreat', ' is waiting'],
            body: 'Choose your dates, pick the apartment that fits you, and book without an account. Confirmation arrives by email within minutes.',
            checkAvailability: 'Check availability',
            viewApartments: 'View apartments',
        },
        footer: {
            tagline: 'A private forest retreat, made for slow days in nature.',
            stay: 'Stay',
            stayLinks: [
                'Garden Suite',
                'Forest Loft',
                'Pool Residence',
                'Check availability',
            ],
            villa: 'Villa',
            villaLinks: ['The story', 'Amenities', 'Gallery', 'Location'],
            contact: 'Contact',
            copyright: '© 2026 Vadása Villa. All rights reserved.',
            footLinks: ['Privacy', 'Terms', 'House rules'],
        },
    },
    hu: {
        pageTitle: 'Vadása Villa — Privát Erdei Menedék',
        sideLabels: ['Fedezd fel', '1. Apartman', '2. Apartman', '3. Apartman'],
        months: [
            'Január',
            'Február',
            'Március',
            'Április',
            'Május',
            'Június',
            'Július',
            'Augusztus',
            'Szeptember',
            'Október',
            'November',
            'December',
        ],
        wds: ['H', 'K', 'Sz', 'Cs', 'P', 'Szo', 'V'],
        locale: 'hu-HU',
        nav: {
            theVilla: 'A Villa',
            apartments: 'Apartmanok',
            amenities: 'Felszereltség',
            gallery: 'Galéria',
            location: 'Elhelyezkedés',
            bookNow: 'Foglalj most',
        },
        hero: {
            eyebrow: 'Privát erdei villa',
            h1: {
                l1: 'Fedezd fel',
                em: 'privát',
                l2: ' erdei',
                l3: 'menedékedet',
            },
            sub: '3 privát apartman. Végtelen természet.\nEgy felejthetetlen menedék.',
            chips: [
                'Privát medence',
                'Kültéri pavilon',
                'Erdei környezet',
                '3 Apartman',
                'BBQ & Kert',
            ],
            ratingLabel: 'Kivételes',
        },
        booking: {
            checkin: 'Érkezés',
            checkout: 'Távozás',
            guests: 'Vendégek',
            addDate: 'Dátum hozzáadása',
            addGuests: 'Vendégek hozzáadása',
            checkAvailability: 'Elérhetőség ellenőrzése',
            adults: 'Felnőttek',
            adultsAge: '13+ éves',
            children: 'Gyerekek',
            childrenAge: '2–12 éves',
            infants: 'Csecsemők',
            infantsAge: '2 év alatt',
        },
        guestLabel: (a: number, c: number, i: number) => {
            const p: string[] = [];

            if (a > 0) {
                p.push(`${a} felnőtt`);
            }

            if (c > 0) {
                p.push(`${c} gyerek`);
            }

            if (i > 0) {
                p.push(`${i} csecsemő`);
            }

            return p.join(', ');
        },
        nightsLabel: (n: number) => `${n} éjszaka`,
        dpSel: [
            'Válassz érkezési dátumot',
            'Válassz távozási dátumot',
            'Dátumok kiválasztva',
        ],
        dp: {
            title: 'Válaszd ki a',
            titleItalic: 'dátumokat',
            clear: 'Törlés',
            confirm: 'Dátumok megerősítése',
        },
        aptShared: {
            available: 'Elérhető',
            guests: 'Vendég',
            bedroom: 'Hálószoba',
            bedrooms: 'Hálószobák',
            size: 'Méret',
            from: 'Tól',
            perNight: '/ éj',
            viewDetails: 'Részletek',
            bookNow: 'Foglalj most',
        },
        aptData: [
            {
                name: 'A Fő Apartman',
                tagline: 'Földszinti nyugalom privát kertbejárattal',
                desc: 'Ébredj madárcsicsergésre és az erdőn átszűrődő reggeli fényre. Lépj ki közvetlenül a privát kőteraszra — csendes menedék a lassú, sietség nélküli reggelekhez.',
                feats: [
                    'Privát terasz',
                    'Kertbejárat',
                    'King méretű ágy',
                    'Konyha',
                ],
                label: 'Fő Apartman',
            },
            {
                name: 'Az Erdei Loft',
                tagline: 'Emelt szintű életérzés az erdő lombkoronájában',
                desc: 'Állandóan változó fák és égbolt. Egy nyílt alaprajzú loft, amely az erdővel együtt lélegzik.',
                feats: [
                    'Erdei kilátás',
                    'Nyílt alaprajz',
                    'Két hálószoba',
                    'Teljes konyha',
                ],
                label: 'Erdei Loft',
            },
            {
                name: 'Az Emelt Rezidencia',
                tagline: 'Kizárólagos medence-kilátás és a villa legjobb tere',
                desc: 'A villa legtágasabb tere, kizárólagos medenceparttal és körteraszával. Ideális a teljes Vadása élményt kereső családok és csoportok számára.',
                feats: [
                    'Csodálatos kilátás',
                    'Két hálószoba',
                    'Étkezési terület',
                ],
                label: 'Emelt Rezidencia',
            },
        ],
        story: {
            eyebrow: 'A villáról',
            title: ['Egy privát villa ', 'lassú napokhoz', ' a természetben'],
            body: [
                'A Vadása az erdő csendes szélén fekszik, elég messze a világtól, hogy nyugodtnak érezd, mégis elég közel, hogy ne kelljen a magány és a kényelem között választanod.',
                'Három önálló apartman osztozik egyetlen birtokon — egy szabadtéri medence, fedett pavilon a hosszú vacsorákhoz, vadvirágokkal szegélyezett kert, és egy erdő, amely a kapun túl kezdődik.',
            ],
            statLabels: [
                'Privát apartmanok',
                'Összes vendég',
                'Privát terület',
            ],
            badge: ['A villa', 'Vadása · Magyarország'],
        },
        aptsSection: {
            eyebrow: '3 privát apartman',
            title: ['A te privát tered', 'a villában', ''],
            lede: 'Minden apartman teljesen önálló, saját bejárattal, konyhával és jelleggel. Minden vendég megosztja a medencét, a pavilont és a kertet.',
            checkAll: 'Elérhetőség ellenőrzése mindhez',
            guests: 'vendég',
            bedroom: 'hálószoba',
            bedrooms: 'hálószobák',
            from: 'Tól',
            perNight: '/ éj',
            bookNow: 'Foglalj most',
            cardAvailable: 'Elérhető',
        },
        amenities: {
            eyebrow: 'Minden benne van',
            title: 'Villa felszereltség',
            lede: 'Minden felszereltség minden tartózkodással együtt jár. A medence, pavilon, BBQ, kert és erdei utak mindhárom apartman vendégei között közösek.',
            items: [
                ['Privát medence', 'Kültéri medence, csak vendégeknek'],
                ['Kültéri pavilon', 'Fedett étkezési és pihenő terület'],
                ['BBQ & tűzrakóhely', 'Esti grillezéshez'],
                ['Privát kert', 'Tájrendezett terület'],
                ['Gyors Wi-Fi', 'Az egész ingatlanon'],
                ['Teljes konyha', 'Otthoni főzéshez felszerelve'],
                ['Ingyenes parkoló', 'Privát, helyszíni'],
                ['Privát bejáratok', 'Minden apartmanhoz saját'],
                ['Családbarát', 'Biztonságos terület gyerekeknek'],
                ['Erdei ösvények', 'Séták a kaputól'],
                ['Napozóterasz', 'Medence és kertkilátás'],
                ['Üzenetek', 'Üzenetben, bármikor'],
                ['Beltéri jacuzzi', 'Privát fürdőszobai pezsgőfürdő'],
                ['Privát szauna', 'Faburkolatú szauna két főnek'],
            ] as [string, string][],
        },
        gallery: {
            eyebrow: 'Képek',
            title: ['Egy pillantás ', 'a villa körül', ''],
            lede: 'Fénykép-helyőrzők — ezek a medence, a pavilon, az apartman belsők és az erdei utak valódi ingatlanképeit tartalmazzák majd.',
            labels: [
                'A medence, délelőtt',
                'Első kert',
                'Pavilon vacsora',
                'Fő apartman nappali',
                'Erdei loft fürdőszoba',
                'Jacuzzis fürdőszoba',
                'Zuhanyzó és szauna zug',
            ],
        },
        location: {
            eyebrow: 'Az elhelyezkedés',
            title: ['Erdőszélen ', 'Nyugat-Magyarországon', ''],
            lede: 'Elég csendes ahhoz, hogy eltűnj, elég közel ahhoz, hogy visszatérj. A villa egy védett erdő szélén fekszik, könnyen elérhető közelségben szőlőbirtokok, termálfürdők és tóvidék.',
            points: [
                [
                    'Vadása, Vas megye',
                    '200 főnél kisebb falu, az Őrség nemzeti park szélén.',
                ],
                ['2 ó 40 perc Budapesttől', 'Közvetlen autóval.'],
                [
                    'Természet, víz & bor',
                    'Balaton (1 ó), Sárvár termálfürdő (35 perc), Villány borvidék (1 ó 45 perc).',
                ],
            ] as [string, string][],
            mapLabel: '★ Vadása Villa',
            mapPlace: 'Erdőszél',
            mapLocation: 'Vas, Magyarország',
            mapCoords: '46° 52′ 39″ É · 16° 32′ 54″ K',
            directions: 'Útvonaltervezés',
        },
        cta: {
            title: ['A te ', 'menedéked', ' vár'],
            body: 'Válassz dátumokat, válaszd ki a neked megfelelő apartmant, és foglalj fiók nélkül. A visszaigazolás perceken belül megérkezik e-mailben.',
            checkAvailability: 'Elérhetőség ellenőrzése',
            viewApartments: 'Apartmanok megtekintése',
        },
        footer: {
            tagline: 'Egy privát erdei menedék, lassú természeti napokhoz.',
            stay: 'Szállás',
            stayLinks: [
                'Kerti Apartman',
                'Erdei Loft',
                'Medencés Rezidencia',
                'Elérhetőség ellenőrzése',
            ],
            villa: 'Villa',
            villaLinks: [
                'A történet',
                'Felszereltség',
                'Galéria',
                'Elhelyezkedés',
            ],
            contact: 'Kapcsolat',
            copyright: '© 2026 Vadása Villa. Minden jog fenntartva.',
            footLinks: ['Adatvédelem', 'Feltételek', 'Házirendek'],
        },
    },
    de: {
        pageTitle: 'Vadása Villa — Privates Waldrefugium',
        sideLabels: ['Erkunden', 'Apartment 1', 'Apartment 2', 'Apartment 3'],
        months: [
            'Januar',
            'Februar',
            'März',
            'April',
            'Mai',
            'Juni',
            'Juli',
            'August',
            'September',
            'Oktober',
            'November',
            'Dezember',
        ],
        wds: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
        locale: 'de-DE',
        nav: {
            theVilla: 'Die Villa',
            apartments: 'Apartments',
            amenities: 'Ausstattung',
            gallery: 'Galerie',
            location: 'Lage',
            bookNow: 'Jetzt buchen',
        },
        hero: {
            eyebrow: 'Private Waldvilla',
            h1: {
                l1: 'Entdecke dein',
                em: 'privates',
                l2: ' Wald-',
                l3: 'refugium',
            },
            sub: '3 private Apartments. Endlose Natur.\nEin unvergesslicher Rückzugsort.',
            chips: [
                'Privater Pool',
                'Außenpavillon',
                'Waldlage',
                '3 Apartments',
                'BBQ & Garten',
            ],
            ratingLabel: 'Außergewöhnlich',
        },
        booking: {
            checkin: 'Anreise',
            checkout: 'Abreise',
            guests: 'Gäste',
            addDate: 'Datum hinzufügen',
            addGuests: 'Gäste hinzufügen',
            checkAvailability: 'Verfügbarkeit prüfen',
            adults: 'Erwachsene',
            adultsAge: 'Alter 13+',
            children: 'Kinder',
            childrenAge: 'Alter 2–12',
            infants: 'Säuglinge',
            infantsAge: 'Unter 2',
        },
        guestLabel: (a: number, c: number, i: number) => {
            const p: string[] = [];

            if (a > 0) {
                p.push(`${a} Erwachsene${a === 1 ? 'r' : ''}`);
            }

            if (c > 0) {
                p.push(`${c} Kind${c > 1 ? 'er' : ''}`);
            }

            if (i > 0) {
                p.push(`${i} Säugling${i > 1 ? 'e' : ''}`);
            }

            return p.join(', ');
        },
        nightsLabel: (n: number) => (n === 1 ? '1 Nacht' : `${n} Nächte`),
        dpSel: [
            'Anreisedatum wählen',
            'Abreisedatum wählen',
            'Daten ausgewählt',
        ],
        dp: {
            title: 'Wähle deine',
            titleItalic: 'Daten',
            clear: 'Löschen',
            confirm: 'Daten bestätigen',
        },
        aptShared: {
            available: 'Verfügbar',
            guests: 'Gäste',
            bedroom: 'Schlafzimmer',
            bedrooms: 'Schlafzimmer',
            size: 'Größe',
            from: 'Ab',
            perNight: '/ Nacht',
            viewDetails: 'Details',
            bookNow: 'Jetzt buchen',
        },
        aptData: [
            {
                name: 'Die Hauptsuite',
                tagline: 'Erdgeschossidylle mit privatem Gartenzugang',
                desc: 'Erwache zu Vogelgesang und Morgenlicht, das durch den Wald filtert. Treten Sie direkt auf Ihre private Steinterrasse — ein stiller Rückzugsort für langsame, unbeschwerte Morgen.',
                feats: [
                    'Private Terrasse',
                    'Gartenzugang',
                    'Kingsize-Bett',
                    'Küche',
                ],
                label: 'Hauptsuite',
            },
            {
                name: 'Das Waldloft',
                tagline: 'Erhöhtes Wohnen im Waldkronendach',
                desc: 'Sich stetig wandelnde Leinwand aus Bäumen und Himmel. Ein offenes Loft, das mit dem umgebenden Wald atmet.',
                feats: [
                    'Waldblick',
                    'Offenes Wohnen',
                    'Zwei Schlafzimmer',
                    'Vollküche',
                ],
                label: 'Waldloft',
            },
            {
                name: 'Die Elevated Residence',
                tagline:
                    'Exklusiver Poolblick und der feinste Bereich der Villa',
                desc: 'Der großzügigste Bereich der Villa mit exklusivem Poolzugang und Rundumsicht-Terrasse. Ideal für Familien und Gruppen, die das vollständige Vadása-Erlebnis suchen.',
                feats: [
                    'Atemberaubender Ausblick',
                    'Zwei Schlafzimmer',
                    'Essbereich',
                ],
                label: 'Elevated Residence',
            },
        ],
        story: {
            eyebrow: 'Über die Villa',
            title: ['Eine private Villa für ', 'ruhige Tage', ' in der Natur'],
            body: [
                'Vadása liegt am stillen Waldrand, weit genug von der Welt entfernt um sich ruhig anzufühlen, nah genug, dass man nie zwischen Abgeschiedenheit und Komfort wählen muss.',
                'Drei in sich geschlossene Apartments teilen sich ein einziges Anwesen — ein Außenpool, ein überdachter Pavillon für lange Abendessen, ein mit Wildblumen gesäumter Garten und ein Wald, der gleich hinter dem Tor beginnt.',
            ],
            statLabels: [
                'Private Apartments',
                'Gäste gesamt',
                'Privates Gelände',
            ],
            badge: ['Die Villa', 'Vadása · Ungarn'],
        },
        aptsSection: {
            eyebrow: '3 private Apartments',
            title: ['Dein privater Raum', 'in der Villa', ''],
            lede: 'Jedes Apartment ist vollständig eigenständig mit eigenem Eingang, Küche und Charakter. Alle Gäste teilen Pool, Pavillon und Garten.',
            checkAll: 'Verfügbarkeit für alle prüfen',
            guests: 'Gäste',
            bedroom: 'Schlafzimmer',
            bedrooms: 'Schlafzimmer',
            from: 'Ab',
            perNight: '/ Nacht',
            bookNow: 'Jetzt buchen',
            cardAvailable: 'Verfügbar',
        },
        amenities: {
            eyebrow: 'Alles inklusive',
            title: 'Villa-Ausstattung',
            lede: 'Alle Annehmlichkeiten sind in jedem Aufenthalt enthalten. Pool, Pavillon, BBQ, Garten und Waldpfade werden von den Gästen aller drei Apartments geteilt.',
            items: [
                ['Privater Pool', 'Außenpool, nur für Gäste'],
                ['Außenpavillon', 'Überdachtes Essen & Lounge'],
                ['BBQ & Feuerstelle', 'Für Abendgrillabende'],
                ['Privater Garten', 'Gestaltetes Gelände'],
                ['Schnelles WLAN', 'Im gesamten Anwesen'],
                ['Vollküche', 'Für das Kochen wie zuhause'],
                ['Kostenloser Parkplatz', 'Privat, vor Ort'],
                ['Private Eingänge', 'Jedes Apartment sein eigener'],
                ['Familienfreundlich', 'Sicheres Gelände für Kinder'],
                ['Waldpfade', 'Spaziergänge ab dem Tor'],
                ['Sonnenterrasse', 'Pool- & Gartenblick'],
                ['Concierge', 'Per Nachricht, jederzeit'],
                ['Innen-Jacuzzi', 'Private Whirlpool-Badewanne'],
                ['Private Sauna', 'Holzverkleidete Sauna für zwei'],
            ] as [string, string][],
        },
        gallery: {
            eyebrow: 'Bilder',
            title: ['Ein Blick ', 'rund um', ' die Villa'],
            lede: 'Foto-Platzhalter — diese werden echte Immobilienbilder des Pools, Pavillons, der Apartment-Interieurs und Waldpfade zeigen.',
            labels: [
                'Der Pool, am Vormittag',
                'Wald bei Morgengrauen',
                'Pavillon-Abendessen',
                'Hauptsuite Wohnzimmer',
                'Waldloft Badezimmer',
                'Jacuzzi-Badezimmer',
                'Dusch- und Saunaecke',
            ],
        },
        location: {
            eyebrow: 'Die Lage',
            title: ['Am Waldrand in ', 'Westungarn', ''],
            lede: 'Ruhig genug zum Verschwinden, nah genug zur Rückkehr. Die Villa liegt am Rand eines geschützten Waldes, in bequemer Reichweite von Weinbergen, Thermalbädern und Seenlandschaften.',
            points: [
                [
                    'Vadása, Komitat Vas',
                    'Ein Dorf mit weniger als 200 Einwohnern, am Rand des Nationalparks Őrség.',
                ],
                [
                    '2 Std. 40 Min. von Budapest',
                    'Direkt mit dem Auto. Zug- und Shuttleoptionen auf Anfrage.',
                ],
                [
                    'Natur, Wasser & Wein',
                    'Plattensee (1 Std.), Sárvár Thermalbad (35 Min.), Weinregion Villány (1 Std. 45 Min.).',
                ],
            ] as [string, string][],
            mapLabel: '★ Vadása Villa',
            mapPlace: 'Waldrand',
            mapLocation: 'Vas, Ungarn',
            mapCoords: '46° 52′ 39″ N · 16° 32′ 54″ O',
            directions: 'Route berechnen',
        },
        cta: {
            title: ['Dein ', 'Rückzugsort', ' wartet'],
            body: 'Wähle deine Daten, such dir das passende Apartment aus und buche ohne Konto. Die Bestätigung kommt per E-Mail innerhalb von Minuten.',
            checkAvailability: 'Verfügbarkeit prüfen',
            viewApartments: 'Apartments ansehen',
        },
        footer: {
            tagline:
                'Ein privater Waldrückzugsort für ruhige Tage in der Natur.',
            stay: 'Unterkunft',
            stayLinks: [
                'Gartensuite',
                'Waldloft',
                'Pool-Residenz',
                'Verfügbarkeit prüfen',
            ],
            villa: 'Villa',
            villaLinks: ['Die Geschichte', 'Ausstattung', 'Galerie', 'Lage'],
            contact: 'Kontakt',
            copyright: '© 2026 Vadása Villa. Alle Rechte vorbehalten.',
            footLinks: ['Datenschutz', 'Nutzungsbedingungen', 'Hausordnung'],
        },
    },
} as const;

/** Per-apartment physical specs (id matches DB apartments.id / assets folder ap{n}) */
export const APT_SPECS = [
    { id: 1, guests: 4, bedrooms: 2, size: 72 },
    { id: 2, guests: 4, bedrooms: 2, size: 48 },
    { id: 3, guests: 6, bedrooms: 2, size: 79 },
] as const;

export const VILLA_IMAGES = {
    hero: '/assets/hero_done.webp',
    pool: '/assets/villa_pool.webp',
    poolView: '/assets/pool_view_main.webp',
    poolSide: '/assets/pool_side_main.webp',
    pavilion: '/assets/pavilon_main.webp',
    garden: '/assets/front_garden_main.webp',
    terrace: '/assets/front_terrace_main.webp',
    jacuzzi: '/assets/IMG_7051_imp.webp',
    sauna: '/assets/IMG_7058_imp.webp',
    jacuzziWide: '/assets/IMG_7054_imp.webp',
    showerSauna: '/assets/IMG_7057_imp.webp',
} as const;

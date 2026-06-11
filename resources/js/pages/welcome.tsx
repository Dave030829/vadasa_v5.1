import { Head, usePage } from '@inertiajs/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect, useRef, useState } from 'react';
import '../../css/pages/welcome.css';
import '../../css/app.css';
import lightThemeCss from '../../css/pages/welcome-light.css?raw';

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
const prog  = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);
const ease  = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
const lerp  = (a: number, b: number, t: number) => a + (b - a) * t;

type Lang = 'en' | 'hu' | 'de';

const LANG_META: Record<Lang, { label: string; code: string; flagSrc: string }> = {
    en: { label: 'English', code: 'EN', flagSrc: '/assets/flags/gb.svg' },
    hu: { label: 'Magyar', code: 'HU', flagSrc: '/assets/flags/hu.svg' },
    de: { label: 'Deutsch', code: 'DE', flagSrc: '/assets/flags/de.svg' },
};

const APT_COLORS = [
    { color: '#5DAAD6', tint: 'rgba(93,170,214,.22)', featBg: 'rgba(93,170,214,.07)', featBorder: 'rgba(93,170,214,.18)' },
    { color: '#A3B65A', tint: 'rgba(163,182,90,.20)',  featBg: 'rgba(163,182,90,.07)', featBorder: 'rgba(163,182,90,.20)' },
    { color: '#D2A85D', tint: 'rgba(210,168,93,.18)',  featBg: 'rgba(210,168,93,.08)', featBorder: 'rgba(210,168,93,.22)' },
];

const APT_IMAGES = [
    [
        '/assets/ap1/main_image_ap1.webp',
        '/assets/ap1/IMG_6986.webp',
        '/assets/ap1/IMG_6996.webp',
        '/assets/ap1/IMG_6998.webp',
        '/assets/ap1/IMG_7005.webp',
        '/assets/ap1/IMG_7007.webp',
        '/assets/ap1/IMG_7010.webp',
        '/assets/ap1/IMG_7023.webp',
        '/assets/ap1/IMG_7039.webp',
        '/assets/ap1/IMG_7191.webp',
    ],
    [
        '/assets/ap2/main_image_ap2.webp',
        '/assets/ap2/IMG_6955.webp',
        '/assets/ap2/IMG_6959.webp',
        '/assets/ap2/IMG_6961.webp',
        '/assets/ap2/IMG_6965.webp',
        '/assets/ap2/IMG_6968.webp',
        '/assets/ap2/IMG_6972.webp',
        '/assets/ap2/IMG_6975.webp',
        '/assets/ap2/IMG_7188.webp',
    ],
    [
        '/assets/ap3/main_image_ap3.webp',
        '/assets/ap3/IMG_7063.webp',
        '/assets/ap3/IMG_7064.webp',
        '/assets/ap3/IMG_7067.webp',
        '/assets/ap3/IMG_7071.webp',
        '/assets/ap3/IMG_7075.webp',
        '/assets/ap3/IMG_7080.webp',
        '/assets/ap3/IMG_7087.webp',
        '/assets/ap3/IMG_7099.webp',
    ],
];
type SharedApartment = { id: number; name: string; name_en: string; name_de: string; price_per_night: number };

const T = {
    en: {
        pageTitle: 'Vadása Villa — Private Forest Retreat',
        sideLabels: ['Explore', 'Apartment 1', 'Apartment 2', 'Apartment 3'],
        months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
        wds: ['Mo','Tu','We','Th','Fr','Sa','Su'],
        locale: 'en-GB',
        nav: { theVilla:'The Villa', apartments:'Apartments', amenities:'Amenities', gallery:'Gallery', location:'Location', bookNow:'Book now' },
        hero: {
            eyebrow: 'Private forest villa',
            h1: { l1:'Discover your', em:'private', l2:' forest', l3:'retreat' },
            sub: '3 private apartments. Endless nature.\nOne unforgettable escape.',
            chips: ['Private Pool','Outdoor Pavilion','Forest Setting','3 Apartments','BBQ & Garden'],
            ratingLabel: 'Exceptional',
        },
        booking: {
            checkin:'Check-in', checkout:'Check-out', guests:'Guests',
            addDate:'Add date', addGuests:'Add guests', checkAvailability:'Check availability',
            adults:'Adults', adultsAge:'Age 13+', children:'Children', childrenAge:'Ages 2–12', infants:'Infants', infantsAge:'Under 2',
        },
        guestLabel: (a:number,c:number,i:number) => {
            const p:string[]=[];
            if(a>0) p.push(`${a} adult${a>1?'s':''}`);
            if(c>0) p.push(`${c} child${c>1?'ren':''}`);
            if(i>0) p.push(`${i} infant${i>1?'s':''}`);
            return p.join(', ');
        },
        nightsLabel: (n:number) => `${n} night${n!==1?'s':''}`,
        dpSel: ['Choose check-in date','Now choose check-out date','Dates selected'],
        dp: { title:'Select your', titleItalic:'dates', clear:'Clear', confirm:'Confirm dates' },
        aptShared: { available:'Available', guests:'Guests', bedroom:'Bedroom', bedrooms:'Bedrooms', size:'Size', from:'From', perNight:'/ night', viewDetails:'View details', bookNow:'Book now' },
        aptData: [
            { name:'The Main Suit', tagline:'Ground-floor serenity with private garden access', desc:'Wake up to birdsong and morning light filtering through the forest. Step directly onto your private stone terrace — a quiet refuge made for slow, unhurried mornings.', feats:['Private terrace','Garden access','King bed','Kitchen'], label:'Main Suit' },
            { name:'The Forest Loft', tagline:'Elevated living amid the forest canopy', desc:'Ever-changing canvas of trees and sky. An open-plan loft designed to breathe with the forest around it.', feats:['Forest views','Open-plan living','Two bedrooms','Full kitchen'], label:'Forest Loft' },
            { name:'The Elevated Residence', tagline:"Exclusive pool bids eye view and the villa's finest space", desc:'The most generous space in the villa, with exclusive poolside access and a wraparound terrace. Ideal for families and groups seeking the full Vadása experience.', feats:['Amazing view','Two bedrooms','Dining area'], label:'Elevated Residence' },
        ],
        story: {
            eyebrow:'About the villa',
            title:['A private villa made for ','slow days',' in nature'],
            body:['Vadása sits at the quiet edge of the forest, far enough from the world to feel still, close enough that you never have to choose between seclusion and convenience.','Three self-contained apartments share a single estate — an outdoor pool, a covered pavilion for long dinners, a garden lined with wildflowers, and a forest that begins just past the gate.'],
            statLabels:['Private apartments','Guests total','Private grounds'],
            badge:['The villa','Vadása · Hungary'],
        },
        aptsSection: {
            eyebrow:'3 private apartments',
            title:['Your private space','within',' the villa'],
            lede:'Each apartment is fully self-contained, with its own entrance, kitchen, and character. All guests share the pool, pavilion, and garden.',
            checkAll:'Check availability for all',
            guests:'guests', bedroom:'bedroom', bedrooms:'bedrooms', from:'From', perNight:'/ night', bookNow:'Book now', cardAvailable:'Available',
        },
        amenities: {
            eyebrow:'Everything included', title:'Villa amenities',
            lede:'All amenities are included with every stay. The pool, pavilion, BBQ, garden, and forest paths are shared between guests of all three apartments.',
            items:[['Private pool','Outdoor pool, guests only'],['Outdoor pavilion','Covered dining & lounge'],['BBQ & fire pit','For evening cookouts'],['Private garden','Landscaped grounds'],['Fast Wi-Fi','Throughout the property'],['Full kitchen','Equipped for home cooking'],['Free parking','Private, on-site'],['Private entrances','Each apartment its own'],['Family friendly','Safe grounds for children'],['Forest trails','Walks from the gate'],['Sun terrace','Pool & garden views'],['Concierge','By message, anytime']] as [string,string][],
        },
        gallery: {
            eyebrow:'Imagery', title:['A look ','around',' the villa'],
            lede:'Photography placeholders — these will hold real property images of the pool, pavilion, apartment interiors, and forest paths.',
            labels:['The pool, mid-morning','Forest at dawn','Pavilion dinner','Garden Suite interior','Forest Loft view'],
        },
        location: {
            eyebrow:'The setting', title:['Forest-edge in ','western',' Hungary'],
            lede:'Quiet enough to disappear, close enough to come back. The villa sits at the edge of a protected forest, within easy reach of vineyards, thermal baths, and lake country.',
            points:[['Vadása, Vas county','A village of fewer than 200 people, on the edge of the Őrség national park.'],['2 h 40 min from Budapest','Direct by car. Train and shuttle options available on request.'],['Nature, water & wine','Lake Balaton (1h), Sárvár thermal baths (35 min), Villány wine region (1h 45min).']] as [string,string][],
            mapLabel:'★ Vadása Villa', mapPlace:'Forest edge', mapLocation:'Vas, Hungary', mapCoords:'46° 52′ 39″ N · 16° 32′ 54″ E', directions:'Get directions',
        },
        cta: {
            title:['Your ','retreat',' is waiting'],
            body:'Choose your dates, pick the apartment that fits you, and book without an account. Confirmation arrives by email within minutes.',
            checkAvailability:'Check availability', viewApartments:'View apartments',
        },
        footer: {
            tagline:'A private forest retreat, made for slow days in nature.',
            stay:'Stay', stayLinks:['Garden Suite','Forest Loft','Pool Residence','Check availability'],
            villa:'Villa', villaLinks:['The story','Amenities','Gallery','Location'],
            contact:'Contact', copyright:'© 2026 Vadása Villa. All rights reserved.',
            footLinks:['Privacy','Terms','House rules'],
        },
    },
    hu: {
        pageTitle: 'Vadása Villa — Privát Erdei Menedék',
        sideLabels: ['Fedezd fel','1. Apartman','2. Apartman','3. Apartman'],
        months: ['Január','Február','Március','Április','Május','Június','Július','Augusztus','Szeptember','Október','November','December'],
        wds: ['H','K','Sz','Cs','P','Szo','V'],
        locale: 'hu-HU',
        nav: { theVilla:'A Villa', apartments:'Apartmanok', amenities:'Felszereltség', gallery:'Galéria', location:'Elhelyezkedés', bookNow:'Foglalj most' },
        hero: {
            eyebrow: 'Privát erdei villa',
            h1: { l1:'Fedezd fel', em:'privát', l2:' erdei', l3:'menedékedet' },
            sub: '3 privát apartman. Végtelen természet.\nEgy felejthetetlen menedék.',
            chips: ['Privát medence','Kültéri pavilon','Erdei környezet','3 Apartman','BBQ & Kert'],
            ratingLabel: 'Kivételes',
        },
        booking: {
            checkin:'Érkezés', checkout:'Távozás', guests:'Vendégek',
            addDate:'Dátum hozzáadása', addGuests:'Vendégek hozzáadása', checkAvailability:'Elérhetőség ellenőrzése',
            adults:'Felnőttek', adultsAge:'13+ éves', children:'Gyerekek', childrenAge:'2–12 éves', infants:'Csecsemők', infantsAge:'2 év alatt',
        },
        guestLabel: (a:number,c:number,i:number) => {
            const p:string[]=[];
            if(a>0) p.push(`${a} felnőtt`);
            if(c>0) p.push(`${c} gyerek`);
            if(i>0) p.push(`${i} csecsemő`);
            return p.join(', ');
        },
        nightsLabel: (n:number) => `${n} éjszaka`,
        dpSel: ['Válassz érkezési dátumot','Válassz távozási dátumot','Dátumok kiválasztva'],
        dp: { title:'Válaszd ki a', titleItalic:'dátumokat', clear:'Törlés', confirm:'Dátumok megerősítése' },
        aptShared: { available:'Elérhető', guests:'Vendég', bedroom:'Hálószoba', bedrooms:'Hálószobák', size:'Méret', from:'Tól', perNight:'/ éj', viewDetails:'Részletek', bookNow:'Foglalj most' },
        aptData: [
            { name:'A Fő Apartman', tagline:'Földszinti nyugalom privát kertbejárattal', desc:'Ébredj madárcsicsergésre és az erdőn átszűrődő reggeli fényre. Lépj ki közvetlenül a privát kőteraszra — csendes menedék a lassú, sietség nélküli reggelekhez.', feats:['Privát terasz','Kertbejárat','King méretű ágy','Konyha'], label:'Fő Apartman' },
            { name:'Az Erdei Loft', tagline:'Emelt szintű életérzés az erdő lombkoronájában', desc:'Állandóan változó fák és égbolt. Egy nyílt alaprajzú loft, amely az erdővel együtt lélegzik.', feats:['Erdei kilátás','Nyílt alaprajz','Két hálószoba','Teljes konyha'], label:'Erdei Loft' },
            { name:'Az Emelt Rezidencia', tagline:'Kizárólagos medence-kilátás és a villa legjobb tere', desc:'A villa legtágasabb tere, kizárólagos medenceparttal és körteraszával. Ideális a teljes Vadása élményt kereső családok és csoportok számára.', feats:['Csodálatos kilátás','Két hálószoba','Étkezési terület'], label:'Emelt Rezidencia' },
        ],
        story: {
            eyebrow:'A villáról',
            title:['Egy privát villa ','lassú napokhoz',' a természetben'],
            body:['A Vadása az erdő csendes szélén fekszik, elég messze a világtól, hogy nyugodtnak érezd, mégis elég közel, hogy ne kelljen a magány és a kényelem között választanod.','Három önálló apartman osztozik egyetlen birtokon — egy szabadtéri medence, fedett pavilon a hosszú vacsorákhoz, vadvirágokkal szegélyezett kert, és egy erdő, amely a kapun túl kezdődik.'],
            statLabels:['Privát apartmanok','Összes vendég','Privát terület'],
            badge:['A villa','Vadása · Magyarország'],
        },
        aptsSection: {
            eyebrow:'3 privát apartman',
            title:['A te privát tered','a villában',''],
            lede:'Minden apartman teljesen önálló, saját bejárattal, konyhával és jelleggel. Minden vendég megosztja a medencét, a pavilont és a kertet.',
            checkAll:'Elérhetőség ellenőrzése mindhez',
            guests:'vendég', bedroom:'hálószoba', bedrooms:'hálószobák', from:'Tól', perNight:'/ éj', bookNow:'Foglalj most', cardAvailable:'Elérhető',
        },
        amenities: {
            eyebrow:'Minden benne van', title:'Villa felszereltség',
            lede:'Minden felszereltség minden tartózkodással együtt jár. A medence, pavilon, BBQ, kert és erdei utak mindhárom apartman vendégei között közösek.',
            items:[['Privát medence','Kültéri medence, csak vendégeknek'],['Kültéri pavilon','Fedett étkezési és pihenő terület'],['BBQ & tűzrakóhely','Esti grillezéshez'],['Privát kert','Tájrendezett terület'],['Gyors Wi-Fi','Az egész ingatlanon'],['Teljes konyha','Otthoni főzéshez felszerelve'],['Ingyenes parkoló','Privát, helyszíni'],['Privát bejáratok','Minden apartmanhoz saját'],['Családbarát','Biztonságos terület gyerekeknek'],['Erdei ösvények','Séták a kaputól'],['Napozóterasz','Medence és kertkilátás'],['Üzenetek','Üzenetben, bármikor']] as [string,string][],
        },
        gallery: {
            eyebrow:'Képek', title:['Egy pillantás ','a villa körül',''],
            lede:'Fénykép-helyőrzők — ezek a medence, a pavilon, az apartman belsők és az erdei utak valódi ingatlanképeit tartalmazzák majd.',
            labels:['A medence, délelőtt','Első kert','Pavilon vacsora','Első terasz','Emeleti kilátás'],
        },
        location: {
            eyebrow:'Az elhelyezkedés', title:['Erdőszélen ','Nyugat-Magyarországon',''],
            lede:'Elég csendes ahhoz, hogy eltűnj, elég közel ahhoz, hogy visszatérj. A villa egy védett erdő szélén fekszik, könnyen elérhető közelségben szőlőbirtokok, termálfürdők és tóvidék.',
            points:[['Vadása, Vas megye','200 főnél kisebb falu, az Őrség nemzeti park szélén.'],['2 ó 40 perc Budapesttől','Közvetlen autóval.'],['Természet, víz & bor','Balaton (1 ó), Sárvár termálfürdő (35 perc), Villány borvidék (1 ó 45 perc).']] as [string,string][],
            mapLabel:'★ Vadása Villa', mapPlace:'Erdőszél', mapLocation:'Vas, Magyarország', mapCoords:'46° 52′ 39″ É · 16° 32′ 54″ K', directions:'Útvonaltervezés',
        },
        cta: {
            title:['A te ','menedéked',' vár'],
            body:'Válassz dátumokat, válaszd ki a neked megfelelő apartmant, és foglalj fiók nélkül. A visszaigazolás perceken belül megérkezik e-mailben.',
            checkAvailability:'Elérhetőség ellenőrzése', viewApartments:'Apartmanok megtekintése',
        },
        footer: {
            tagline:'Egy privát erdei menedék, lassú természeti napokhoz.',
            stay:'Szállás', stayLinks:['Kerti Apartman','Erdei Loft','Medencés Rezidencia','Elérhetőség ellenőrzése'],
            villa:'Villa', villaLinks:['A történet','Felszereltség','Galéria','Elhelyezkedés'],
            contact:'Kapcsolat', copyright:'© 2026 Vadása Villa. Minden jog fenntartva.',
            footLinks:['Adatvédelem','Feltételek','Házirendek'],
        },
    },
    de: {
        pageTitle: 'Vadása Villa — Privates Waldrefugium',
        sideLabels: ['Erkunden','Apartment 1','Apartment 2','Apartment 3'],
        months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
        wds: ['Mo','Di','Mi','Do','Fr','Sa','So'],
        locale: 'de-DE',
        nav: { theVilla:'Die Villa', apartments:'Apartments', amenities:'Ausstattung', gallery:'Galerie', location:'Lage', bookNow:'Jetzt buchen' },
        hero: {
            eyebrow: 'Private Waldvilla',
            h1: { l1:'Entdecke dein', em:'privates', l2:' Wald-', l3:'refugium' },
            sub: '3 private Apartments. Endlose Natur.\nEin unvergesslicher Rückzugsort.',
            chips: ['Privater Pool','Außenpavillon','Waldlage','3 Apartments','BBQ & Garten'],
            ratingLabel: 'Außergewöhnlich',
        },
        booking: {
            checkin:'Anreise', checkout:'Abreise', guests:'Gäste',
            addDate:'Datum hinzufügen', addGuests:'Gäste hinzufügen', checkAvailability:'Verfügbarkeit prüfen',
            adults:'Erwachsene', adultsAge:'Alter 13+', children:'Kinder', childrenAge:'Alter 2–12', infants:'Säuglinge', infantsAge:'Unter 2',
        },
        guestLabel: (a:number,c:number,i:number) => {
            const p:string[]=[];
            if(a>0) p.push(`${a} Erwachsene${a===1?'r':''}`);
            if(c>0) p.push(`${c} Kind${c>1?'er':''}`);
            if(i>0) p.push(`${i} Säugling${i>1?'e':''}`);
            return p.join(', ');
        },
        nightsLabel: (n:number) => n===1?'1 Nacht':`${n} Nächte`,
        dpSel: ['Anreisedatum wählen','Abreisedatum wählen','Daten ausgewählt'],
        dp: { title:'Wähle deine', titleItalic:'Daten', clear:'Löschen', confirm:'Daten bestätigen' },
        aptShared: { available:'Verfügbar', guests:'Gäste', bedroom:'Schlafzimmer', bedrooms:'Schlafzimmer', size:'Größe', from:'Ab', perNight:'/ Nacht', viewDetails:'Details', bookNow:'Jetzt buchen' },
        aptData: [
            { name:'Die Hauptsuite', tagline:'Erdgeschossidylle mit privatem Gartenzugang', desc:'Erwache zu Vogelgesang und Morgenlicht, das durch den Wald filtert. Treten Sie direkt auf Ihre private Steinterrasse — ein stiller Rückzugsort für langsame, unbeschwerte Morgen.', feats:['Private Terrasse','Gartenzugang','Kingsize-Bett','Küche'], label:'Hauptsuite' },
            { name:'Das Waldloft', tagline:'Erhöhtes Wohnen im Waldkronendach', desc:'Sich stetig wandelnde Leinwand aus Bäumen und Himmel. Ein offenes Loft, das mit dem umgebenden Wald atmet.', feats:['Waldblick','Offenes Wohnen','Zwei Schlafzimmer','Vollküche'], label:'Waldloft' },
            { name:'Die Elevated Residence', tagline:'Exklusiver Poolblick und der feinste Bereich der Villa', desc:'Der großzügigste Bereich der Villa mit exklusivem Poolzugang und Rundumsicht-Terrasse. Ideal für Familien und Gruppen, die das vollständige Vadása-Erlebnis suchen.', feats:['Atemberaubender Ausblick','Zwei Schlafzimmer','Essbereich'], label:'Elevated Residence' },
        ],
        story: {
            eyebrow:'Über die Villa',
            title:['Eine private Villa für ','ruhige Tage',' in der Natur'],
            body:['Vadása liegt am stillen Waldrand, weit genug von der Welt entfernt um sich ruhig anzufühlen, nah genug, dass man nie zwischen Abgeschiedenheit und Komfort wählen muss.','Drei in sich geschlossene Apartments teilen sich ein einziges Anwesen — ein Außenpool, ein überdachter Pavillon für lange Abendessen, ein mit Wildblumen gesäumter Garten und ein Wald, der gleich hinter dem Tor beginnt.'],
            statLabels:['Private Apartments','Gäste gesamt','Privates Gelände'],
            badge:['Die Villa','Vadása · Ungarn'],
        },
        aptsSection: {
            eyebrow:'3 private Apartments',
            title:['Dein privater Raum','in der Villa',''],
            lede:'Jedes Apartment ist vollständig eigenständig mit eigenem Eingang, Küche und Charakter. Alle Gäste teilen Pool, Pavillon und Garten.',
            checkAll:'Verfügbarkeit für alle prüfen',
            guests:'Gäste', bedroom:'Schlafzimmer', bedrooms:'Schlafzimmer', from:'Ab', perNight:'/ Nacht', bookNow:'Jetzt buchen', cardAvailable:'Verfügbar',
        },
        amenities: {
            eyebrow:'Alles inklusive', title:'Villa-Ausstattung',
            lede:'Alle Annehmlichkeiten sind in jedem Aufenthalt enthalten. Pool, Pavillon, BBQ, Garten und Waldpfade werden von den Gästen aller drei Apartments geteilt.',
            items:[['Privater Pool','Außenpool, nur für Gäste'],['Außenpavillon','Überdachtes Essen & Lounge'],['BBQ & Feuerstelle','Für Abendgrillabende'],['Privater Garten','Gestaltetes Gelände'],['Schnelles WLAN','Im gesamten Anwesen'],['Vollküche','Für das Kochen wie zuhause'],['Kostenloser Parkplatz','Privat, vor Ort'],['Private Eingänge','Jedes Apartment sein eigener'],['Familienfreundlich','Sicheres Gelände für Kinder'],['Waldpfade','Spaziergänge ab dem Tor'],['Sonnenterrasse','Pool- & Gartenblick'],['Concierge','Per Nachricht, jederzeit']] as [string,string][],
        },
        gallery: {
            eyebrow:'Bilder', title:['Ein Blick ','rund um',' die Villa'],
            lede:'Foto-Platzhalter — diese werden echte Immobilienbilder des Pools, Pavillons, der Apartment-Interieurs und Waldpfade zeigen.',
            labels:['Der Pool, am Vormittag','Wald bei Morgengrauen','Pavillon-Abendessen','Gartensuiten-Interieur','Waldloft-Aussicht'],
        },
        location: {
            eyebrow:'Die Lage', title:['Am Waldrand in ','Westungarn',''],
            lede:'Ruhig genug zum Verschwinden, nah genug zur Rückkehr. Die Villa liegt am Rand eines geschützten Waldes, in bequemer Reichweite von Weinbergen, Thermalbädern und Seenlandschaften.',
            points:[['Vadása, Komitat Vas','Ein Dorf mit weniger als 200 Einwohnern, am Rand des Nationalparks Őrség.'],['2 Std. 40 Min. von Budapest','Direkt mit dem Auto. Zug- und Shuttleoptionen auf Anfrage.'],['Natur, Wasser & Wein','Plattensee (1 Std.), Sárvár Thermalbad (35 Min.), Weinregion Villány (1 Std. 45 Min.).']] as [string,string][],
            mapLabel:'★ Vadása Villa', mapPlace:'Waldrand', mapLocation:'Vas, Ungarn', mapCoords:'46° 52′ 39″ N · 16° 32′ 54″ O', directions:'Route berechnen',
        },
        cta: {
            title:['Dein ','Rückzugsort',' wartet'],
            body:'Wähle deine Daten, such dir das passende Apartment aus und buche ohne Konto. Die Bestätigung kommt per E-Mail innerhalb von Minuten.',
            checkAvailability:'Verfügbarkeit prüfen', viewApartments:'Apartments ansehen',
        },
        footer: {
            tagline:'Ein privater Waldrückzugsort für ruhige Tage in der Natur.',
            stay:'Unterkunft', stayLinks:['Gartensuite','Waldloft','Pool-Residenz','Verfügbarkeit prüfen'],
            villa:'Villa', villaLinks:['Die Geschichte','Ausstattung','Galerie','Lage'],
            contact:'Kontakt', copyright:'© 2026 Vadása Villa. Alle Rechte vorbehalten.',
            footLinks:['Datenschutz','Nutzungsbedingungen','Hausordnung'],
        },
    },
} as const;

interface DatePickerState {
    viewYear: number; viewMonth: number;
    startDate: Date | null; endDate: Date | null; hoverDate: Date | null;
}

function formatDisplay(d: Date, locale: string) {
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}
function formatISO(d: Date) {
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function sameDay(a: Date|null, b: Date|null) {
    return a && b && a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
}
function clearTime(d: Date) { const c=new Date(d); c.setHours(0,0,0,0); return c; }
function nightsBetween(a: Date, b: Date) { return Math.round(Math.abs(b.getTime()-a.getTime())/86400000); }

export default function Welcome() {
    const { props } = usePage<{ apartments: SharedApartment[] }>();
    const dbApts = props.apartments ?? [];
    const aptPrices = dbApts.length ? dbApts.map(a => a.price_per_night) : [199, 189, 249];
    const getAptName = (idx: number, fallback: string): string => {
        const db = dbApts[idx];
        if (!db) return fallback;
        if (lang === 'de') return db.name_de;
        if (lang === 'en') return db.name_en;
        return db.name;
    };
    const [carouselIdx, setCarouselIdx] = useState<number[]>([0, 0, 0]);
    const [modal, setModal] = useState<{ aptIdx: number; imgIdx: number } | null>(null);

    const [isLight, setIsLight] = useState(true);
    const lightStyleRef = useRef<HTMLStyleElement|null>(null);
    const [lang, setLang] = useState<Lang>('en');
    const [langOpen, setLangOpen] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);
    const tRef = useRef(T[lang]);

    const [guests, setGuests] = useState({ a:0, c:0, i:0 });
    const [pickerOpen, setPickerOpen] = useState(false);

    const [ciDisplay, setCiDisplay] = useState('');
    const [coDisplay, setCoDisplay] = useState('');
    const [ciValue, setCiValue] = useState('');
    const [coValue, setCoValue] = useState('');

    const [dpOpen, setDpOpen] = useState(false);
    const [dpState, setDpState] = useState<DatePickerState>({
        viewYear: new Date().getFullYear(), viewMonth: new Date().getMonth(),
        startDate: null, endDate: null, hoverDate: null,
    });

    const heroPanelRef  = useRef<HTMLDivElement>(null);
    const bookWrapRef   = useRef<HTMLDivElement>(null);
    const ovHeroRef     = useRef<HTMLDivElement>(null);
    const ovAptRef      = useRef<HTMLDivElement>(null);
    const apt1Ref       = useRef<HTMLDivElement>(null);
    const apt2Ref       = useRef<HTMLDivElement>(null);
    const apt3Ref       = useRef<HTMLDivElement>(null);
    const bgHeroRef     = useRef<HTMLImageElement>(null);
    const bgAp1Ref      = useRef<HTMLImageElement>(null);
    const bgAp2Ref      = useRef<HTMLImageElement>(null);
    const bgAp3Ref      = useRef<HTMLImageElement>(null);
    const sideTextRef   = useRef<HTMLSpanElement>(null);
    const aptSegsRef    = useRef<HTMLDivElement>(null);
    const seg0Ref       = useRef<HTMLDivElement>(null);
    const seg1Ref       = useRef<HTMLDivElement>(null);
    const seg2Ref       = useRef<HTMLDivElement>(null);
    const stageRef      = useRef<HTMLDivElement>(null);
    const mainNavRef    = useRef<HTMLElement>(null);

    const t = T[lang];

    useEffect(() => {
        tRef.current = T[lang];
        /* update booking bar "add date" placeholder when language changes */
        if (!ciValue) setCiDisplay('');
        if (!coValue) setCoDisplay('');
    }, [lang, ciValue, coValue]);

    useEffect(() => {
        const style = document.createElement('style');
        style.id = 'vadasa-light-theme';
        style.textContent = lightThemeCss;
        style.media = 'all';
        document.head.appendChild(style);
        lightStyleRef.current = style;
        return () => style.remove();
    }, []);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('vadasa-theme');
            const light = saved !== 'dark';
            setIsLight(light);
            if (lightStyleRef.current) lightStyleRef.current.media = light ? 'all' : 'not all';
            document.body.classList.toggle('theme-dark', !light);
            document.body.classList.toggle('theme-light', light);
        } catch {}
    }, []);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('vadasa-lang') as Lang|null;
            if (saved && (saved==='en'||saved==='hu'||saved==='de')) setLang(saved);
        } catch {}
    }, []);

    useEffect(() => {
        document.body.classList.toggle('theme-dark', !isLight);
        document.body.classList.toggle('theme-light', isLight);
        if (lightStyleRef.current) lightStyleRef.current.media = isLight ? 'all' : 'not all';
        try { localStorage.setItem('vadasa-theme', isLight ? 'light' : 'dark'); } catch {}
    }, [isLight]);

    useEffect(() => {
        try { localStorage.setItem('vadasa-lang', lang); } catch {}
    }, [lang]);

    useEffect(() => {
        const onScroll = () => { mainNavRef.current?.classList.toggle('scrolled', window.scrollY > 50); };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
        };
        document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, []);


    useEffect(() => {
        let curSide=0;
        let sideTimer: ReturnType<typeof setTimeout>|null = null;

        function setSideLabel(idx: number) {
            if (idx===curSide) return;
            curSide=idx;
            const el=sideTextRef.current;
            if (!el) return;
            el.style.opacity='0'; el.style.transform='translateY(-8px)';
            if (sideTimer) clearTimeout(sideTimer);
            sideTimer=setTimeout(() => {
                if (el) {
                    el.textContent=tRef.current.sideLabels[idx];
                    el.style.opacity='0.34'; el.style.transform='translateY(0)';
                }
            }, 240);
        }

        function animApt(el: HTMLDivElement|null, x: number, opacity: number) {
            if (!el) return;
            const op=clamp(opacity,0,1);
            el.style.transform=`translateY(-50%) translateX(${x}%)`;
            el.style.opacity=String(op);
            el.style.pointerEvents=op>0.2?'auto':'none';
        }

        const isTouchViewport = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        const lenis = new Lenis({
            lerp: 0.08,
            smoothWheel: true,
            touchMultiplier: isTouchViewport ? 1.1 : 2,
            syncTouch: isTouchViewport,
        });

        // Spring-smoothed display state — each runs every RAF frame toward its target
        // SP raised from 0.09 → 0.13: Lenis already provides one layer of easing,
        // so the spring only needs to add trailing for the UI elements, not the scroll itself.
        const SP = 0.13;
        let dHeroX=0, dHeroO=1;
        let dBookO=1, dBookY=0;
        let dOvHero=1, dOvApt=0;
        let d1x=-300, d1o=0;
        let d2x=-300, d2o=0;
        let d3x=-300, d3o=0;
        let dBgHeroO=1;

        function tick(time: number) {
            lenis.raf(time);
            const y=lenis.scroll, vh=window.innerHeight;

            // Compute targets from scroll position
            const heroP=ease(prog(y,vh*0.15,vh*0.72));
            const tHeroX=-heroP*116, tHeroO=1-heroP;
            const bookP=ease(prog(y,0,vh*0.38));
            const tBookO=1-bookP, tBookY=bookP*26;
            const ovP=ease(prog(y,vh*0.25,vh*0.80));
            const a1i=ease(prog(y,vh*0.60,vh*1.05)), a1o=ease(prog(y,vh*1.75,vh*2.20));
            const a2i=ease(prog(y,vh*1.95,vh*2.40)), a2o=ease(prog(y,vh*3.05,vh*3.50));
            const a3i=ease(prog(y,vh*3.25,vh*3.70));
            const t1x=lerp(-300,0,a1i)-lerp(0,300,a1o), t1o=a1i-a1o;
            const t2x=lerp(-300,0,a2i)-lerp(0,300,a2o), t2o=a2i-a2o;
            const t3x=lerp(-300,0,a3i), t3o=a3i;

            // Spring-interpolate toward targets
            dHeroX+=(tHeroX-dHeroX)*SP; dHeroO+=(tHeroO-dHeroO)*SP;
            dBookO+=(tBookO-dBookO)*SP; dBookY+=(tBookY-dBookY)*SP;
            dOvHero+=(1-ovP-dOvHero)*SP; dOvApt+=(ovP-dOvApt)*SP;
            d1x+=(t1x-d1x)*SP; d1o+=(t1o-d1o)*SP;
            d2x+=(t2x-d2x)*SP; d2o+=(t2o-d2o)*SP;
            d3x+=(t3x-d3x)*SP; d3o+=(t3o-d3o)*SP;

            // Apply smoothed values
            if (heroPanelRef.current) { heroPanelRef.current.style.transform=`translateX(${dHeroX}%)`; heroPanelRef.current.style.opacity=String(clamp(dHeroO,0,1)); }
            if (bookWrapRef.current) { bookWrapRef.current.style.opacity=String(clamp(dBookO,0,1)); bookWrapRef.current.style.transform=`translateX(-50%) translateY(${dBookY}px)`; bookWrapRef.current.style.pointerEvents=dBookO<0.04?'none':'auto'; }
            if (ovHeroRef.current) ovHeroRef.current.style.opacity=String(clamp(dOvHero,0,1));
            if (ovAptRef.current) ovAptRef.current.style.opacity=String(clamp(dOvApt,0,1));
            animApt(apt1Ref.current, d1x, d1o);
            animApt(apt2Ref.current, d2x, d2o);
            animApt(apt3Ref.current, d3x, d3o);

            // Background image cross-fade: each apt image zooms in as it fades in, fades out flat
            const animBg = (el: HTMLImageElement|null, op: number) => {
                if (!el) return;
                el.style.opacity=String(clamp(op,0,1));
            };
            animBg(bgAp1Ref.current, d1o);
            animBg(bgAp2Ref.current, d2o);
            animBg(bgAp3Ref.current, d3o);

            // Fade bg-hero out whenever any apt is in view — use raw targets (not spring)
            // so it stays hidden across the full transition gap without flashing through.
            const tBgHeroO = clamp(1 - Math.max(t1o, t2o, t3o) * 6, 0, 1);
            dBgHeroO += (tBgHeroO - dBgHeroO) * SP;
            if (bgHeroRef.current) bgHeroRef.current.style.opacity = String(clamp(dBgHeroO, 0, 1));

            // Segment indicators use raw scroll values (no need to smooth UI chrome)
            const anyApt=Math.max(a1i-a1o,a2i-a2o,a3i)>0.08;
            if (aptSegsRef.current) aptSegsRef.current.style.opacity=anyApt?'1':'0';
            seg0Ref.current?.classList.toggle('active',a1i-a1o>0.5);
            seg1Ref.current?.classList.toggle('active',a2i-a2o>0.5);
            seg2Ref.current?.classList.toggle('active',a3i>0.5);
            let nextSide=0;
            if(a3i>0.5) nextSide=3;
            else if(a2i-a2o>0.5) nextSide=2;
            else if(a1i-a1o>0.5) nextSide=1;
            setSideLabel(nextSide);

            requestAnimationFrame(tick);
        }
        const rafId=requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(rafId); lenis.destroy(); if(sideTimer) clearTimeout(sideTimer); };
    }, []);

    useEffect(() => {
        const observer=new IntersectionObserver((entries) => {
            entries.forEach((en) => { if(en.isIntersecting){ en.target.classList.add('in'); observer.unobserve(en.target); } });
        }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handler=() => setPickerOpen(false);
        document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, []);

    useEffect(() => {
        const handler=(e: KeyboardEvent) => { if(e.key==='Escape') setDpOpen(false); };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, []);

    useEffect(() => {
        if (!modal) return;
        const imgs = APT_IMAGES[modal.aptIdx];
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') { setModal(null); }
            if (e.key === 'ArrowLeft') { setModal(m => m ? { ...m, imgIdx: (m.imgIdx - 1 + imgs.length) % imgs.length } : null); }
            if (e.key === 'ArrowRight') { setModal(m => m ? { ...m, imgIdx: (m.imgIdx + 1) % imgs.length } : null); }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [modal]);

    const MAX_GUESTS=12;
    function adj(type:'a'|'c'|'i', d: number) {
        setGuests((prev) => {
            const next={...prev};
            if(type==='a') next.a=Math.max(0,Math.min(MAX_GUESTS-prev.c-prev.i,prev.a+d));
            if(type==='c') next.c=Math.max(0,Math.min(MAX_GUESTS-prev.a-prev.i,prev.c+d));
            if(type==='i') next.i=Math.max(0,Math.min(5,prev.i+d));
            return next;
        });
    }

    function guestLabel() {
        const total=guests.a+guests.c;
        if(total===0&&guests.i===0) return null;
        return t.guestLabel(guests.a,guests.c,guests.i)||null;
    }

    function dpShiftView(delta: number) {
        setDpState((prev) => {
            let m=prev.viewMonth+delta, y=prev.viewYear;
            if(m>11){m=0;y++;} if(m<0){m=11;y--;}
            return {...prev,viewMonth:m,viewYear:y};
        });
    }

    function dpPick(date: Date) {
        setDpState((prev) => {
            const{startDate,endDate}=prev;
            if(!startDate||(startDate&&endDate)) return {...prev,startDate:date,endDate:null};
            else if(sameDay(date,startDate)) return {...prev,startDate:null};
            else if(date<startDate) return {...prev,endDate:startDate,startDate:date};
            else return {...prev,endDate:date};
        });
    }

    function dpConfirm() {
        const{startDate,endDate}=dpState;
        if(startDate){ setCiDisplay(formatDisplay(startDate,t.locale)); setCiValue(formatISO(startDate)); }
        if(endDate){ setCoDisplay(formatDisplay(endDate,t.locale)); setCoValue(formatISO(endDate)); }
        setDpOpen(false);
    }

    function dpClear() {
        setDpState((prev) => ({...prev,startDate:null,endDate:null,hoverDate:null}));
        setCiDisplay(''); setCoDisplay(''); setCiValue(''); setCoValue('');
    }

    function dpNightsLabel() {
        const{startDate,endDate}=dpState;
        if(!startDate||!endDate) return '';
        return t.nightsLabel(nightsBetween(startDate,endDate));
    }

    function dpSelLabel() {
        const{startDate,endDate}=dpState;
        if(!startDate) return t.dpSel[0];
        if(!endDate) return t.dpSel[1];
        return t.dpSel[2];
    }

    function handleCheckAvail() {
        const params=new URLSearchParams();
        if(ciValue) params.set('checkin',ciValue);
        if(coValue) params.set('checkout',coValue);
        if(guests.a) params.set('adults',String(guests.a));
        if(guests.c) params.set('children',String(guests.c));
        const qs=params.toString();
        window.location.href='/book'+(qs?'?'+qs:'');
    }

    function renderDpMonth(y: number, m: number, offset: number) {
        const todayD=clearTime(new Date());
        const{startDate,endDate,hoverDate}=dpState;
        const firstDoW=new Date(y,m,1).getDay();
        const offset0=(firstDoW+6)%7;
        const daysInMonth=new Date(y,m+1,0).getDate();
        const days: React.ReactNode[]=[];
        for(let i=0;i<offset0;i++) days.push(<div key={`e-${i}`} className="dp-day dp-empty"/>);
        for(let d=1;d<=daysInMonth;d++) {
            const date=clearTime(new Date(y,m,d));
            const isPast=date<todayD, isToday=sameDay(date,todayD);
            const isStart=sameDay(date,startDate), isEnd=sameDay(date,endDate);
            const effEnd=endDate||(!startDate?null:hoverDate);
            const rangeA=startDate&&effEnd?(startDate<=effEnd?startDate:effEnd):null;
            const rangeB=startDate&&effEnd?(startDate<=effEnd?effEnd:startDate):null;
            const inRange=rangeA&&rangeB&&date>rangeA&&date<rangeB;
            let cls='dp-day';
            if(isPast) cls+=' dp-past'; if(isToday) cls+=' dp-today';
            if(isStart||isEnd){
                cls+=' dp-sel';
                if(rangeA&&rangeB&&!sameDay(rangeA,rangeB)){
                    if(sameDay(date,rangeA)) cls+=' dp-range-start';
                    if(sameDay(date,rangeB)) cls+=' dp-range-end';
                }
            }
            if(inRange) cls+=' dp-in-range';
            days.push(
                <div key={d} className={cls}
                    onClick={()=>!isPast&&dpPick(date)}
                    onMouseEnter={()=>!isPast&&setDpState(p=>({...p,hoverDate:date}))}
                    onMouseLeave={()=>setDpState(p=>({...p,hoverDate:null}))}
                >{d}</div>
            );
        }
        return (
            <div key={`${y}-${m}`}>
                <div className="dp-month-header">
                    <button className={'dp-nav'+(offset===0?'':' dp-hidden')} onClick={()=>dpShiftView(-1)}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                    </button>
                    <div className="dp-month-name">{t.months[m]} <span>{y}</span></div>
                    <button className={'dp-nav'+(offset===1?'':' dp-hidden')} onClick={()=>dpShiftView(1)}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                    </button>
                </div>
                <div className="dp-weekdays">{t.wds.map((w)=><div key={w} className="dp-wd">{w}</div>)}</div>
                <div className="dp-days">{days}</div>
            </div>
        );
    }

    function renderDpMonths() {
        const months=[];
        for(let offset=0;offset<2;offset++) {
            let y=dpState.viewYear, m=dpState.viewMonth+offset;
            if(m>11){m-=12;y+=1;}
            months.push(renderDpMonth(y,m,offset));
        }
        return months;
    }

    const gLabel=guestLabel();

    return (
        <>
            <Head title={t.pageTitle} />

            <div className="nav-wrap">
                <nav id="main-nav" ref={mainNavRef}>
                    <a href="/" className="logo">
                        <div className="logo-mark">
                            <img className="logo-icon nav-logo-icon" src="/favicon.svg" alt="Vadása Villa" />
                        </div>
                        <span className="logo-word">Vadása Villa</span>
                    </a>
                    <div className="nav-links">
                        <button className="nav-link" onClick={()=>document.getElementById('story')?.scrollIntoView({behavior:'smooth'})}>{t.nav.theVilla}</button>
                        <button className="nav-link" onClick={()=>document.getElementById('apartments-section')?.scrollIntoView({behavior:'smooth'})}>{t.nav.apartments}</button>
                        <button className="nav-link" onClick={()=>document.getElementById('amenities')?.scrollIntoView({behavior:'smooth'})}>{t.nav.amenities}</button>
                        <button className="nav-link" onClick={()=>document.getElementById('gallery')?.scrollIntoView({behavior:'smooth'})}>{t.nav.gallery}</button>
                        <button className="nav-link" onClick={()=>document.getElementById('location')?.scrollIntoView({behavior:'smooth'})}>{t.nav.location}</button>
                    </div>
                    <div className="nav-right">
                        <button className="icon-btn" id="theme-toggle" aria-label="Toggle theme" title="Toggle dark / light" onClick={()=>setIsLight(v=>!v)}>
                            <svg className="theme-icon theme-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
                            <svg className="theme-icon theme-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>
                        </button>
                        <div className="lang-selector" ref={langRef}>
                            <button className="icon-btn lang-btn" aria-label="Select language" onClick={(e)=>{e.stopPropagation();setLangOpen(v=>!v);}}>
                                <img className="lang-flag" src={LANG_META[lang].flagSrc} alt="" aria-hidden="true" />
                                <span className="lang-code">{LANG_META[lang].code}</span>
                            </button>
                            {langOpen && (
                                <div className="lang-dropdown" onClick={e=>e.stopPropagation()}>
                                    {(['en','hu','de'] as Lang[]).map((l)=>(
                                        <button key={l} className={`lang-opt${lang===l?' active':''}`} onClick={()=>{setLang(l);setLangOpen(false);}}>
                                            <img className="lang-flag" src={LANG_META[l].flagSrc} alt="" aria-hidden="true" />
                                            <span>{LANG_META[l].label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button className="btn-book" onClick={()=>window.location.href='/book'}>{t.nav.bookNow}</button>
                    </div>
                </nav>
            </div>

            <div id="page-root">
                <div id="stage" ref={stageRef}>
                    <div className="bg-layer">
                        <img src="/assets/hero_done.webp" ref={bgHeroRef} className="bg-hero" alt="Vadása Villa — private pool surrounded by forest" fetchPriority="high" />
                        <img src="/assets/ap1/main_image_ap1.webp" ref={bgAp1Ref} className="bg-apt" alt="" aria-hidden="true" />
                        <img src="/assets/ap2/main_image_ap2.webp" ref={bgAp2Ref} className="bg-apt" alt="" aria-hidden="true" />
                        <img src="/assets/ap3/main_image_ap3.webp" ref={bgAp3Ref} className="bg-apt" alt="" aria-hidden="true" />
                    </div>
                    <div className="ov-base" />
                    <div id="ov-hero" ref={ovHeroRef} />
                    <div id="ov-apt" ref={ovAptRef} />
                    <div className="hero-glow" />
                    <div className="hero-dust" />

                    <div id="hero-panel" ref={heroPanelRef}>
                        <div className="hero-text">
                            <div className="eyebrow"><span className="eyebrow-line" />{t.hero.eyebrow}</div>
                            <h1 className="hero-h1" id="hero-title">
                                {t.hero.h1.l1}<br />
                                <em>{t.hero.h1.em}</em>{t.hero.h1.l2}<br />
                                {t.hero.h1.l3}
                            </h1>
                            <p className="hero-sub">{t.hero.sub.split('\n').map((line,i,arr)=>(i<arr.length-1?<>{line}<br key={i}/></>:line))}</p>
                            <div className="chips">
                                <div className="chip"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2BB7D6" strokeWidth="1.5" strokeLinecap="round"><path d="M2 12c1.5 0 2.5-1 4-1s2.5 1 4 1 2.5-1 4-1 2.5 1 4 1"/><path d="M2 18c1.5 0 2.5-1 4-1s2.5 1 4 1 2.5-1 4-1 2.5 1 4 1"/><path d="M8 8l2-5h4l2 5"/><path d="M12 3v5"/></svg>{t.hero.chips[0]}</div>
                                <div className="chip"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A3B65A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10L12 3l9 7"/><path d="M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9"/><line x1="9" y1="20" x2="9" y2="13"/><line x1="15" y1="20" x2="15" y2="13"/><line x1="9" y1="13" x2="15" y2="13"/></svg>{t.hero.chips[1]}</div>
                                <div className="chip"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A3B65A" strokeWidth="1.5" strokeLinecap="round"><path d="M17 8C8 10 5.9 16.17 3.82 22"/><path d="M22 8c-8-2-12 5-12 12.5"/><path d="M11.5 20c0-2.5 1-4.5 1-4.5"/></svg>{t.hero.chips[2]}</div>
                                <div className="chip"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>{t.hero.chips[3]}</div>
                                <div className="chip"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.5" strokeLinecap="round"><path d="M4 11h16"/><path d="M12 11v8"/><path d="M8 19h8"/><path d="M5 11A7 7 0 0 1 19 11"/><path d="M8 3c0 2 1 3 2 4"/><path d="M13 3c0 2 1 3 2 4"/></svg>{t.hero.chips[4]}</div>
                            </div>
                            <div className="rating">
                                <span className="rating-num">4.9</span>
                                <div className="rating-right">
                                    <div className="rating-stars">★★★★★</div>
                                    <div className="rating-label">{t.hero.ratingLabel}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sliding apartment panels */}
                    {([apt1Ref,apt2Ref,apt3Ref] as React.RefObject<HTMLDivElement>[]).map((ref,idx)=>{
                        const ap=t.aptData[idx];
                        const vc=APT_COLORS[idx];
                        const sh=t.aptShared;
                        return (
                            <div key={idx} id={`apt-${idx+1}`} ref={ref} className="apt-panel"
                                style={{'--apt-color':vc.color,'--apt-feat-bg':vc.featBg,'--apt-feat-border':vc.featBorder} as React.CSSProperties}>
                                <div className="apt-head">
                                    <span className="apt-num">0{idx+1}</span>
                                    <div className="apt-badge">● {sh.available}</div>
                                </div>
                                <h2 className="apt-name">{getAptName(idx, ap.name)}</h2>
                                <p className="apt-tagline">{ap.tagline}</p>
                                <div className="apt-sep"/>
                                <div className="apt-stats">
                                    <div className="apt-stat"><span className="stat-val">{idx===2?6:4}</span><span className="stat-lbl">{sh.guests}</span></div>
                                    <div className="stat-div"/>
                                    <div className="apt-stat"><span className="stat-val">2</span><span className="stat-lbl">{sh.bedrooms}</span></div>
                                    <div className="stat-div"/>
                                    <div className="apt-stat"><span className="stat-val">{[72,48,79][idx]} m²</span><span className="stat-lbl">{sh.size}</span></div>
                                </div>
                                <p className="apt-desc">{ap.desc}</p>
                                <div className="apt-features">{ap.feats.map(f=><span key={f} className="apt-feat">{f}</span>)}</div>
                                <div className="apt-footer">
                                    <div className="apt-price">
                                        <span className="price-from">{sh.from}</span>
                                        <span className="price-val">{aptPrices[idx].toLocaleString('hu-HU')} Ft</span>
                                        <span className="price-unit">{sh.perNight}</span>
                                    </div>
                                    <div className="apt-actions">
                                        <button className="apt-btn-sec" onClick={()=>window.location.href=`/book?apt=${idx+1}`}>{sh.viewDetails}</button>
                                        <button className="apt-btn-pri" onClick={()=>window.location.href=`/book?apt=${idx+1}`}>{sh.bookNow}</button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* Booking bar */}
                    <div id="booking-wrap" ref={bookWrapRef}>
                        <div className="booking-bar">
                            <div className="bfield" onClick={()=>setDpOpen(true)}>
                                <span className="bfield-label">{t.booking.checkin}</span>
                                <span className={`bfield-value${!ciDisplay?' dim':''}`}>{ciDisplay||t.booking.addDate}</span>
                            </div>
                            <div className="bdivider"/>
                            <div className="bfield" onClick={()=>setDpOpen(true)}>
                                <span className="bfield-label">{t.booking.checkout}</span>
                                <span className={`bfield-value${!coDisplay?' dim':''}`}>{coDisplay||t.booking.addDate}</span>
                            </div>
                            <div className="bdivider"/>
                            <div className="guest-wrap">
                                <div className="bfield" id="guest-trigger" onClick={(e)=>{e.stopPropagation();setPickerOpen(v=>!v);}}>
                                    <span className="bfield-label">{t.booking.guests}</span>
                                    <span className={`bfield-value${!gLabel?' dim':''}`}>{gLabel||t.booking.addGuests}</span>
                                </div>
                                <div className={`guest-picker${pickerOpen?' open':''}`} onClick={e=>e.stopPropagation()}>
                                    <div className="picker-row">
                                        <div className="picker-labels"><span className="picker-title">{t.booking.adults}</span><span className="picker-sub">{t.booking.adultsAge}</span></div>
                                        <div className="picker-controls">
                                            <button className="picker-btn" disabled={guests.a<=0} onClick={()=>adj('a',-1)}>−</button>
                                            <span className="picker-count">{guests.a}</span>
                                            <button className="picker-btn" disabled={guests.a+guests.c>=MAX_GUESTS} onClick={()=>adj('a',1)}>+</button>
                                        </div>
                                    </div>
                                    <div className="picker-sep"/>
                                    <div className="picker-row">
                                        <div className="picker-labels"><span className="picker-title">{t.booking.children}</span><span className="picker-sub">{t.booking.childrenAge}</span></div>
                                        <div className="picker-controls">
                                            <button className="picker-btn" disabled={guests.c<=0} onClick={()=>adj('c',-1)}>−</button>
                                            <span className="picker-count">{guests.c}</span>
                                            <button className="picker-btn" disabled={guests.a+guests.c>=MAX_GUESTS} onClick={()=>adj('c',1)}>+</button>
                                        </div>
                                    </div>
                                    <div className="picker-sep"/>
                                    <div className="picker-row">
                                        <div className="picker-labels"><span className="picker-title">{t.booking.infants}</span><span className="picker-sub">{t.booking.infantsAge}</span></div>
                                        <div className="picker-controls">
                                            <button className="picker-btn" disabled={guests.i<=0} onClick={()=>adj('i',-1)}>−</button>
                                            <span className="picker-count">{guests.i}</span>
                                            <button className="picker-btn" disabled={guests.i>=5} onClick={()=>adj('i',1)}>+</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="booking-cta-wrap">
                                <button className="booking-cta" onClick={handleCheckAvail}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="21" y1="21" x2="16.2" y2="16.2"/></svg>
                                    {t.booking.checkAvailability}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div id="side-ind">
                        <div className="side-line"/>
                        <span id="side-text" ref={sideTextRef}>{t.sideLabels[0]}</span>
                        <div className="scroll-hint">
                            <svg width="10" height="7" viewBox="0 0 10 7" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1,1 5,6 9,1"/></svg>
                            <svg width="10" height="7" viewBox="0 0 10 7" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1,1 5,6 9,1"/></svg>
                        </div>
                        <div id="apt-segs" ref={aptSegsRef}>
                            <div className="apt-seg" id="seg-0" ref={seg0Ref} style={{'--seg-col':'rgba(93,170,214,.82)'} as React.CSSProperties}/>
                            <div className="apt-seg" id="seg-1" ref={seg1Ref} style={{'--seg-col':'rgba(163,182,90,.82)'} as React.CSSProperties}/>
                            <div className="apt-seg" id="seg-2" ref={seg2Ref} style={{'--seg-col':'rgba(210,168,93,.82)'} as React.CSSProperties}/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-flow">

                {/* Story */}
                <section className="section" id="story">
                    <div className="container">
                        <div className="story-grid">
                            <div className="story-img reveal">
                                <img src="/assets/villa_pool.webp" alt="Vadása Villa pool and forest" />
                                <div className="story-img-badge">
                                    <span>{t.story.badge[0]}</span>
                                    <span>{t.story.badge[1]}</span>
                                </div>
                            </div>
                            <div className="story-text">
                                <span className="eyebrow-sm reveal">{t.story.eyebrow}</span>
                                <h2 className="section-title reveal reveal-d1">{t.story.title[0]}<em>{t.story.title[1]}</em>{t.story.title[2]}</h2>
                                <div className="story-body reveal reveal-d2">
                                    <p>{t.story.body[0]}</p>
                                    <p>{t.story.body[1]}</p>
                                </div>
                                <div className="story-stats reveal reveal-d3">
                                    <div className="story-stat"><span className="story-stat-val">3 <span className="unit">apt</span></span><span className="story-stat-lbl">{t.story.statLabels[0]}</span></div>
                                    <div className="story-stat"><span className="story-stat-val">14</span><span className="story-stat-lbl">{t.story.statLabels[1]}</span></div>
                                    <div className="story-stat"><span className="story-stat-val">2.4 <span className="unit">m²</span></span><span className="story-stat-lbl">{t.story.statLabels[2]}</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Apartments static grid */}
                <section className="section soft" id="apartments-section">
                    <div className="container">
                        <div className="apts-head">
                            <div>
                                <span className="eyebrow-sm reveal">{t.aptsSection.eyebrow}</span>
                                <h2 className="section-title reveal reveal-d1" style={{marginTop:'18px'}}>{t.aptsSection.title[0]}<br/><em>{t.aptsSection.title[1]}</em>{t.aptsSection.title[2]}</h2>
                            </div>
                            <div className="right reveal reveal-d2">
                                <p className="section-lede">{t.aptsSection.lede}</p>
                                <a className="apts-link" href="/book">
                                    {t.aptsSection.checkAll}
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                </a>
                            </div>
                        </div>

                        <div className="apt-showcase">
                            {t.aptData.map((apt, idx) => {
                                const vc = APT_COLORS[idx];
                                const beds = [2, 2, 2][idx];
                                const sizes = [72, 48, 79][idx];
                                const gsts = [4, 4, 6][idx];
                                const imgs = APT_IMAGES[idx];
                                const curImg = carouselIdx[idx];
                                const isReverse = idx === 1;

                                const carousel = (
                                    <div className="apt-carousel" key="carousel" style={{'--apt-color': vc.color, '--apt-tint': vc.tint} as React.CSSProperties}>
                                        <div className="apt-carousel-stage" onClick={() => setModal({ aptIdx: idx, imgIdx: curImg })}>
                                            {imgs.map((src, i) => (
                                                <img key={src} src={src} alt={`${getAptName(idx, apt.name)} — ${i + 1}`}
                                                    className={`apt-carousel-img${i === curImg ? ' active' : ''}`}
                                                    loading={i === 0 ? 'eager' : 'lazy'} />
                                            ))}
                                            <button className="apt-carousel-arrow prev"
                                                onClick={e => { e.stopPropagation(); setCarouselIdx(c => c.map((v, ai) => ai === idx ? (v - 1 + imgs.length) % imgs.length : v)); }}
                                                aria-label="Previous image">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                                            </button>
                                            <button className="apt-carousel-arrow next"
                                                onClick={e => { e.stopPropagation(); setCarouselIdx(c => c.map((v, ai) => ai === idx ? (v + 1) % imgs.length : v)); }}
                                                aria-label="Next image">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
                                            </button>
                                            <div className="apt-carousel-counter">{curImg + 1} / {imgs.length}</div>
                                        </div>
                                        <div className="apt-carousel-dots">
                                            {imgs.map((_, i) => (
                                                <button key={i}
                                                    className={`apt-dot${i === curImg ? ' active' : ''}`}
                                                    onClick={() => setCarouselIdx(c => c.map((v, ai) => ai === idx ? i : v))}
                                                    aria-label={`Image ${i + 1}`} />
                                            ))}
                                        </div>
                                    </div>
                                );

                                const info = (
                                    <div className="apt-info" key="info" style={{'--apt-color': vc.color, '--apt-tint': vc.tint, '--apt-feat-bg': vc.featBg, '--apt-feat-border': vc.featBorder} as React.CSSProperties}>
                                        <div className="apt-info-num">0{idx + 1}</div>
                                        <h3 className="apt-info-name">{getAptName(idx, apt.name)}</h3>
                                        <p className="apt-info-tagline">{apt.tagline}</p>
                                        <div className="apt-info-meta">
                                            <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>{gsts} {t.aptsSection.guests}</span>
                                            <span className="meta-dot"/>
                                            <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22V10a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12"/><path d="M2 16h20"/><path d="M6 8V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/></svg>{beds} {beds > 1 ? t.aptsSection.bedrooms : t.aptsSection.bedroom}</span>
                                            <span className="meta-dot"/>
                                            <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>{sizes} m²</span>
                                        </div>
                                        <p className="apt-info-desc">{apt.desc}</p>
                                        <div className="apt-card-feats">{apt.feats.map(f => <span key={f} className="apt-card-feat">{f}</span>)}</div>
                                        <div className="apt-info-foot">
                                            <div className="apt-info-price">
                                                <span className="apt-card-from">{t.aptsSection.from}</span>
                                                <span className="apt-info-val">{aptPrices[idx].toLocaleString('hu-HU')} Ft<span className="unit">{t.aptsSection.perNight}</span></span>
                                            </div>
                                            <a className="apt-card-cta" href={`/book?apt=${idx + 1}`}>{t.aptsSection.bookNow}</a>
                                        </div>
                                    </div>
                                );

                                return (
                                    <article key={idx} className={`apt-row reveal${idx > 0 ? ` reveal-d${idx}` : ''}${isReverse ? ' apt-row--reverse' : ''}`}>
                                        {isReverse ? [info, carousel] : [carousel, info]}
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Amenities */}
                <section className="section" id="amenities">
                    <div className="container">
                        <div className="amen-head">
                            <span className="eyebrow-sm reveal">{t.amenities.eyebrow}</span>
                            <h2 className="section-title reveal reveal-d1">{t.amenities.title}</h2>
                            <p className="section-lede reveal reveal-d2">{t.amenities.lede}</p>
                        </div>
                        <div className="amen-grid">
                            {[
                                { cls:'reveal',      icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2BB7D6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9 Q5 7 8 9 Q11 11 14 9 Q17 7 20 9 Q22 10 22 9"/><path d="M2 14 Q5 12 8 14 Q11 16 14 14 Q17 12 20 14 Q22 15 22 14"/></svg> },
                                { cls:'reveal reveal-d1', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A3B65A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> },
                                { cls:'reveal reveal-d2', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11 Q12 4 20 11"/><path d="M4 11 Q8 16 12 16 Q16 16 20 11"/><line x1="4" y1="11" x2="20" y2="11"/><line x1="9" y1="7.5" x2="9" y2="11"/><line x1="12" y1="6" x2="12" y2="11"/><line x1="15" y1="7.5" x2="15" y2="11"/><line x1="9" y1="16" x2="6" y2="22"/><line x1="15" y1="16" x2="18" y2="22"/><line x1="7" y1="20" x2="17" y2="20"/><path d="M10 5 Q9 3 10 2"/><path d="M14 5 Q15 3 14 2"/></svg> },
                                { cls:'reveal reveal-d3', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A3B65A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="22" x2="12" y2="12"/><path d="M12 18 Q8 16 7 13 Q11 13 12 17"/><path d="M12 15 Q16 13 17 10 Q13 10 12 14"/><circle cx="12" cy="10" r="2"/></svg> },
                                { cls:'reveal',      icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg> },
                                { cls:'reveal reveal-d1', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg> },
                                { cls:'reveal reveal-d2', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
                                { cls:'reveal reveal-d3', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> },
                                { cls:'reveal',      icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
                                { cls:'reveal reveal-d1', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A3B65A" strokeWidth="1.4" strokeLinecap="round"><path d="M17 8C8 10 5.9 16.17 3.82 22"/><path d="M22 8c-8-2-12 5-12 12.5"/></svg> },
                                { cls:'reveal reveal-d2', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(245,240,230,0.78)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="14" width="20" height="4" rx="1"/><line x1="2" y1="18" x2="2" y2="22"/><line x1="22" y1="18" x2="22" y2="22"/><line x1="7" y1="14" x2="7" y2="10"/><line x1="17" y1="14" x2="17" y2="10"/><line x1="7" y1="10" x2="17" y2="10"/></svg> },
                                { cls:'reveal reveal-d3', icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
                            ].map((a,i)=>(
                                <div key={i} className={`amen-card ${a.cls}`}>
                                    <div className="amen-icon">{a.icon}</div>
                                    <div><div className="amen-name">{t.amenities.items[i][0]}</div><div className="amen-desc">{t.amenities.items[i][1]}</div></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Gallery */}
                <section className="section soft" id="gallery">
                    <div className="container">
                        <div className="gallery-head">
                            <span className="eyebrow-sm reveal">{t.gallery.eyebrow}</span>
                            <h2 className="section-title reveal reveal-d1">{t.gallery.title[0]}<em>{t.gallery.title[1]}</em>{t.gallery.title[2]}</h2>
                            <p className="section-lede reveal reveal-d2">{t.gallery.lede}</p>
                        </div>
                        <div className="gallery-grid">
                            <div className="gallery-item large gallery-real reveal">
                                <img src="/assets/pool_side_main.webp" alt="Pool view" loading="lazy" />
                                <div className="gallery-item-label">{t.gallery.labels[0]}</div>
                            </div>
                            <div className="gallery-item gallery-real reveal reveal-d1">
                                <img src="/assets/front_garden_main.webp" alt="Front garden" loading="lazy" />
                                <div className="gallery-item-label">{t.gallery.labels[1]}</div>
                            </div>
                            <div className="gallery-item gallery-real reveal reveal-d2">
                                <img src="/assets/pavilon_main.webp" alt="Pavilion" loading="lazy" />
                                <div className="gallery-item-label">{t.gallery.labels[2]}</div>
                            </div>
                            <div className="gallery-item gallery-real reveal">
                                <img src="/assets/front_terrace_main.webp" alt="Front terrace" loading="lazy" />
                                <div className="gallery-item-label">{t.gallery.labels[3]}</div>
                            </div>
                            <div className="gallery-item gallery-real reveal reveal-d1">
                                <img src="/assets/pool_view_main.webp" alt="Pool side" loading="lazy" />
                                <div className="gallery-item-label">{t.gallery.labels[4]}</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Location */}
                <section className="section" id="location">
                    <div className="container">
                        <div className="loc-grid">
                            <div className="loc-text reveal">
                                <span className="eyebrow-sm">{t.location.eyebrow}</span>
                                <h2 className="section-title">{t.location.title[0]}<em>{t.location.title[1]}</em>{t.location.title[2]}</h2>
                                <p className="section-lede">{t.location.lede}</p>
                                <div className="loc-points">
                                    {t.location.points.map(([name,desc],i)=>(
                                        <div key={i} className="loc-point">
                                            <div className="loc-point-icon">
                                                {i===0&&<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8a7 7 0 0 1 14 0c0 5.25-7 13-7 13S5 13.25 5 8z"/><circle cx="12" cy="8" r="2.5"/></svg>}
                                                {i===1&&<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                                                {i===2&&<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2A85D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 22"/><path d="M22 8c-8-2-12 5-12 12.5"/></svg>}
                                            </div>
                                            <div className="loc-point-text">
                                                <span className="loc-point-name">{name}</span>
                                                <span className="loc-point-desc">{desc}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="loc-map reveal reveal-d1">
                                <iframe
                                    src="https://maps.google.com/maps?q=46.8776,16.5483&z=15&output=embed"
                                    title="Vadása Villa location"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                                <a className="map-open-btn" href="https://maps.app.goo.gl/aCYigSVz9P1xBiGu6" target="_blank" rel="noopener noreferrer">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                    {t.location.directions}
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Strip */}
                <section className="ctastrip-wrap">
                    <div className="container">
                        <div className="ctastrip reveal">
                            <div className="ctastrip-text">
                                <h2>{t.cta.title[0]}<em>{t.cta.title[1]}</em>{t.cta.title[2]}</h2>
                                <p>{t.cta.body}</p>
                            </div>
                            <div className="ctastrip-actions">
                                <a className="btn-large-pri" href="/book">
                                    {t.cta.checkAvailability}
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                </a>
                                <a className="btn-large-sec" href="#apartments-section">{t.cta.viewApartments}</a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="site-footer">
                    <div className="container">
                        <div className="footer-grid">
                            <div className="foot-brand">
                                <a href="/" className="logo">
                                    <div className="logo-mark">
                                        <img className="logo-icon foot-logo-icon" src="/favicon.svg" alt="Vadása Villa" />
                                    </div>
                                    <span className="logo-word">Vadása Villa</span>
                                </a>
                                <p className="foot-tag">{t.footer.tagline}</p>
                                <div className="foot-socials">
                                    <a className="foot-soc-btn" aria-label="Instagram" href="#"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
                                    <a className="foot-soc-btn" aria-label="Facebook" href="#"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
                                    <a className="foot-soc-btn" aria-label="Email" href="mailto:stay@vadasavilla.hu"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>
                                </div>
                            </div>
                            <div className="foot-col">
                                <h4>{t.footer.stay}</h4>
                                <ul>
                                    <li><a href="/book?apt=1">{t.footer.stayLinks[0]}</a></li>
                                    <li><a href="/book?apt=2">{t.footer.stayLinks[1]}</a></li>
                                    <li><a href="/book?apt=3">{t.footer.stayLinks[2]}</a></li>
                                    <li><a href="/book">{t.footer.stayLinks[3]}</a></li>
                                </ul>
                            </div>
                            <div className="foot-col">
                                <h4>{t.footer.villa}</h4>
                                <ul>
                                    <li><a href="#story">{t.footer.villaLinks[0]}</a></li>
                                    <li><a href="#amenities">{t.footer.villaLinks[1]}</a></li>
                                    <li><a href="#gallery">{t.footer.villaLinks[2]}</a></li>
                                    <li><a href="#location">{t.footer.villaLinks[3]}</a></li>
                                </ul>
                            </div>
                            <div className="foot-col">
                                <h4>{t.footer.contact}</h4>
                                <ul>
                                    <li><a href="mailto:stay@vadasavilla.hu">stay@vadasavilla.hu</a></li>
                                    <li><a href="tel:+3612345678">+36 1 234 5678</a></li>
                                    <li><a href="#">Vadása, Hungary</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="foot-bottom">
                            <span>{t.footer.copyright}</span>
                            <div className="foot-bottom-links">
                                <a href="#">{t.footer.footLinks[0]}</a>
                                <a href="#">{t.footer.footLinks[1]}</a>
                                <a href="#">{t.footer.footLinks[2]}</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>

            {/* Image Lightbox Modal */}
            {modal !== null && (() => {
                const imgs = APT_IMAGES[modal.aptIdx];
                const apt = t.aptData[modal.aptIdx];
                const cur = modal.imgIdx;
                const prev = () => setModal(m => m ? { ...m, imgIdx: (m.imgIdx - 1 + imgs.length) % imgs.length } : null);
                const next = () => setModal(m => m ? { ...m, imgIdx: (m.imgIdx + 1) % imgs.length } : null);
                return (
                    <div className="img-modal-overlay" onClick={() => setModal(null)}>
                        <button className="img-modal-close" onClick={() => setModal(null)} aria-label="Close">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        </button>
                        <div className="img-modal-frame" onClick={e => e.stopPropagation()}>
                            <img src={imgs[cur]} alt={`${getAptName(modal.aptIdx, apt.name)} — ${cur + 1}`} />
                        </div>
                        <div className="img-modal-nav" onClick={e => e.stopPropagation()}>
                            <button className="img-modal-arrow prev" onClick={e => { e.stopPropagation(); prev(); }} aria-label="Previous image">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                            </button>
                            <button className="img-modal-arrow next" onClick={e => { e.stopPropagation(); next(); }} aria-label="Next image">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
                            </button>
                        </div>
                        <div className="img-modal-footer" onClick={e => e.stopPropagation()}>
                            <span className="img-modal-apt">{getAptName(modal.aptIdx, apt.name)}</span>
                            <span className="img-modal-sep">·</span>
                            <span className="img-modal-counter">{cur + 1} / {imgs.length}</span>
                        </div>
                    </div>
                );
            })()}

            {/* Date Picker Modal */}
            <div id="dp-overlay" className={dpOpen?'open':''} onClick={(e)=>{if(e.target===e.currentTarget) setDpOpen(false);}}>
                <div id="dp-modal" onClick={e=>e.stopPropagation()}>
                    <div className="dp-header">
                        <div><div className="dp-title">{t.dp.title} <em>{t.dp.titleItalic}</em></div></div>
                        <div className="dp-header-right">
                            <button className="dp-close-btn" onClick={()=>setDpOpen(false)} aria-label="Close">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            </button>
                            <span className="dp-selection">{dpSelLabel()}</span>
                        </div>
                    </div>
                    <div className="dp-months">{dpOpen&&renderDpMonths()}</div>
                    <div className="dp-footer">
                        <div className="dp-nights-label">
                            {dpNightsLabel()?(<><strong>{dpNightsLabel().split(' ')[0]}</strong> {dpNightsLabel().split(' ').slice(1).join(' ')}</>):null}
                        </div>
                        <div className="dp-actions">
                            <button className="dp-btn-clear" onClick={dpClear}>{t.dp.clear}</button>
                            <button className="dp-btn-confirm" onClick={dpConfirm}>{t.dp.confirm}</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

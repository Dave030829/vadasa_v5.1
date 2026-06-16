export type LegalDocKey = 'houseRules' | 'termsOfStay' | 'cancellationPolicy';

export type LegalSection = {
    heading: string;
    paragraphs: string[];
};

export type LegalDoc = {
    title: string;
    updated: string;
    sections: LegalSection[];
};

type LegalContent = Record<LegalDocKey, LegalDoc>;

export const LEGAL_CONTENT: Record<'en' | 'hu' | 'de', LegalContent> = {
    en: {
        houseRules: {
            title: 'House Rules',
            updated: 'Last updated: June 2026',
            sections: [
                {
                    heading: 'Check-in & check-out',
                    paragraphs: [
                        'Check-in is from 15:00 and check-out is until 11:00. Please let us know in advance if you expect to arrive or leave outside these hours.',
                        'A valid ID or passport may be requested from the lead guest at check-in.',
                    ],
                },
                {
                    heading: 'Occupancy',
                    paragraphs: [
                        "Each booking is limited to the guests stated at the time of booking. The villa's comfortable capacity is 14 guests; the absolute maximum across all three apartments — including sofa-bed guests in Apartment 1 and Apartment 3 — is 18.",
                        'Unregistered overnight guests are not permitted without prior agreement.',
                    ],
                },
                {
                    heading: 'Quiet hours',
                    paragraphs: [
                        'To respect neighbouring guests and the local community, please keep noise to a minimum between 22:00 and 08:00, especially around the pool, pavilion and garden.',
                    ],
                },
                {
                    heading: 'Smoking',
                    paragraphs: [
                        'Smoking is not permitted inside any apartment. Outdoor smoking is allowed away from buildings and furnishings; please dispose of cigarette ends responsibly.',
                    ],
                },
                {
                    heading: 'Pool, jacuzzi & sauna',
                    paragraphs: [
                        'The pool, jacuzzi and sauna are shared by guests of all three apartments and are used entirely at your own risk. Children must be supervised by an adult at all times near the pool.',
                        'No glass containers are allowed near the pool. Please shower before using the jacuzzi or sauna.',
                    ],
                },
                {
                    heading: 'Pets',
                    paragraphs: [
                        'Pets are not permitted unless agreed with us in writing before arrival.',
                    ],
                },
                {
                    heading: 'Damages & care of the property',
                    paragraphs: [
                        'Guests are responsible for any damage caused during their stay beyond normal wear and tear. Please report any breakage or malfunction as soon as possible so we can address it.',
                    ],
                },
                {
                    heading: 'Parties & events',
                    paragraphs: [
                        'Parties, large gatherings or commercial events are not permitted without our prior written consent.',
                    ],
                },
            ],
        },
        termsOfStay: {
            title: 'Terms of Stay',
            updated: 'Last updated: June 2026',
            sections: [
                {
                    heading: 'Booking & confirmation',
                    paragraphs: [
                        'A booking is confirmed once payment instructions have been completed and you receive a confirmation email with your booking code. Please check that the names, dates and apartment(s) on your confirmation are correct and let us know immediately of any discrepancy.',
                    ],
                },
                {
                    heading: 'Pricing & payment',
                    paragraphs: [
                        'Prices are quoted per apartment, per night, in Hungarian forint (HUF) and include the amenities listed on our website. Accepted payment methods are shown at checkout and may include bank transfer or card payment.',
                        'Full payment is due as indicated at checkout unless otherwise agreed with us in writing.',
                    ],
                },
                {
                    heading: 'Accuracy of information',
                    paragraphs: [
                        'You are responsible for providing accurate contact and guest details. We are not liable for issues arising from incorrect information supplied at booking.',
                    ],
                },
                {
                    heading: 'Liability',
                    paragraphs: [
                        "The villa, its pool, jacuzzi, sauna and outdoor facilities are used at the guest's own risk. We are not liable for loss of, or damage to, personal belongings brought onto the property, except where required by law.",
                    ],
                },
                {
                    heading: 'Right to refuse or end a stay',
                    paragraphs: [
                        'We reserve the right to refuse entry or end a stay without refund in cases of serious or repeated breach of the house rules, including damage, disturbance to other guests, or unsafe behaviour.',
                    ],
                },
                {
                    heading: 'Force majeure',
                    paragraphs: [
                        'Where a stay cannot take place due to circumstances beyond our reasonable control, we will offer an alternative date or a full refund.',
                    ],
                },
                {
                    heading: 'Governing law',
                    paragraphs: ['These terms are governed by the laws of Hungary.'],
                },
            ],
        },
        cancellationPolicy: {
            title: 'Cancellation Policy',
            updated: 'Last updated: June 2026',
            sections: [
                {
                    heading: 'Free cancellation',
                    paragraphs: [
                        'You may cancel free of charge up to 7 days before your check-in date for a full refund.',
                    ],
                },
                {
                    heading: 'Late cancellation',
                    paragraphs: [
                        'Cancellations made within 7 days of check-in are eligible for a 50% refund of the total booking amount.',
                    ],
                },
                {
                    heading: 'No-show & early departure',
                    paragraphs: [
                        'No refund is given for no-shows or for nights not used following an early departure.',
                    ],
                },
                {
                    heading: 'How to cancel',
                    paragraphs: [
                        'To cancel, please contact us by email at vadasa-villa@gyorki.hu or by phone, quoting your booking confirmation code.',
                    ],
                },
                {
                    heading: 'Refunds',
                    paragraphs: [
                        'Eligible refunds are processed to the original payment method within 14 business days of the cancellation being confirmed.',
                    ],
                },
            ],
        },
    },
    hu: {
        houseRules: {
            title: 'Házirend',
            updated: 'Utolsó frissítés: 2026. június',
            sections: [
                {
                    heading: 'Érkezés és távozás',
                    paragraphs: [
                        'A bejelentkezés 15:00 órától, a kijelentkezés 11:00 óráig lehetséges. Kérjük, jelezze előre, ha ezen időpontokon kívül érkezne vagy távozna.',
                        'A főfoglaló vendégtől érkezéskor érvényes személyazonosító okmányt vagy útlevelet kérhetünk.',
                    ],
                },
                {
                    heading: 'Létszám',
                    paragraphs: [
                        'Minden foglalás a foglaláskor megadott vendégszámra korlátozódik. A villa kényelmes befogadóképessége 14 fő; a mindhárom apartmanra vonatkozó abszolút maximum — az 1. és 3. apartman kanapéágyas vendégeivel együtt — 18 fő.',
                        'Be nem jelentett éjszakázó vendégek előzetes egyeztetés nélkül nem engedélyezettek.',
                    ],
                },
                {
                    heading: 'Csendes órák',
                    paragraphs: [
                        'A szomszédos vendégek és a helyi közösség nyugalma érdekében kérjük, 22:00 és 08:00 között tartsa be a csendet, különösen a medence, a pavilon és a kert környékén.',
                    ],
                },
                {
                    heading: 'Dohányzás',
                    paragraphs: [
                        'Az apartmanok belsejében a dohányzás tilos. Kültéren, az épületektől és a berendezésektől távol megengedett; kérjük, a cigarettavégeket felelősségteljesen helyezze el.',
                    ],
                },
                {
                    heading: 'Medence, jacuzzi és szauna',
                    paragraphs: [
                        'A medencét, a jacuzzit és a szaunát mindhárom apartman vendégei közösen használják, kizárólag saját felelősségre. Gyermekek a medence közelében mindig felnőtt felügyelete alatt kell legyenek.',
                        'A medence közelében üvegtárgyak használata tilos. Kérjük, a jacuzzi vagy a szauna használata előtt zuhanyozzon le.',
                    ],
                },
                {
                    heading: 'Háziállatok',
                    paragraphs: [
                        'Háziállatok behozatala csak előzetes, írásos egyeztetés esetén engedélyezett.',
                    ],
                },
                {
                    heading: 'Károk és a vagyon megóvása',
                    paragraphs: [
                        'A vendégek felelősséget vállalnak a tartózkodásuk alatt a rendes elhasználódáson túl okozott károkért. Kérjük, minden törést vagy meghibásodást a lehető leghamarabb jelezzenek, hogy intézkedhessünk.',
                    ],
                },
                {
                    heading: 'Rendezvények',
                    paragraphs: [
                        'Bulik, nagyobb összejövetelek vagy kereskedelmi célú rendezvények előzetes írásos hozzájárulásunk nélkül nem engedélyezettek.',
                    ],
                },
            ],
        },
        termsOfStay: {
            title: 'Tartózkodási feltételek',
            updated: 'Utolsó frissítés: 2026. június',
            sections: [
                {
                    heading: 'Foglalás és visszaigazolás',
                    paragraphs: [
                        'A foglalás a fizetési instrukciók teljesítése és a visszaigazoló e-mail (foglalási kóddal) megérkezése után válik véglegessé. Kérjük, ellenőrizze a visszaigazoláson szereplő neveket, dátumokat és apartmant, és haladéktalanul jelezze, ha eltérést talál.',
                    ],
                },
                {
                    heading: 'Árak és fizetés',
                    paragraphs: [
                        'Az árak apartmanonként, éjszakánként, magyar forintban (HUF) szerepelnek, és tartalmazzák a weboldalon felsorolt szolgáltatásokat. Az elfogadott fizetési módokat a fizetési oldal mutatja, ezek banki átutalást és bankkártyás fizetést tartalmazhatnak.',
                        'A teljes összeg a fizetési oldalon jelzett módon esedékes, kivéve, ha velünk írásban másban egyeztünk.',
                    ],
                },
                {
                    heading: 'Megadott adatok pontossága',
                    paragraphs: [
                        'Ön felelős a pontos elérhetőségi és vendég-adatok megadásáért. Nem vállalunk felelősséget a foglaláskor megadott hibás adatokból eredő problémákért.',
                    ],
                },
                {
                    heading: 'Felelősség',
                    paragraphs: [
                        'A villa, a medence, a jacuzzi, a szauna és a kültéri létesítmények használata a vendég saját felelősségére történik. Nem vállalunk felelősséget a területre hozott személyes tárgyak elvesztéséért vagy károsodásáért, kivéve, ha a jogszabály ettől eltérően rendelkezik.',
                    ],
                },
                {
                    heading: 'Belépés megtagadásának vagy a tartózkodás megszüntetésének joga',
                    paragraphs: [
                        'Fenntartjuk a jogot, hogy a házirend súlyos vagy ismételt megsértése — például károkozás, más vendégek zavarása vagy veszélyes viselkedés — esetén megtagadjuk a belépést, vagy visszatérítés nélkül megszüntessük a tartózkodást.',
                    ],
                },
                {
                    heading: 'Vis maior',
                    paragraphs: [
                        'Amennyiben a tartózkodás rajtunk kívülálló okok miatt nem valósulhat meg, alternatív időpontot vagy teljes visszatérítést biztosítunk.',
                    ],
                },
                {
                    heading: 'Alkalmazandó jog',
                    paragraphs: [
                        'A jelen feltételekre Magyarország jogszabályai az irányadók.',
                    ],
                },
            ],
        },
        cancellationPolicy: {
            title: 'Lemondási szabályzat',
            updated: 'Utolsó frissítés: 2026. június',
            sections: [
                {
                    heading: 'Ingyenes lemondás',
                    paragraphs: [
                        'Az érkezés előtt legalább 7 nappal díjmentesen lemondhatja foglalását, teljes visszatérítés mellett.',
                    ],
                },
                {
                    heading: 'Késői lemondás',
                    paragraphs: [
                        'Az érkezés előtti 7 napon belül történő lemondás esetén a teljes foglalási összeg 50%-a kerül visszatérítésre.',
                    ],
                },
                {
                    heading: 'Meg nem jelenés és korai távozás',
                    paragraphs: [
                        'Meg nem jelenés vagy korai távozás esetén a fel nem használt éjszakákra nem jár visszatérítés.',
                    ],
                },
                {
                    heading: 'Lemondás módja',
                    paragraphs: [
                        'Lemondáshoz kérjük, vegye fel velünk a kapcsolatot a vadasa-villa@gyorki.hu e-mail címen vagy telefonon, a foglalási azonosító megadásával.',
                    ],
                },
                {
                    heading: 'Visszatérítés',
                    paragraphs: [
                        'A jogosult visszatérítéseket a lemondás visszaigazolásától számított 14 munkanapon belül utaljuk az eredeti fizetési módra.',
                    ],
                },
            ],
        },
    },
    de: {
        houseRules: {
            title: 'Hausordnung',
            updated: 'Zuletzt aktualisiert: Juni 2026',
            sections: [
                {
                    heading: 'Anreise & Abreise',
                    paragraphs: [
                        'Der Check-in ist ab 15:00 Uhr, der Check-out bis 11:00 Uhr möglich. Bitte informieren Sie uns vorab, falls Sie außerhalb dieser Zeiten anreisen oder abreisen möchten.',
                        'Bei der Anreise kann von der Hauptperson der Buchung ein gültiger Ausweis oder Reisepass verlangt werden.',
                    ],
                },
                {
                    heading: 'Belegung',
                    paragraphs: [
                        'Jede Buchung ist auf die zum Buchungszeitpunkt angegebene Gästezahl begrenzt. Die komfortable Kapazität der Villa liegt bei 14 Gästen; die absolute Höchstgrenze über alle drei Apartments hinweg — einschließlich der Schlafsofa-Gäste in Apartment 1 und 3 — beträgt 18.',
                        'Nicht angemeldete Übernachtungsgäste sind ohne vorherige Absprache nicht gestattet.',
                    ],
                },
                {
                    heading: 'Ruhezeiten',
                    paragraphs: [
                        'Aus Rücksicht auf benachbarte Gäste und die örtliche Gemeinschaft bitten wir Sie, zwischen 22:00 und 08:00 Uhr Ruhe zu bewahren, insbesondere am Pool, im Pavillon und im Garten.',
                    ],
                },
                {
                    heading: 'Rauchen',
                    paragraphs: [
                        'Das Rauchen ist innerhalb der Apartments nicht gestattet. Im Außenbereich ist es abseits von Gebäuden und Einrichtungen erlaubt; bitte entsorgen Sie Zigarettenstummel verantwortungsbewusst.',
                    ],
                },
                {
                    heading: 'Pool, Jacuzzi & Sauna',
                    paragraphs: [
                        'Pool, Jacuzzi und Sauna werden von Gästen aller drei Apartments gemeinsam genutzt und erfolgen auf eigene Gefahr. Kinder müssen in der Nähe des Pools stets von einem Erwachsenen beaufsichtigt werden.',
                        'Glasbehälter sind in Poolnähe nicht erlaubt. Bitte duschen Sie vor der Nutzung von Jacuzzi oder Sauna.',
                    ],
                },
                {
                    heading: 'Haustiere',
                    paragraphs: [
                        'Haustiere sind nur nach vorheriger schriftlicher Vereinbarung gestattet.',
                    ],
                },
                {
                    heading: 'Schäden & Sorgfaltspflicht',
                    paragraphs: [
                        'Gäste haften für Schäden, die über die normale Abnutzung hinausgehen und während ihres Aufenthalts verursacht werden. Bitte melden Sie Schäden oder Defekte so schnell wie möglich, damit wir uns darum kümmern können.',
                    ],
                },
                {
                    heading: 'Feiern & Veranstaltungen',
                    paragraphs: [
                        'Feiern, größere Zusammenkünfte oder kommerzielle Veranstaltungen sind ohne unsere vorherige schriftliche Zustimmung nicht gestattet.',
                    ],
                },
            ],
        },
        termsOfStay: {
            title: 'Aufenthaltsbedingungen',
            updated: 'Zuletzt aktualisiert: Juni 2026',
            sections: [
                {
                    heading: 'Buchung & Bestätigung',
                    paragraphs: [
                        'Eine Buchung ist bestätigt, sobald die Zahlungsanweisungen abgeschlossen sind und Sie eine Bestätigungs-E-Mail mit Ihrem Buchungscode erhalten haben. Bitte überprüfen Sie Namen, Daten und Apartment(s) auf Ihrer Bestätigung und informieren Sie uns umgehend über etwaige Abweichungen.',
                    ],
                },
                {
                    heading: 'Preise & Zahlung',
                    paragraphs: [
                        'Die Preise gelten pro Apartment und Nacht in ungarischen Forint (HUF) und beinhalten die auf unserer Website aufgeführten Annehmlichkeiten. Die akzeptierten Zahlungsmethoden werden beim Checkout angezeigt und können Banküberweisung oder Kartenzahlung umfassen.',
                        'Die vollständige Zahlung ist gemäß den Angaben beim Checkout fällig, sofern nicht schriftlich anders mit uns vereinbart.',
                    ],
                },
                {
                    heading: 'Richtigkeit der Angaben',
                    paragraphs: [
                        'Sie sind für die Angabe korrekter Kontakt- und Gästedaten verantwortlich. Wir haften nicht für Probleme, die aus fehlerhaften, bei der Buchung angegebenen Informationen entstehen.',
                    ],
                },
                {
                    heading: 'Haftung',
                    paragraphs: [
                        'Die Villa sowie Pool, Jacuzzi, Sauna und Außenanlagen werden auf eigene Gefahr des Gastes genutzt. Wir haften nicht für den Verlust oder die Beschädigung persönlicher Gegenstände, die auf das Grundstück gebracht werden, soweit gesetzlich nicht anders vorgeschrieben.',
                    ],
                },
                {
                    heading: 'Recht auf Verweigerung oder Beendigung des Aufenthalts',
                    paragraphs: [
                        'Wir behalten uns das Recht vor, den Zutritt zu verweigern oder einen Aufenthalt ohne Rückerstattung zu beenden, wenn die Hausordnung schwer oder wiederholt verletzt wird, etwa durch Sachschäden, Störung anderer Gäste oder unsicheres Verhalten.',
                    ],
                },
                {
                    heading: 'Höhere Gewalt',
                    paragraphs: [
                        'Sollte ein Aufenthalt aus Gründen, die außerhalb unserer angemessenen Kontrolle liegen, nicht stattfinden können, bieten wir einen alternativen Termin oder eine vollständige Rückerstattung an.',
                    ],
                },
                {
                    heading: 'Anwendbares Recht',
                    paragraphs: ['Diese Bedingungen unterliegen dem Recht Ungarns.'],
                },
            ],
        },
        cancellationPolicy: {
            title: 'Stornierungsrichtlinie',
            updated: 'Zuletzt aktualisiert: Juni 2026',
            sections: [
                {
                    heading: 'Kostenlose Stornierung',
                    paragraphs: [
                        'Sie können bis 7 Tage vor Ihrem Check-in-Datum kostenlos stornieren und erhalten eine vollständige Rückerstattung.',
                    ],
                },
                {
                    heading: 'Späte Stornierung',
                    paragraphs: [
                        'Bei Stornierungen innerhalb von 7 Tagen vor Check-in erhalten Sie 50% des Gesamtbetrags der Buchung zurück.',
                    ],
                },
                {
                    heading: 'Nichterscheinen & vorzeitige Abreise',
                    paragraphs: [
                        'Bei Nichterscheinen oder bei nicht genutzten Nächten nach vorzeitiger Abreise erfolgt keine Rückerstattung.',
                    ],
                },
                {
                    heading: 'So stornieren Sie',
                    paragraphs: [
                        'Bitte kontaktieren Sie uns zur Stornierung per E-Mail an vadasa-villa@gyorki.hu oder telefonisch unter Angabe Ihres Buchungscodes.',
                    ],
                },
                {
                    heading: 'Rückerstattungen',
                    paragraphs: [
                        'Berechtigte Rückerstattungen werden innerhalb von 14 Werktagen nach Bestätigung der Stornierung auf die ursprüngliche Zahlungsmethode zurückgebucht.',
                    ],
                },
            ],
        },
    },
};

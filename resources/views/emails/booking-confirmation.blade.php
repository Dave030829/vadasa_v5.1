@php
$tr = match($lang) {
    'en' => [
        'html_lang'         => 'en',
        'title'             => 'Booking confirmation',
        'header_title'      => 'Booking confirmed',
        'header_sub'        => 'Vadása Villa · Hungary',
        'code_label'        => 'Booking ID',
        'section_guest'     => 'Guest details',
        'lbl_name'          => 'Name',
        'lbl_email'         => 'E-mail',
        'lbl_phone'         => 'Phone number',
        'lbl_country'       => 'Country',
        'section_booking'   => 'Booking details',
        'lbl_apt'           => 'Apartment',
        'lbl_arrival'       => 'Arrival',
        'arrival_note'      => 'from 15:00',
        'lbl_checkout'      => 'Departure',
        'checkout_note'     => 'by 11:00',
        'lbl_nights'        => 'Nights',
        'night_suffix'      => fn($n) => $n === 1 ? '1 night' : "$n nights",
        'lbl_payment'       => 'Payment method',
        'pay_card'          => 'Bank card',
        'pay_transfer'      => 'Bank transfer',
        'lbl_discount'      => 'Discount',
        'lbl_total'         => 'Total',
        'section_transfer'  => 'Bank Transfer',
        'transfer_body'     => 'To confirm your booking please transfer the total amount to the bank account below. Include your booking ID in the reference field:',
        'transfer_hold'     => 'We will hold your reservation for <strong>72 hours</strong> pending receipt of payment.',
        'footer_thanks'     => 'Thank you for your booking! We will contact you soon.',
        'footer_question'   => 'Questions?',
        'date_format'       => 'Y. m. d.',
        'apt_name'          => fn($apt) => $apt->name_en ?? $apt->name,
    ],
    'de' => [
        'html_lang'         => 'de',
        'title'             => 'Buchungsbestätigung',
        'header_title'      => 'Buchung bestätigt',
        'header_sub'        => 'Vadása Villa · Ungarn',
        'code_label'        => 'Buchungs-ID',
        'section_guest'     => 'Gästedaten',
        'lbl_name'          => 'Name',
        'lbl_email'         => 'E-Mail',
        'lbl_phone'         => 'Telefonnummer',
        'lbl_country'       => 'Land',
        'section_booking'   => 'Buchungsdetails',
        'lbl_apt'           => 'Apartment',
        'lbl_arrival'       => 'Anreise',
        'arrival_note'      => 'ab 15:00 Uhr',
        'lbl_checkout'      => 'Abreise',
        'checkout_note'     => 'bis 11:00 Uhr',
        'lbl_nights'        => 'Nächte',
        'night_suffix'      => fn($n) => $n === 1 ? '1 Nacht' : "$n Nächte",
        'lbl_payment'       => 'Zahlungsmethode',
        'pay_card'          => 'Kreditkarte',
        'pay_transfer'      => 'Banküberweisung',
        'lbl_discount'      => 'Rabatt',
        'lbl_total'         => 'Gesamtbetrag',
        'section_transfer'  => 'Banküberweisung',
        'transfer_body'     => 'Bitte überweisen Sie den Gesamtbetrag auf das unten angegebene Konto, um Ihre Buchung zu bestätigen. Geben Sie im Verwendungszweck Ihre Buchungs-ID an:',
        'transfer_hold'     => 'Wir halten Ihre Reservierung <strong>72 Stunden</strong> lang bis zum Zahlungseingang vor.',
        'footer_thanks'     => 'Vielen Dank für Ihre Buchung! Wir melden uns bald bei Ihnen.',
        'footer_question'   => 'Fragen?',
        'date_format'       => 'Y. m. d.',
        'apt_name'          => fn($apt) => $apt->name_de ?? $apt->name,
    ],
    default => [
        'html_lang'         => 'hu',
        'title'             => 'Foglalás visszaigazolása',
        'header_title'      => 'Foglalás visszaigazolva',
        'header_sub'        => 'Vadása Villa · Magyarország',
        'code_label'        => 'Foglalási azonosító',
        'section_guest'     => 'Vendég adatai',
        'lbl_name'          => 'Név',
        'lbl_email'         => 'E-mail',
        'lbl_phone'         => 'Telefonszám',
        'lbl_country'       => 'Ország',
        'section_booking'   => 'Foglalás részletei',
        'lbl_apt'           => 'Apartman',
        'lbl_arrival'       => 'Érkezés',
        'arrival_note'      => '15:00 órától',
        'lbl_checkout'      => 'Távozás',
        'checkout_note'     => '11:00 óráig',
        'lbl_nights'        => 'Éjszakák száma',
        'night_suffix'      => fn($n) => "$n éj",
        'lbl_payment'       => 'Fizetési mód',
        'pay_card'          => 'Bankkártya',
        'pay_transfer'      => 'Banki átutalás',
        'lbl_discount'      => 'Kedvezmény',
        'lbl_total'         => 'Végösszeg',
        'section_transfer'  => 'Banki átutalás',
        'transfer_body'     => 'A foglalás megerősítéséhez kérjük, utalja át a végösszeget az alábbi bankszámlaszámra. A megjegyzés rovatban tüntesse fel a foglalási azonosítót:',
        'transfer_hold'     => 'A foglalást <strong>72 óráig</strong> tartjuk fenn az átutalás beérkezéséig.',
        'footer_thanks'     => 'Köszönjük a foglalást! Hamarosan felvesszük Önnel a kapcsolatot.',
        'footer_question'   => 'Kérdése van?',
        'date_format'       => 'Y. m. d.',
        'apt_name'          => fn($apt) => $apt->name,
    ],
};
@endphp
<!DOCTYPE html>
<html lang="{{ $tr['html_lang'] }}">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $tr['title'] }}</title>
</head>

<body
    style="margin:0;padding:0;background-color:#f0ebe0;font-family:Georgia,'Times New Roman',serif;color:#2c2416;-webkit-text-size-adjust:100%;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0ebe0;">
        <tr>
            <td align="center" style="padding:40px 16px;">

                <table width="580" cellpadding="0" cellspacing="0" border="0"
                    style="max-width:580px;width:100%;background-color:#faf7f2;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(44,36,22,.13);">

                    {{-- Header --}}
                    <tr>
                        <td style="background-color:#2c3e1e;padding:20px 48px 22px;text-align:center;">
                            <img src="{{ $message->embed(public_path('favicon.svg')) }}" alt="Vadása Villa"
                                width="140" height="140"
                                style="display:block;margin:0 auto 12px;" />
                            <p
                                style="margin:0 0 4px;color:#e8d8b0;font-size:20px;font-weight:normal;letter-spacing:.06em;">
                                {{ $tr['header_title'] }}</p>
                            <p
                                style="margin:0 0 12px;color:#a8c090;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-family:Arial,sans-serif;">
                                {{ $tr['header_sub'] }}</p>
                            <a href="https://www.google.com/maps/search/?api=1&query=Homoki+utca+11,+9934+Hegyhátszetjakab,+Hungary"
                                style="display:inline-block;font-family:Arial,sans-serif;font-size:11px;color:#a8c090;text-decoration:none;border:1px solid rgba(168,192,144,.35);border-radius:20px;padding:5px 14px;letter-spacing:.04em;">
                                📍 Homoki utca 11, 9934 Hegyhátszetjakab
                            </a>
                        </td>
                    </tr>

                    {{-- Confirmation code --}}
                    <tr>
                        <td style="padding:28px 48px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td
                                        style="background-color:#2c3e1e;border-radius:10px;padding:20px 24px;text-align:center;">
                                        <p
                                            style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:10px;color:#a8c090;text-transform:uppercase;letter-spacing:.16em;">
                                            {{ $tr['code_label'] }}</p>
                                        <p
                                            style="margin:0;font-family:'Courier New',Courier,monospace;font-size:26px;color:#e8d8b0;letter-spacing:.2em;font-weight:bold;">
                                            {{ $bookings->first()->confirmation_code }}</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    {{-- Divider --}}
                    <tr>
                        <td style="padding:0 48px;">
                            <div style="height:1px;background-color:#ede4d0;"></div>
                        </td>
                    </tr>

                    {{-- Guest details --}}
                    <tr>
                        <td style="padding:24px 48px 20px;">
                            <p
                                style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:#9a8a6a;">
                                {{ $tr['section_guest'] }}</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;width:50%;">
                                        {{ $tr['lbl_name'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->last_name }} {{ $guest->first_name }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_email'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->email }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_phone'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->phone_number }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_country'] }}</td>
                                    <td
                                        style="padding:9px 0;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->country }}</td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    {{-- Divider --}}
                    <tr>
                        <td style="padding:0 48px;">
                            <div style="height:1px;background-color:#ede4d0;"></div>
                        </td>
                    </tr>

                    {{-- Booking details --}}
                    <tr>
                        <td style="padding:24px 48px 20px;">
                            <p
                                style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:#9a8a6a;">
                                {{ $tr['section_booking'] }}</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                @foreach ($bookings as $booking)
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_apt'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $tr['apt_name']($booking->apartment) }}
                                        <span style="font-weight:400;color:#7a6a4a;">
                                            — {{ number_format($booking->total_price, 0, ',', ' ') }} Ft
                                        </span>
                                    </td>
                                </tr>
                                @endforeach
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_arrival'] }}<br>
                                        <span style="font-size:11px;color:#b0a080;">{{ $tr['arrival_note'] }}</span></td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $bookings->first()->arrival_date->format($tr['date_format']) }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_checkout'] }}<br>
                                        <span style="font-size:11px;color:#b0a080;">{{ $tr['checkout_note'] }}</span></td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $bookings->first()->checkout_date->format($tr['date_format']) }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_nights'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $tr['night_suffix']($bookings->first()->nights_stay) }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        {{ $tr['lbl_payment'] }}</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $bookings->first()->payment_method === 'card' ? $tr['pay_card'] : $tr['pay_transfer'] }}
                                    </td>
                                </tr>
                                @if ($promo)
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#4a7a3a;">
                                        {{ $tr['lbl_discount'] }}
                                        <span style="font-size:11px;opacity:.75;"> · {{ $promo->code }}</span></td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#4a7a3a;text-align:right;">
                                        −{{ $promo->label }}</td>
                                </tr>
                                @endif
                                <tr>
                                    <td colspan="2" style="padding:4px 0 0;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td
                                                    style="background-color:#f0ebe0;border-radius:8px;padding:12px 16px;">
                                                    <table width="100%" cellpadding="0" cellspacing="0"
                                                        border="0">
                                                        <tr>
                                                            <td
                                                                style="font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c3e1e;">
                                                                {{ $tr['lbl_total'] }}</td>
                                                            <td
                                                                style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#2c3e1e;text-align:right;">
                                                                {{ number_format($bookings->sum('total_price'), 0, ',', ' ') }}
                                                                Ft</td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    @if ($bookings->first()->payment_method === 'bank_transfer')
                        {{-- Divider --}}
                        <tr>
                            <td style="padding:0 48px;">
                                <div style="height:1px;background-color:#ede4d0;"></div>
                            </td>
                        </tr>

                        {{-- Bank transfer instructions --}}
                        <tr>
                            <td style="padding:24px 48px 28px;">
                                <p
                                    style="margin:0 0 12px;font-family:Arial,sans-serif;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:#9a8a6a;">
                                    {{ $tr['section_transfer'] }}</p>
                                <p
                                    style="margin:0 0 10px;font-family:Arial,sans-serif;font-size:13px;color:#5a4a2a;line-height:1.7;">
                                    {{ $tr['transfer_body'] }} <strong
                                        style="color:#2c3e1e;">{{ $bookings->first()->confirmation_code }}</strong></p>
                                <p
                                    style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#7a6a4a;line-height:1.6;">
                                    {!! $tr['transfer_hold'] !!}</p>
                            </td>
                        </tr>
                    @endif

                    {{-- Footer --}}
                    <tr>
                        <td style="background-color:#2c3e1e;padding:24px 48px;text-align:center;">
                            <p
                                style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:12px;color:#7a9870;line-height:1.7;">
                                {{ $tr['footer_thanks'] }}<br>{{ $tr['footer_question'] }} <a
                                    href="mailto:{{ config('mail.from.address') }}"
                                    style="color:#a8c090;text-decoration:none;">{{ config('mail.from.address') }}</a>
                            </p>
                            <p style="margin:0;font-family:Arial,sans-serif;font-size:11px;color:#4a6440;">Vadása Villa
                                &mdash; vadasa-villa.gyorki.hu</p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>

</html>

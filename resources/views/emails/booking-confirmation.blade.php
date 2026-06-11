<!DOCTYPE html>
<html lang="hu">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Foglalás visszaigazolása</title>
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
                                Foglalás visszaigazolva</p>
                            <p
                                style="margin:0 0 12px;color:#a8c090;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-family:Arial,sans-serif;">
                                Vadása Villa &nbsp;·&nbsp; Magyarország</p>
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
                                            Foglalási azonosító</p>
                                        <p
                                            style="margin:0;font-family:'Courier New',Courier,monospace;font-size:26px;color:#e8d8b0;letter-spacing:.2em;font-weight:bold;">
                                            {{ $booking->confirmation_code }}</p>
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
                                Vendég adatai</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;width:50%;">
                                        Név</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->last_name }} {{ $guest->first_name }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        E-mail</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->email }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Telefonszám</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $guest->phone_number }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Ország</td>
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
                                Foglalás részletei</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Apartman</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $booking->apartment->name }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Érkezés</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $booking->arrival_date->format('Y. m. d.') }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Távozás</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $booking->checkout_date->format('Y. m. d.') }}</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Éjszakák száma</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $booking->nights_stay }} éj</td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;color:#7a6a4a;">
                                        Fizetési mód</td>
                                    <td
                                        style="padding:9px 0;border-bottom:1px solid #f0e8d8;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#2c2416;text-align:right;">
                                        {{ $booking->payment_method === 'card' ? 'Bankkártya' : 'Banki átutalás' }}
                                    </td>
                                </tr>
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
                                                                Végösszeg</td>
                                                            <td
                                                                style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#2c3e1e;text-align:right;">
                                                                {{ number_format($booking->total_price, 0, ',', ' ') }}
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

                    @if ($booking->payment_method === 'bank_transfer')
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
                                    Banki átutalás</p>
                                <p
                                    style="margin:0 0 10px;font-family:Arial,sans-serif;font-size:13px;color:#5a4a2a;line-height:1.7;">
                                    A foglalás megerősítéséhez kérjük, utalja át a végösszeget az alábbi
                                    bankszámlaszámra. A megjegyzés rovatban tüntesse fel a foglalási azonosítót: <strong
                                        style="color:#2c3e1e;">{{ $booking->confirmation_code }}</strong></p>
                                <p
                                    style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#7a6a4a;line-height:1.6;">
                                    A foglalást <strong>72 óráig</strong> tartjuk fenn az átutalás beérkezéséig.</p>
                            </td>
                        </tr>
                    @endif

                    {{-- Footer --}}
                    <tr>
                        <td style="background-color:#2c3e1e;padding:24px 48px;text-align:center;">
                            <p
                                style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:12px;color:#7a9870;line-height:1.7;">
                                Köszönjük a foglalást! Hamarosan felvesszük Önnel a kapcsolatot.<br>Kérdése van? <a
                                    href="mailto:{{ config('mail.from.address') }}"
                                    style="color:#a8c090;text-decoration:none;">{{ config('mail.from.address') }}</a>
                            </p>
                            <p style="margin:0;font-family:Arial,sans-serif;font-size:11px;color:#4a6440;">Vadása Villa
                                &mdash; vadaszapartman.hu</p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>

</html>

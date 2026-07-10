<?php

namespace App\Http\Controllers;

use App\Mail\BookingConfirmation;
use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use App\Models\PromoCode;
use App\Models\Setting;
use App\Services\AvailabilityChecker;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class BookingController
{
    /** Minimum nights per stay — mirrors the policy shown on the booking page. */
    private const MIN_NIGHTS = 2;

    public function store(Request $request, AvailabilityChecker $availability): RedirectResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone_number' => ['required', 'string', 'max:50'],
            'country' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
            'apartment_ids' => ['required', 'array', 'min:1'],
            'apartment_ids.*' => ['integer', 'distinct', 'exists:apartments,id'],
            'arrival_date' => ['required', 'date', 'after_or_equal:today'],
            'checkout_date' => ['required', 'date', 'after:arrival_date'],
            'payment_method' => ['required', Rule::in(Setting::enabledPaymentMethods())],
            'promo_code' => ['nullable', 'string', 'max:32'],
            'lang' => ['nullable', 'string', Rule::in(['en', 'hu', 'de'])],
            'idempotency_key' => ['nullable', 'string', 'max:64'],
        ]);

        $lang = $validated['lang'] ?? 'hu';

        // Derive the stay length on the server — never trust a client-supplied
        // night count, it drives the price.
        $arrival = Carbon::parse($validated['arrival_date'])->startOfDay();
        $checkout = Carbon::parse($validated['checkout_date'])->startOfDay();
        $nights = $arrival->diffInDays($checkout);

        if ($nights < self::MIN_NIGHTS) {
            throw ValidationException::withMessages([
                'checkout_date' => $this->message($lang, 'minNights'),
            ]);
        }

        $aptIds = array_values($validated['apartment_ids']);
        $idempotencyKey = $validated['idempotency_key'] ?? null;

        // ── Idempotency ──────────────────────────────────────────────────
        // A double-click, retry, or back-and-resubmit must not create a second
        // booking. The first request stores its confirmation code; later
        // requests with the same key get that same code back. A lock closes
        // the window between two simultaneous submits of the same key.
        $lock = $idempotencyKey
            ? Cache::lock("booking:idem:lock:{$idempotencyKey}", 30)
            : null;

        if ($lock && ! $lock->get()) {
            $existing = Cache::get("booking:idem:{$idempotencyKey}");

            return $existing
                ? back()->with('confirmationCode', $existing)
                : back()->withErrors(['booking' => $this->message($lang, 'inFlight')]);
        }

        try {
            if ($idempotencyKey && ($existing = Cache::get("booking:idem:{$idempotencyKey}"))) {
                return back()->with('confirmationCode', $existing);
            }

            // Re-validate the promo code server-side so the discount can't be spoofed.
            $promo = null;
            if (! empty($validated['promo_code'])) {
                $promo = PromoCode::where('code', strtoupper($validated['promo_code']))
                    ->where('is_active', true)
                    ->first();
            }

            // ── Availability + creation, atomically ──────────────────────
            // Lock the apartment rows, re-check every requested apartment is
            // still free for the range, then write. Locking serialises two
            // simultaneous bookings for the same apartment so the second sees
            // the first and is rejected — no double booking is possible.
            $result = DB::transaction(function () use (
                $aptIds, $arrival, $checkout, $nights, $validated, $promo, $availability, $lang
            ): array {
                $apartments = Apartment::whereIn('id', $aptIds)
                    ->lockForUpdate()
                    ->get()
                    ->keyBy('id');

                foreach ($aptIds as $aptId) {
                    if (! $availability->isApartmentAvailable($aptId, $arrival, $checkout)) {
                        throw ValidationException::withMessages([
                            'booking' => $this->message($lang, 'unavailable'),
                        ]);
                    }
                }

                $guest = Guest::create([
                    'first_name' => $validated['first_name'],
                    'last_name' => $validated['last_name'],
                    'email' => $validated['email'],
                    'phone_number' => $validated['phone_number'],
                    'country' => $validated['country'],
                ]);

                $confirmationCode = $this->generateConfirmationCode();

                // Raw per-apartment subtotals before discount (price from DB).
                $rawTotals = collect($aptIds)->mapWithKeys(
                    fn ($id) => [$id => $apartments[$id]->price_per_night * $nights]
                );
                $rawGrandTotal = $rawTotals->sum();

                $totalDiscount = 0;
                if ($promo) {
                    $totalDiscount = $promo->type === 'pct'
                        ? (int) round($rawGrandTotal * $promo->value / 100)
                        : min($promo->value, $rawGrandTotal);
                }

                $bookings = collect();
                $distributed = 0;

                foreach ($aptIds as $index => $aptId) {
                    $apt = $apartments[$aptId];
                    $rawAptTotal = $rawTotals[$aptId];

                    // Distribute discount proportionally; last apartment absorbs rounding.
                    $aptDiscount = ($index < \count($aptIds) - 1)
                        ? (int) round($totalDiscount * $rawAptTotal / $rawGrandTotal)
                        : ($totalDiscount - $distributed);

                    $distributed += $aptDiscount;

                    $booking = Booking::create([
                        'guest_id' => $guest->id,
                        'confirmation_code' => $confirmationCode,
                        'apartment_id' => $aptId,
                        'arrival_date' => $arrival->toDateString(),
                        'checkout_date' => $checkout->toDateString(),
                        'nights_stay' => $nights,
                        'total_price' => max(0, $rawAptTotal - $aptDiscount),
                        'payment_method' => $validated['payment_method'],
                        'order_date' => now()->toDateString(),
                        'notes' => $validated['notes'] ?? null,
                    ]);

                    $booking->setRelation('apartment', $apt);
                    $bookings->push($booking);
                }

                return ['code' => $confirmationCode, 'bookings' => $bookings, 'guest' => $guest];
            });

            if ($idempotencyKey) {
                Cache::put("booking:idem:{$idempotencyKey}", $result['code'], now()->addMinutes(30));
            }
        } finally {
            $lock?->release();
        }

        /** @var Collection $bookings */
        $bookings = $result['bookings'];
        $guest = $result['guest'];

        // ── Confirmation email ───────────────────────────────────────────
        // Sent only after the transaction has committed, and never allowed to
        // fail the booking itself — a mail outage must not 500 a confirmed stay.
        try {
            Mail::to($guest->email)->send(new BookingConfirmation($bookings, $guest, $lang, $promo));
            Mail::to(config('mail.from.address'))->send(new BookingConfirmation($bookings, $guest, $lang, $promo));
        } catch (\Throwable $e) {
            Log::error('Booking confirmation email failed', [
                'confirmation_code' => $result['code'],
                'error' => $e->getMessage(),
            ]);
        }

        return back()->with('confirmationCode', $result['code']);
    }

    private function generateConfirmationCode(): string
    {
        $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        $max = strlen($chars) - 1;

        do {
            $part1 = '';
            $part2 = '';
            for ($i = 0; $i < 4; $i++) {
                $part1 .= $chars[random_int(0, $max)];
            }
            for ($i = 0; $i < 3; $i++) {
                $part2 .= $chars[random_int(0, $max)];
            }
            $code = "VV-{$part1}-{$part2}";
        } while (Booking::where('confirmation_code', $code)->exists());

        return $code;
    }

    /**
     * Localised guest-facing messages for the booking flow.
     */
    private function message(string $lang, string $key): string
    {
        $messages = [
            'unavailable' => [
                'en' => 'Sorry — one of the selected apartments was just booked for these dates. Please pick another date or apartment.',
                'de' => 'Leider wurde eines der gewählten Apartments soeben für diese Daten gebucht. Bitte wählen Sie ein anderes Datum oder Apartment.',
                'hu' => 'Sajnáljuk — az egyik kiválasztott apartmant épp most lefoglalták ezekre a dátumokra. Kérjük, válasszon másik időpontot vagy apartmant.',
            ],
            'minNights' => [
                'en' => 'A minimum stay of '.self::MIN_NIGHTS.' nights is required.',
                'de' => 'Ein Mindestaufenthalt von '.self::MIN_NIGHTS.' Nächten ist erforderlich.',
                'hu' => 'Legalább '.self::MIN_NIGHTS.' éjszakás tartózkodás szükséges.',
            ],
            'inFlight' => [
                'en' => 'This booking is already being processed. Please wait a moment.',
                'de' => 'Diese Buchung wird bereits verarbeitet. Bitte warten Sie einen Moment.',
                'hu' => 'Ezt a foglalást már feldolgozzuk. Kérjük, várjon egy pillanatot.',
            ],
        ];

        return $messages[$key][$lang] ?? $messages[$key]['hu'];
    }
}

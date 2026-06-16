<?php

namespace App\Http\Controllers;

use App\Mail\BookingConfirmation;
use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use App\Models\PromoCode;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;

class BookingController
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone_number' => ['required', 'string', 'max:50'],
            'country' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
            'apartment_ids' => ['required', 'array', 'min:1'],
            'apartment_ids.*' => ['integer', 'exists:apartments,id'],
            'arrival_date' => ['required', 'date'],
            'checkout_date' => ['required', 'date', 'after:arrival_date'],
            'nights_stay' => ['required', 'integer', 'min:1'],
            'total_price' => ['required', 'integer', 'min:1'],
            'payment_method' => ['required', Rule::in(Setting::enabledPaymentMethods())],
            'promo_code' => ['nullable', 'string', 'max:32'],
            'lang' => ['nullable', 'string', Rule::in(['en', 'hu', 'de'])],
        ]);

        $lang = $validated['lang'] ?? 'hu';

        // Re-validate promo code server-side so the discount cannot be spoofed.
        $promo = null;
        if (! empty($validated['promo_code'])) {
            $promo = PromoCode::where('code', strtoupper($validated['promo_code']))
                ->where('is_active', true)
                ->first();
        }

        $guest = Guest::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'phone_number' => $validated['phone_number'],
            'country' => $validated['country'],
        ]);

        $confirmationCode = $this->generateConfirmationCode();

        $apartments = Apartment::whereIn('id', $validated['apartment_ids'])
            ->get()
            ->keyBy('id');

        // Raw per-apartment subtotals before discount.
        $rawTotals = collect($validated['apartment_ids'])->mapWithKeys(
            fn ($id) => [$id => $apartments[$id]->price_per_night * $validated['nights_stay']]
        );
        $rawGrandTotal = $rawTotals->sum();

        // Calculate the total discount amount once.
        $totalDiscount = 0;
        if ($promo) {
            $totalDiscount = $promo->type === 'pct'
                ? (int) round($rawGrandTotal * $promo->value / 100)
                : min($promo->value, $rawGrandTotal);
        }

        $bookings = collect();
        $aptIds = $validated['apartment_ids'];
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
                'arrival_date' => $validated['arrival_date'],
                'checkout_date' => $validated['checkout_date'],
                'nights_stay' => $validated['nights_stay'],
                'total_price' => max(0, $rawAptTotal - $aptDiscount),
                'payment_method' => $validated['payment_method'],
                'order_date' => now()->toDateString(),
                'notes' => $validated['notes'] ?? null,
            ]);

            $booking->setRelation('apartment', $apt);
            $bookings->push($booking);
        }

        Mail::to($guest->email)->send(new BookingConfirmation($bookings, $guest, $lang, $promo));
        Mail::to(config('mail.from.address'))->send(new BookingConfirmation($bookings, $guest, $lang, $promo));

        return back()->with('confirmationCode', $confirmationCode);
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
}

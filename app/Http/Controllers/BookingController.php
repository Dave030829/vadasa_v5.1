<?php

namespace App\Http\Controllers;

use App\Mail\BookingConfirmation;
use App\Models\Booking;
use App\Models\Guest;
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
            'apartment_id' => ['required', 'integer', 'exists:apartments,id'],
            'arrival_date' => ['required', 'date'],
            'checkout_date' => ['required', 'date', 'after:arrival_date'],
            'nights_stay' => ['required', 'integer', 'min:1'],
            'total_price' => ['required', 'integer', 'min:1'],
            'payment_method' => ['required', Rule::in(Setting::enabledPaymentMethods())],
        ]);

        $guest = Guest::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'phone_number' => $validated['phone_number'],
            'country' => $validated['country'],
        ]);

        $confirmationCode = $this->generateConfirmationCode();

        $booking = Booking::create([
            'guest_id' => $guest->id,
            'confirmation_code' => $confirmationCode,
            'apartment_id' => $validated['apartment_id'],
            'arrival_date' => $validated['arrival_date'],
            'checkout_date' => $validated['checkout_date'],
            'nights_stay' => $validated['nights_stay'],
            'total_price' => $validated['total_price'],
            'payment_method' => $validated['payment_method'],
            'order_date' => now()->toDateString(),
            'notes' => $validated['notes'] ?? null,
        ]);

        $booking->load('apartment');

        Mail::to($guest->email)->send(new BookingConfirmation($booking, $guest));
        Mail::to(config('mail.from.address'))->send(new BookingConfirmation($booking, $guest));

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

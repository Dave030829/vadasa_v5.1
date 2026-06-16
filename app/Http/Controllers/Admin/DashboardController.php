<?php

namespace App\Http\Controllers\Admin;

use App\Models\Apartment;
use App\Models\BlockedPeriod;
use App\Models\Booking;
use App\Models\Guest;
use App\Models\PromoCode;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name', 'name_en', 'name_de', 'slug', 'price_per_night']),
            'blockedPeriods' => BlockedPeriod::with('apartment')
                ->orderBy('start_date')
                ->get()
                ->map(fn (BlockedPeriod $bp) => [
                    'id' => $bp->id,
                    'apartment_id' => $bp->apartment_id,
                    'apartment_name' => $bp->apartment->name,
                    'start_date' => $bp->start_date->format('Y-m-d'),
                    'end_date' => $bp->end_date->format('Y-m-d'),
                    'note' => $bp->note,
                ]),
            'paymentSettings' => [
                'bank_transfer' => Setting::get('payment_bank_transfer_enabled', 'true') === 'true',
                'card' => Setting::get('payment_card_enabled', 'false') === 'true',
            ],
            'promoCodes' => PromoCode::orderByDesc('created_at')->get(['id', 'code', 'type', 'value', 'label', 'is_active']),
            'bookings' => Booking::with('guest', 'apartment')
                ->orderByDesc('created_at')
                ->get()
                ->map(fn (Booking $b) => [
                    'id' => $b->id,
                    'confirmation_code' => $b->confirmation_code,
                    'arrival_date' => $b->arrival_date->format('Y-m-d'),
                    'checkout_date' => $b->checkout_date->format('Y-m-d'),
                    'nights_stay' => $b->nights_stay,
                    'total_price' => $b->total_price,
                    'payment_method' => $b->payment_method,
                    'order_date' => $b->order_date->format('Y-m-d'),
                    'notes' => $b->notes,
                    'created_at' => $b->created_at->format('Y-m-d H:i:s'),
                    'apartment' => ['name' => $b->apartment->name],
                    'guest' => [
                        'first_name' => $b->guest->first_name,
                        'last_name' => $b->guest->last_name,
                        'email' => $b->guest->email,
                        'phone_number' => $b->guest->phone_number,
                        'country' => $b->guest->country,
                    ],
                ]),
        ]);
    }

    public function updatePrice(Request $request, Apartment $apartment): RedirectResponse
    {
        $validated = $request->validate([
            'price_per_night' => ['required', 'integer', 'min:1', 'max:99999'],
        ]);

        $apartment->update($validated);

        return back()->with('success', "A(z) \"{$apartment->name}\" ára frissítve.");
    }

    public function updateName(Request $request, Apartment $apartment): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'name_en' => ['required', 'string', 'max:100'],
            'name_de' => ['required', 'string', 'max:100'],
        ]);

        $apartment->update($validated);

        return back()->with('success', 'Apartman nevek frissítve.');
    }

    public function blockDates(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'apartment_id' => ['required', 'integer', 'exists:apartments,id'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'note' => ['nullable', 'string', 'max:200'],
        ]);

        BlockedPeriod::create($validated);

        return back()->with('success', 'Dátumok zárolva.');
    }

    public function unblockDates(BlockedPeriod $blockedPeriod): RedirectResponse
    {
        $blockedPeriod->delete();

        return back()->with('success', 'Zárolás feloldva.');
    }

    public function destroyBooking(Booking $booking): RedirectResponse
    {
        $guestId = $booking->guest_id;
        $booking->delete();

        $guest = Guest::find($guestId);
        if ($guest && $guest->bookings()->count() === 0) {
            $guest->delete();
        }

        return back()->with('success', 'Foglalás törölve.');
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Models\Apartment;
use App\Models\BlockedPeriod;
use App\Models\Booking;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CalendarController
{
    public function index(): Response
    {
        return Inertia::render('admin/calendar', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name']),
            'bookings' => Booking::with('guest', 'apartment')
                ->orderBy('arrival_date')
                ->get()
                ->map(fn (Booking $b) => [
                    'id' => $b->id,
                    'confirmation_code' => $b->confirmation_code,
                    'arrival_date' => $b->arrival_date->format('Y-m-d'),
                    'checkout_date' => $b->checkout_date->format('Y-m-d'),
                    'nights_stay' => $b->nights_stay,
                    'total_price' => $b->total_price,
                    'payment_method' => $b->payment_method,
                    'apartment' => ['name' => $b->apartment->name],
                    'guest' => [
                        'first_name' => $b->guest->first_name,
                        'last_name' => $b->guest->last_name,
                        'email' => $b->guest->email,
                        'phone_number' => $b->guest->phone_number,
                        'country' => $b->guest->country,
                    ],
                ]),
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
        ]);
    }

    public function blockDates(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'apartment_ids' => ['required', 'array', 'min:1'],
            'apartment_ids.*' => ['integer', 'distinct', 'exists:apartments,id'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'note' => ['nullable', 'string', 'max:200'],
        ]);

        foreach ($validated['apartment_ids'] as $apartmentId) {
            BlockedPeriod::create([
                'apartment_id' => $apartmentId,
                'start_date' => $validated['start_date'],
                'end_date' => $validated['end_date'],
                'note' => $validated['note'] ?? null,
            ]);
        }

        return back()->with('success', 'Dátumok zárolva.');
    }

    public function unblockDates(BlockedPeriod $blockedPeriod): RedirectResponse
    {
        $blockedPeriod->delete();

        return back()->with('success', 'Zárolás feloldva.');
    }
}

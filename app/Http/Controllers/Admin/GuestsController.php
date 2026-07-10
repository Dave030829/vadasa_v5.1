<?php

namespace App\Http\Controllers\Admin;

use App\Models\Booking;
use Inertia\Inertia;
use Inertia\Response;

class GuestsController
{
    public function index(): Response
    {
        $guests = Booking::with('guest')
            ->get()
            ->groupBy(fn (Booking $booking) => $booking->guest->email)
            ->map(function ($bookings) {
                $latest = $bookings->sortByDesc('arrival_date')->first();

                return [
                    'email' => $latest->guest->email,
                    'first_name' => $latest->guest->first_name,
                    'last_name' => $latest->guest->last_name,
                    'phone_number' => $latest->guest->phone_number,
                    'country' => $latest->guest->country,
                    'booking_count' => $bookings->count(),
                    'total_spent' => $bookings->sum('total_price'),
                    'last_arrival_date' => $latest->arrival_date->format('Y-m-d'),
                ];
            })
            ->sortBy([
                ['booking_count', 'desc'],
                ['last_arrival_date', 'desc'],
            ])
            ->values();

        return Inertia::render('admin/guests', [
            'guests' => $guests,
        ]);
    }
}

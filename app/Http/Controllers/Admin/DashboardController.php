<?php

namespace App\Http\Controllers\Admin;

use App\Models\Booking;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController
{
    private const PAYMENT_DEADLINE_HOURS = 72;

    public function index(): Response
    {
        $today = Carbon::today();

        $bookings = Booking::query()->get([
            'id', 'arrival_date', 'checkout_date', 'nights_stay',
            'total_price', 'payment_status', 'created_at',
        ]);

        $paidBookings = $bookings->where('payment_status', 'paid');
        $pendingBookings = $bookings->where('payment_status', 'pending');
        $paymentDeadline = now()->subHours(self::PAYMENT_DEADLINE_HOURS);

        $months = collect(range(11, 0))
            ->map(fn (int $i) => Carbon::today()->subMonths($i)->format('Y-m'));

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'total' => $bookings->count(),
                'upcoming' => $bookings->filter(fn (Booking $b) => $b->arrival_date->greaterThan($today))->count(),
                'active' => $bookings->filter(
                    fn (Booking $b) => $b->arrival_date->lessThanOrEqualTo($today) && $b->checkout_date->greaterThan($today)
                )->count(),
            ],
            'revenueHuf' => (int) $paidBookings->sum('total_price'),
            'pendingPayments' => [
                'count' => $pendingBookings->count(),
                'expiredCount' => $pendingBookings->filter(
                    fn (Booking $b) => $b->created_at->lessThan($paymentDeadline)
                )->count(),
            ],
            'monthlyRevenue' => $months->map(fn (string $month) => [
                'month' => $month,
                'amount' => (int) $paidBookings
                    ->filter(fn (Booking $b) => $b->arrival_date->format('Y-m') === $month)
                    ->sum('total_price'),
            ])->values(),
            'monthlyNights' => $months->map(fn (string $month) => [
                'month' => $month,
                'nights' => (int) $bookings
                    ->filter(fn (Booking $b) => $b->arrival_date->format('Y-m') === $month)
                    ->sum('nights_stay'),
            ])->values(),
            'upcomingArrivals' => Booking::with('guest', 'apartment')
                ->where('arrival_date', '>=', $today->toDateString())
                ->orderBy('arrival_date')
                ->limit(6)
                ->get()
                ->map(fn (Booking $b) => [
                    'id' => $b->id,
                    'confirmation_code' => $b->confirmation_code,
                    'arrival_date' => $b->arrival_date->format('Y-m-d'),
                    'checkout_date' => $b->checkout_date->format('Y-m-d'),
                    'nights_stay' => $b->nights_stay,
                    'apartment_name' => $b->apartment->name,
                    'guest_name' => "{$b->guest->last_name} {$b->guest->first_name}",
                ]),
        ]);
    }
}

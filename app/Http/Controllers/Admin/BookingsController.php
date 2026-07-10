<?php

namespace App\Http\Controllers\Admin;

use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BookingsController
{
    public function index(): Response
    {
        return Inertia::render('admin/bookings', [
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
                    'payment_status' => $b->payment_status,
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

    public function updatePaymentStatus(Request $request, Booking $booking): RedirectResponse
    {
        $validated = $request->validate([
            'payment_status' => ['required', Rule::in(['pending', 'paid', 'refunded'])],
        ]);

        $booking->update($validated);

        return back()->with('success', 'Fizetési státusz frissítve.');
    }

    public function export(): StreamedResponse
    {
        $bookings = Booking::with('guest', 'apartment')
            ->orderByDesc('created_at')
            ->get();

        return response()->streamDownload(function () use ($bookings): void {
            $handle = fopen('php://output', 'w');

            fputcsv($handle, [
                'Visszaigazolás', 'Vendég', 'E-mail', 'Telefon', 'Ország',
                'Apartman', 'Érkezés', 'Távozás', 'Éjszakák', 'Összeg (Ft)',
                'Fizetési mód', 'Fizetési státusz', 'Foglalás dátuma', 'Megjegyzés',
            ]);

            foreach ($bookings as $b) {
                fputcsv($handle, [
                    $b->confirmation_code,
                    "{$b->guest->last_name} {$b->guest->first_name}",
                    $b->guest->email,
                    $b->guest->phone_number,
                    $b->guest->country,
                    $b->apartment->name,
                    $b->arrival_date->format('Y-m-d'),
                    $b->checkout_date->format('Y-m-d'),
                    $b->nights_stay,
                    $b->total_price,
                    $b->payment_method,
                    $b->payment_status,
                    $b->order_date->format('Y-m-d'),
                    $b->notes,
                ]);
            }

            fclose($handle);
        }, 'foglalasok_'.now()->format('Y-m-d').'.csv', [
            'Content-Type' => 'text/csv',
        ]);
    }

    public function destroy(Booking $booking): RedirectResponse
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

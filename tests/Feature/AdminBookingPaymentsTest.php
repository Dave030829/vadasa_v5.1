<?php

use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

test('marking a booking paid includes it in revenue, refunding it excludes it again', function () {
    loginAsAdmin();

    $apartment = Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 100000,
    ]);
    $guest = Guest::factory()->create();

    $booking = Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => 'VV-PAY0-111',
        'apartment_id' => $apartment->id,
        'arrival_date' => Carbon::today()->addDays(5)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(7)->toDateString(),
        'nights_stay' => 2,
        'total_price' => 100000,
        'payment_method' => 'bank_transfer',
        'order_date' => Carbon::today()->toDateString(),
    ]);

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('revenueHuf', 0)->etc());

    $this->patch(route('admin.bookings.updatePaymentStatus', $booking), ['payment_status' => 'paid'])
        ->assertRedirect();

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('revenueHuf', 100000)->etc());

    $this->patch(route('admin.bookings.updatePaymentStatus', $booking), ['payment_status' => 'refunded'])
        ->assertRedirect();

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('revenueHuf', 0)->etc());
});

test('pending bookings past the 72h deadline are counted as expired', function () {
    loginAsAdmin();

    $apartment = Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 100000,
    ]);
    $guest = Guest::factory()->create();

    Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => 'VV-FRSH-111',
        'apartment_id' => $apartment->id,
        'arrival_date' => Carbon::today()->addDays(5)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(7)->toDateString(),
        'nights_stay' => 2,
        'total_price' => 100000,
        'payment_method' => 'bank_transfer',
        'order_date' => Carbon::today()->toDateString(),
    ]);

    $expired = Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => 'VV-EXPR-111',
        'apartment_id' => $apartment->id,
        'arrival_date' => Carbon::today()->addDays(5)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(7)->toDateString(),
        'nights_stay' => 2,
        'total_price' => 100000,
        'payment_method' => 'bank_transfer',
        'order_date' => Carbon::today()->toDateString(),
    ]);
    $expired->forceFill(['created_at' => now()->subHours(80)])->save();

    $this->get(route('admin.dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('pendingPayments.count', 2)
            ->where('pendingPayments.expiredCount', 1)
            ->etc()
        );
});

test('CSV export streams all bookings including a known confirmation code', function () {
    loginAsAdmin();

    $apartment = Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 100000,
    ]);
    $guest = Guest::factory()->create(['email' => 'export-test@example.com']);

    Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => 'VV-EXPT-111',
        'apartment_id' => $apartment->id,
        'arrival_date' => Carbon::today()->addDays(5)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(7)->toDateString(),
        'nights_stay' => 2,
        'total_price' => 100000,
        'payment_method' => 'bank_transfer',
        'order_date' => Carbon::today()->toDateString(),
    ]);

    $response = $this->get(route('admin.bookings.export'));

    $response->assertOk();
    expect($response->headers->get('Content-Type'))->toContain('text/csv');
    expect($response->streamedContent())
        ->toContain('VV-EXPT-111')
        ->toContain('export-test@example.com');
});

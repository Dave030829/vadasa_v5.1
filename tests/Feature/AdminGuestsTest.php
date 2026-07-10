<?php

use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

test('repeat guests are counted by email even though each booking creates its own guest row', function () {
    loginAsAdmin();

    $apartment = Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 50000,
    ]);

    // The checkout flow creates a new Guest row on every booking, so the same
    // person ends up with two different Guest records that share an email.
    $repeatGuestFirstVisit = Guest::factory()->create(['email' => 'zsofia@example.com']);
    $repeatGuestSecondVisit = Guest::factory()->create(['email' => 'zsofia@example.com']);
    $oneTimeGuest = Guest::factory()->create(['email' => 'bela@example.com']);

    foreach ([
        [$repeatGuestFirstVisit, 50000],
        [$repeatGuestFirstVisit, 60000],
        [$repeatGuestSecondVisit, 70000],
    ] as $i => [$guest, $price]) {
        Booking::create([
            'guest_id' => $guest->id,
            'confirmation_code' => "VV-ZSOF-{$i}11",
            'apartment_id' => $apartment->id,
            'arrival_date' => Carbon::today()->addDays($i + 1)->toDateString(),
            'checkout_date' => Carbon::today()->addDays($i + 3)->toDateString(),
            'nights_stay' => 2,
            'total_price' => $price,
            'payment_method' => 'bank_transfer',
            'order_date' => Carbon::today()->toDateString(),
        ]);
    }

    Booking::create([
        'guest_id' => $oneTimeGuest->id,
        'confirmation_code' => 'VV-BELA-111',
        'apartment_id' => $apartment->id,
        'arrival_date' => Carbon::today()->addDays(10)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(12)->toDateString(),
        'nights_stay' => 2,
        'total_price' => 40000,
        'payment_method' => 'card',
        'order_date' => Carbon::today()->toDateString(),
    ]);

    // Zsofia booked 3 times across two Guest rows (150000+... = 180000);
    // Béla booked once. The list must dedupe by email, not by guest_id.
    $this->get(route('admin.guests.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/guests')
            ->has('guests', 2)
            ->where('guests.0.email', 'zsofia@example.com')
            ->where('guests.0.booking_count', 3)
            ->where('guests.0.total_spent', 180000)
            ->where('guests.1.email', 'bela@example.com')
            ->where('guests.1.booking_count', 1)
            ->where('guests.1.total_spent', 40000)
            ->etc()
        );
});

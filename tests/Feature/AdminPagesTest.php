<?php

use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

test('unauthenticated visitors are redirected to login from every admin page', function () {
    $this->get(route('admin.dashboard'))->assertRedirect(route('admin.login'));
    $this->get(route('admin.calendar'))->assertRedirect(route('admin.login'));
    $this->get(route('admin.bookings.index'))->assertRedirect(route('admin.login'));
    $this->get(route('admin.guests.index'))->assertRedirect(route('admin.login'));
    $this->get(route('admin.settings.index'))->assertRedirect(route('admin.login'));
});

test('the overview page sums booking revenue numerically instead of concatenating it', function () {
    loginAsAdmin();

    $apartment = Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 70000,
    ]);
    $guest = Guest::factory()->create();

    foreach ([91200, 210000, 195000] as $i => $price) {
        Booking::create([
            'guest_id' => $guest->id,
            'confirmation_code' => "VV-AAAA-{$i}11",
            'apartment_id' => $apartment->id,
            'arrival_date' => Carbon::today()->addDays(5)->toDateString(),
            'checkout_date' => Carbon::today()->addDays(7)->toDateString(),
            'nights_stay' => 2,
            'total_price' => $price,
            'payment_method' => 'bank_transfer',
            'payment_status' => 'paid',
            'order_date' => Carbon::today()->toDateString(),
        ]);
    }

    // 91200 + 210000 + 195000 = 496200 — must be a real sum, not the
    // string-concatenated "091200210000195000" this regression-tests.
    // (revenueHuf only counts paid bookings, hence payment_status above.)
    $this->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dashboard')
            ->where('revenueHuf', 496200)
            ->where('stats.total', 3)
            ->etc()
        );
});

test('the calendar, bookings, guests, and settings pages render for an admin', function () {
    loginAsAdmin();
    Apartment::create([
        'name' => 'Fő Apartman',
        'slug' => 'fo-apartman',
        'price_per_night' => 70000,
    ]);

    $this->get(route('admin.calendar'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/calendar')->etc());

    $this->get(route('admin.bookings.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/bookings')->etc());

    $this->get(route('admin.guests.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/guests')->etc());

    $this->get(route('admin.settings.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/settings')->etc());
});

<?php

use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use Inertia\Testing\AssertableInertia as Assert;

function seedApartments(): void
{
    Apartment::create(['name' => 'Apt 1', 'slug' => 'apt-1', 'price_per_night' => 70000]);
    Apartment::create(['name' => 'Apt 2', 'slug' => 'apt-2', 'price_per_night' => 65000]);
    Apartment::create(['name' => 'Apt 3', 'slug' => 'apt-3', 'price_per_night' => 80000]);
}

function createBookingForApartment(Apartment $apartment, string $arrival, string $checkout, string $confirmationCode): void
{
    $guest = Guest::factory()->create();

    Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => $confirmationCode,
        'apartment_id' => $apartment->id,
        'arrival_date' => $arrival,
        'checkout_date' => $checkout,
        'nights_stay' => 5,
        'total_price' => 350000,
        'payment_method' => 'card',
        'order_date' => '2026-06-01',
        'notes' => null,
    ]);
}

test('book page exposes booked dates for each apartment and excludes checkout day', function () {
    seedApartments();

    $apartmentOne = Apartment::findOrFail(1);
    $apartmentTwo = Apartment::findOrFail(2);

    createBookingForApartment($apartmentOne, '2026-06-08', '2026-06-13', 'VV-AAAA-BBB');
    createBookingForApartment($apartmentTwo, '2026-06-10', '2026-06-12', 'VV-CCCC-DDD');

    $response = $this->get(route('book'));

    $response->assertOk()->assertInertia(
        fn (Assert $page) => $page
            ->component('book')
            ->where('bookedDates.1', [
                '2026-06-08',
                '2026-06-09',
                '2026-06-10',
                '2026-06-11',
                '2026-06-12',
            ])
            ->where('bookedDates.2', [
                '2026-06-10',
                '2026-06-11',
            ])
            ->where('bookedDates.3', [])
    );
});

test('book page de-duplicates booked dates coming from overlapping bookings', function () {
    seedApartments();

    $apartmentOne = Apartment::findOrFail(1);

    createBookingForApartment($apartmentOne, '2026-06-08', '2026-06-13', 'VV-EEEE-FFF');
    createBookingForApartment($apartmentOne, '2026-06-12', '2026-06-15', 'VV-GGGG-HHH');

    $response = $this->get(route('book'));

    $response->assertOk()->assertInertia(
        fn (Assert $page) => $page
            ->component('book')
            ->where('bookedDates.1', [
                '2026-06-08',
                '2026-06-09',
                '2026-06-10',
                '2026-06-11',
                '2026-06-12',
                '2026-06-13',
                '2026-06-14',
            ])
    );
});

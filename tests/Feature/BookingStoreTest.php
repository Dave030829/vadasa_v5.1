<?php

use App\Mail\BookingConfirmation;
use App\Models\Apartment;
use App\Models\BlockedPeriod;
use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;

function seedBookingApartments(): void
{
    Apartment::create(['name' => 'Apt 1', 'slug' => 'apt-1', 'price_per_night' => 70000]);
    Apartment::create(['name' => 'Apt 2', 'slug' => 'apt-2', 'price_per_night' => 65000]);
    Apartment::create(['name' => 'Apt 3', 'slug' => 'apt-3', 'price_per_night' => 80000]);
}

/**
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function bookingPayload(array $overrides = []): array
{
    return array_merge([
        'first_name' => 'Anna',
        'last_name' => 'Kovács',
        'email' => 'anna@example.com',
        'phone_number' => '+36301234567',
        'country' => 'HU',
        'apartment_ids' => [1],
        'arrival_date' => Carbon::today()->addDays(10)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(14)->toDateString(),
        'payment_method' => 'bank_transfer',
        'lang' => 'hu',
    ], $overrides);
}

beforeEach(function () {
    Mail::fake();
    seedBookingApartments();
});

test('a valid booking is created and a confirmation code is flashed', function () {
    $response = $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload());

    $response->assertRedirect(route('checkout'));
    $response->assertSessionHas('confirmationCode');

    expect(Booking::count())->toBe(1);
    $booking = Booking::first();
    expect($booking->nights_stay)->toBe(4);
    // 70000 × 4 nights — price comes from the DB, not the client.
    expect($booking->total_price)->toBe(280000);

    Mail::assertSent(BookingConfirmation::class);
});

test('a clashing booking for the same apartment and overlapping dates is rejected', function () {
    $guest = Guest::factory()->create();
    Booking::create([
        'guest_id' => $guest->id,
        'confirmation_code' => 'VV-AAAA-BBB',
        'apartment_id' => 1,
        'arrival_date' => Carbon::today()->addDays(10)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(15)->toDateString(),
        'nights_stay' => 5,
        'total_price' => 350000,
        'payment_method' => 'bank_transfer',
        'order_date' => Carbon::today()->toDateString(),
    ]);

    $response = $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload([
        'arrival_date' => Carbon::today()->addDays(12)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(14)->toDateString(),
    ]));

    $response->assertSessionHasErrors('booking');
    // No second booking row was written.
    expect(Booking::count())->toBe(1);
});

test('a booking that touches a blocked period is rejected', function () {
    BlockedPeriod::create([
        'apartment_id' => 1,
        'start_date' => Carbon::today()->addDays(11)->toDateString(),
        'end_date' => Carbon::today()->addDays(13)->toDateString(),
    ]);

    $response = $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload());

    $response->assertSessionHasErrors('booking');
    expect(Booking::count())->toBe(0);
});

test('a stay in the past is rejected', function () {
    $response = $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload([
        'arrival_date' => Carbon::today()->subDays(2)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(2)->toDateString(),
    ]));

    $response->assertSessionHasErrors('arrival_date');
    expect(Booking::count())->toBe(0);
});

test('a stay shorter than the minimum is rejected', function () {
    $response = $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload([
        'arrival_date' => Carbon::today()->addDays(10)->toDateString(),
        'checkout_date' => Carbon::today()->addDays(11)->toDateString(),
    ]));

    $response->assertSessionHasErrors('checkout_date');
    expect(Booking::count())->toBe(0);
});

test('re-submitting with the same idempotency key does not create a second booking', function () {
    $payload = bookingPayload(['idempotency_key' => 'fixed-key-123']);

    $first = $this->from(route('checkout'))->post(route('checkout.store'), $payload);
    $code = session('confirmationCode');
    expect($code)->not->toBeNull();
    expect(Booking::count())->toBe(1);

    $second = $this->from(route('checkout'))->post(route('checkout.store'), $payload);
    $second->assertSessionHas('confirmationCode', $code);
    // Still exactly one booking — the retry was absorbed.
    expect(Booking::count())->toBe(1);
});

test('the charged total is derived from the server, not the client', function () {
    $this->from(route('checkout'))->post(route('checkout.store'), bookingPayload([
        'apartment_ids' => [1, 3],
        'total_price' => 1, // attempt to underpay — must be ignored
        'nights_stay' => 1, // lie about nights — must be ignored
    ]));

    expect(Booking::count())->toBe(2);
    // (70000 + 80000) × 4 nights = 600000 total across the two rows.
    expect((int) Booking::sum('total_price'))->toBe(600000);
});

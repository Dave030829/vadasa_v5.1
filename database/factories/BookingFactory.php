<?php

namespace Database\Factories;

use App\Models\Apartment;
use App\Models\Booking;
use App\Models\Guest;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Booking>
 */
class BookingFactory extends Factory
{
    public function definition(): array
    {
        $arrival = fake()->dateTimeBetween('-6 months', '+6 months');
        $nights = fake()->numberBetween(2, 14);
        $checkout = (clone $arrival)->modify("+{$nights} days");
        $apartment = Apartment::inRandomOrder()->first();

        return [
            'guest_id' => Guest::factory(),
            'apartment_id' => $apartment?->id ?? Apartment::factory(),
            'arrival_date' => $arrival,
            'checkout_date' => $checkout,
            'nights_stay' => $nights,
            'total_price' => ($apartment?->price_per_night ?? 50000) * $nights,
            'payment_method' => fake()->randomElement(['card', 'bank_transfer', 'cash']),
            'order_date' => fake()->dateTimeBetween('-1 year', $arrival),
            'notes' => fake()->optional(0.3)->sentence(),
        ];
    }
}

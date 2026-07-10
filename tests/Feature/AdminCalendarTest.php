<?php

use App\Models\Apartment;
use App\Models\BlockedPeriod;
use Illuminate\Support\Carbon;

test('blocking dates for multiple apartments at once creates one blocked period per apartment', function () {
    loginAsAdmin();

    $apartments = collect(['Fő Apartman', 'Kerti Apartman', 'Emeleti Apartman'])
        ->map(fn (string $name, int $i) => Apartment::create([
            'name' => $name,
            'slug' => "apartman-{$i}",
            'price_per_night' => 50000,
        ]));

    $response = $this->post(route('admin.blocked-periods.store'), [
        'apartment_ids' => $apartments->pluck('id')->all(),
        'start_date' => Carbon::today()->addDays(10)->toDateString(),
        'end_date' => Carbon::today()->addDays(12)->toDateString(),
        'note' => 'Teljes zárás',
    ]);

    $response->assertRedirect();
    expect(BlockedPeriod::count())->toBe(3);
    expect(BlockedPeriod::pluck('apartment_id')->sort()->values()->all())
        ->toBe($apartments->pluck('id')->sort()->values()->all());
    expect(BlockedPeriod::pluck('note')->unique()->all())->toBe(['Teljes zárás']);
});

test('blocking dates requires at least one apartment', function () {
    loginAsAdmin();

    $response = $this->post(route('admin.blocked-periods.store'), [
        'apartment_ids' => [],
        'start_date' => Carbon::today()->addDays(10)->toDateString(),
        'end_date' => Carbon::today()->addDays(12)->toDateString(),
    ]);

    $response->assertSessionHasErrors('apartment_ids');
    expect(BlockedPeriod::count())->toBe(0);
});

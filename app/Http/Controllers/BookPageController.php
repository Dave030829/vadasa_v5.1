<?php

namespace App\Http\Controllers;

use App\Models\Apartment;
use App\Models\BlockedPeriod;
use DateInterval;
use DatePeriod;
use DateTime;
use Inertia\Inertia;
use Inertia\Response;

class BookPageController
{
    public function show(): Response
    {
        $calendarData = Apartment::query()
            ->with(['bookings:id,apartment_id,arrival_date,checkout_date'])
            ->get(['id'])
            ->mapWithKeys(function (Apartment $apartment): array {
                $dates = [];
                $markerDates = [];

                foreach ($apartment->bookings as $booking) {
                    $arrival = new DateTime($booking->arrival_date->toDateString());
                    $checkout = new DateTime($booking->checkout_date->toDateString());

                    $period = new DatePeriod(
                        $arrival,
                        new DateInterval('P1D'),
                        $checkout,
                    );

                    foreach ($period as $date) {
                        $dates[] = $date->format('Y-m-d');
                    }

                    $markerStart = (clone $arrival)->modify('+1 day');
                    $markerEnd = (clone $checkout)->modify('-1 day');

                    if ($markerStart <= $markerEnd) {
                        $markerPeriod = new DatePeriod(
                            $markerStart,
                            new DateInterval('P1D'),
                            (clone $markerEnd)->modify('+1 day'),
                        );

                        foreach ($markerPeriod as $date) {
                            $markerDates[] = $date->format('Y-m-d');
                        }
                    }
                }

                return [
                    $apartment->id => [
                        'bookedDates' => array_values(array_unique($dates)),
                        'bookedMarkerDates' => array_values(array_unique($markerDates)),
                    ],
                ];
            })
            ->all();

        $bookedDates = array_map(
            static fn (array $calendar): array => $calendar['bookedDates'],
            $calendarData,
        );

        $bookedMarkerDates = array_map(
            static fn (array $calendar): array => $calendar['bookedMarkerDates'],
            $calendarData,
        );

        // Merge blocked periods into bookedDates so they appear unavailable on the public calendar
        BlockedPeriod::all()->each(function (BlockedPeriod $bp) use (&$bookedDates): void {
            $start = new DateTime($bp->start_date->toDateString());
            $end = (new DateTime($bp->end_date->toDateString()))->modify('+1 day'); // end_date is inclusive

            $period = new DatePeriod($start, new DateInterval('P1D'), $end);

            $aptId = $bp->apartment_id;
            foreach ($period as $date) {
                $bookedDates[$aptId][] = $date->format('Y-m-d');
            }

            if (isset($bookedDates[$aptId])) {
                $bookedDates[$aptId] = array_values(array_unique($bookedDates[$aptId]));
            }
        });

        $apartments = Apartment::orderBy('id')->get(['id', 'name', 'name_en', 'name_de', 'price_per_night']);

        return Inertia::render('book', [
            'apartments' => $apartments,
            'bookedDates' => $bookedDates,
            'bookedMarkerDates' => $bookedMarkerDates,
        ]);
    }
}

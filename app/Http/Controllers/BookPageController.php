<?php

namespace App\Http\Controllers;

use App\Models\Apartment;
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
                    ]
                ];
            })
            ->all();

        $bookedDates = array_map(
            static fn(array $calendar): array => $calendar['bookedDates'],
            $calendarData,
        );

        $bookedMarkerDates = array_map(
            static fn(array $calendar): array => $calendar['bookedMarkerDates'],
            $calendarData,
        );

        return Inertia::render('book', [
            'bookedDates' => $bookedDates,
            'bookedMarkerDates' => $bookedMarkerDates,
        ]);
    }
}

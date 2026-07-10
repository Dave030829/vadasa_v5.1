<?php

namespace App\Services;

use App\Models\BlockedPeriod;
use App\Models\Booking;
use Illuminate\Support\Carbon;

/**
 * Authoritative server-side availability check for an apartment over a date
 * range. The booking calendar on the client is only a hint — this is the
 * source of truth and is designed to be called inside a locked transaction
 * so it cannot be raced.
 */
class AvailabilityChecker
{
    /**
     * Is the apartment free for every night in [arrival, checkout)?
     *
     * A stay occupies the nights from arrival (inclusive) to checkout
     * (exclusive), so two stays clash when one starts before the other ends
     * and ends after the other starts. Blocked periods store an inclusive
     * end_date, so the comparison shifts by one day on that side.
     */
    public function isApartmentAvailable(int $apartmentId, Carbon $arrival, Carbon $checkout): bool
    {
        $arrivalDate = $arrival->toDateString();
        $checkoutDate = $checkout->toDateString();

        $bookingClash = Booking::query()
            ->where('apartment_id', $apartmentId)
            ->where('arrival_date', '<', $checkoutDate)
            ->where('checkout_date', '>', $arrivalDate)
            ->exists();

        if ($bookingClash) {
            return false;
        }

        // Blocked period end_date is inclusive: it covers that night too,
        // so it clashes when start < checkout AND end >= arrival.
        return ! BlockedPeriod::query()
            ->where('apartment_id', $apartmentId)
            ->where('start_date', '<', $checkoutDate)
            ->where('end_date', '>=', $arrivalDate)
            ->exists();
    }
}

<?php

namespace App\Models;

use Database\Factories\BookingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    /** @use HasFactory<BookingFactory> */
    use HasFactory;

    protected $fillable = [
        'guest_id',
        'confirmation_code',
        'apartment_id',
        'arrival_date',
        'checkout_date',
        'nights_stay',
        'total_price',
        'payment_method',
        'payment_status',
        'order_date',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'arrival_date' => 'date',
            'checkout_date' => 'date',
            'order_date' => 'date',
            'total_price' => 'integer',
        ];
    }

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function apartment(): BelongsTo
    {
        return $this->belongsTo(Apartment::class);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Apartment extends Model
{
    protected $fillable = ['name', 'slug', 'price_per_night'];

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}

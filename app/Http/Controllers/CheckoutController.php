<?php

namespace App\Http\Controllers;

use App\Models\Apartment;
use App\Models\Setting;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController
{
    public function show(): Response
    {
        return Inertia::render('checkout', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name', 'name_en', 'name_de', 'price_per_night']),
            'paymentMethods' => Setting::enabledPaymentMethods(),
        ]);
    }
}

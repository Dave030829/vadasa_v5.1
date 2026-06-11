<?php

namespace App\Http\Controllers;

use App\Models\Apartment;
use Inertia\Inertia;
use Inertia\Response;

class WelcomeController
{
    public function show(): Response
    {
        return Inertia::render('welcome', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name', 'name_en', 'name_de', 'price_per_night']),
        ]);
    }
}

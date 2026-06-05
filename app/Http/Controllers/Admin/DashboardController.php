<?php

namespace App\Http\Controllers\Admin;

use App\Models\Apartment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name', 'slug', 'price_per_night']),
        ]);
    }

    public function updatePrice(Request $request, Apartment $apartment): RedirectResponse
    {
        $validated = $request->validate([
            'price_per_night' => ['required', 'integer', 'min:1', 'max:99999'],
        ]);

        $apartment->update($validated);

        return back()->with('success', "Price for \"{$apartment->name}\" updated.");
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Models\Apartment;
use App\Models\PromoCode;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController
{
    public function index(): Response
    {
        return Inertia::render('admin/settings', [
            'apartments' => Apartment::orderBy('id')->get(['id', 'name', 'name_en', 'name_de', 'slug', 'price_per_night']),
            'paymentSettings' => [
                'bank_transfer' => Setting::get('payment_bank_transfer_enabled', 'true') === 'true',
                'card' => Setting::get('payment_card_enabled', 'false') === 'true',
            ],
            'promoCodes' => PromoCode::orderByDesc('created_at')->get(['id', 'code', 'type', 'value', 'label', 'is_active']),
        ]);
    }

    public function updatePrice(Request $request, Apartment $apartment): RedirectResponse
    {
        $validated = $request->validate([
            'price_per_night' => ['required', 'integer', 'min:1', 'max:99999'],
        ]);

        $apartment->update($validated);

        return back()->with('success', "A(z) \"{$apartment->name}\" ára frissítve.");
    }

    public function updateName(Request $request, Apartment $apartment): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'name_en' => ['required', 'string', 'max:100'],
            'name_de' => ['required', 'string', 'max:100'],
        ]);

        $apartment->update($validated);

        return back()->with('success', 'Apartman nevek frissítve.');
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'payment_bank_transfer_enabled' => ['required', 'boolean'],
            'payment_card_enabled' => ['required', 'boolean'],
        ]);

        foreach ($validated as $key => $value) {
            Setting::set($key, $value ? 'true' : 'false');
        }

        return back()->with('success', 'Fizetési beállítások mentve.');
    }
}

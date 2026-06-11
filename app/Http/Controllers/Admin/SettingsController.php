<?php

namespace App\Http\Controllers\Admin;

use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SettingsController
{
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

<?php

namespace App\Http\Controllers\Admin;

use App\Models\PromoCode;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PromoCodeController
{
    public function store(Request $request): RedirectResponse
    {
        // Normalise before validation so the regex and uniqueness check work correctly.
        $request->merge(['code' => strtoupper(trim($request->string('code')))]);

        $validated = $request->validate([
            'code' => ['required', 'string', 'max:32', 'regex:/^[A-Z0-9_\-]+$/', Rule::unique('promo_codes', 'code')],
            'type' => ['required', Rule::in(['pct', 'flat'])],
            'value' => ['required', 'integer', 'min:1'],
            'label' => ['required', 'string', 'max:100'],
            'is_active' => ['boolean'],
        ]);

        PromoCode::create($validated);

        return back()->with('success', 'Promóciós kód létrehozva.');
    }

    public function toggle(PromoCode $promoCode): RedirectResponse
    {
        $promoCode->update(['is_active' => ! $promoCode->is_active]);

        return back()->with('success', $promoCode->is_active ? 'Kód aktiválva.' : 'Kód deaktiválva.');
    }

    public function destroy(PromoCode $promoCode): RedirectResponse
    {
        $promoCode->delete();

        return back()->with('success', 'Promóciós kód törölve.');
    }
}

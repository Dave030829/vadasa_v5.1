<?php

namespace App\Http\Controllers;

use App\Models\PromoCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PromoCodeController
{
    public function validate(Request $request): JsonResponse
    {
        $request->validate([
            'code' => ['required', 'string', 'max:32'],
        ]);

        $code = strtoupper(trim($request->input('code')));
        $promo = PromoCode::where('code', $code)->where('is_active', true)->first();

        if (! $promo) {
            return response()->json(['valid' => false], 422);
        }

        return response()->json([
            'valid' => true,
            'type' => $promo->type,
            'value' => $promo->value,
            'label' => $promo->label,
        ]);
    }
}

<?php

namespace App\Http\Middleware;

use App\Models\Apartment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /** @var list<string> */
    private const SUPPORTED_LANGS = ['en', 'hu', 'de'];

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $detectedLang = $request->cookie('vadasa-detected-lang');

        if ($detectedLang === null || ! in_array($detectedLang, self::SUPPORTED_LANGS, true)) {
            $detectedLang = $this->detectLanguage($request);
            Cookie::queue('vadasa-detected-lang', $detectedLang, 60 * 24 * 365);
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
                'confirmationCode' => $request->session()->get('confirmationCode'),
            ],
            'apartments' => Apartment::orderBy('id')->get(['id', 'price_per_night']),
            'detectedLang' => $detectedLang,
        ];
    }

    /**
     * Picks the best matching supported language from the Accept-Language header.
     * Falls back to 'en' if no match is found.
     */
    private function detectLanguage(Request $request): string
    {
        $acceptLanguage = $request->header('Accept-Language', '');

        /** @var list<array{string, float}> $languages */
        $languages = [];

        foreach (explode(',', $acceptLanguage) as $part) {
            $part = trim($part);
            if (preg_match('/^([a-zA-Z]{2,3})(?:-[a-zA-Z0-9]+)*(?:;q=([0-9.]+))?$/', $part, $m)) {
                $languages[] = [strtolower($m[1]), isset($m[2]) ? (float) $m[2] : 1.0];
            }
        }

        usort($languages, fn (array $a, array $b): int => $b[1] <=> $a[1]);

        foreach ($languages as [$lang]) {
            if (in_array($lang, self::SUPPORTED_LANGS, true)) {
                return $lang;
            }
        }

        return 'en';
    }
}

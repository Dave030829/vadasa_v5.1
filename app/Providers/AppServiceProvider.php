<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureRateLimiting();
        Schema::defaultStringLength(191);
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(
            fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    /**
     * Define named rate limiters for sensitive or abuse-prone routes.
     * Generic page loads rely on the web server / CDN; these guard the
     * endpoints that write data, send email, or check credentials.
     */
    protected function configureRateLimiting(): void
    {
        // Admin login: throttled per email+IP combo so a flood against one
        // account from many IPs and a flood against many accounts from one
        // IP are both caught, without one tenant's lockout affecting others.
        RateLimiter::for('login', function (Request $request): Limit {
            $key = Str::transliterate(Str::lower((string) $request->input('email')).'|'.$request->ip());

            return Limit::perMinute(5)->by($key);
        });

        // Booking creation sends two emails (guest + admin) per request and
        // writes guest/booking rows — cap it to stop spam and mail-bombing.
        RateLimiter::for('booking', function (Request $request): Limit {
            return Limit::perMinute(5)->by($request->ip());
        });

        // Promo code validation is the only endpoint that lets a guest probe
        // for valid codes; keep it tight.
        RateLimiter::for('promo', function (Request $request): Limit {
            return Limit::perMinute(5)->by($request->ip());
        });

        // Authenticated admin writes are already behind the EnsureAdmin
        // middleware; this is defense-in-depth against a compromised or
        // automated admin session.
        RateLimiter::for('admin-write', function (Request $request): Limit {
            return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
        });
    }
}

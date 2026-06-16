<?php

use Illuminate\Support\Facades\Route;

/**
 * Guards against rate limiting being silently dropped from sensitive
 * endpoints — admin login (credential stuffing / brute force), booking
 * creation (spam + email-bombing the guest and admin inboxes), promo
 * validation (code enumeration), and authenticated admin writes.
 */
test('sensitive routes are rate limited', function () {
    $expected = [
        'admin.login.store' => 'throttle:login',
        'checkout.store' => 'throttle:booking',
        'promo.validate' => 'throttle:promo',
        'admin.dashboard' => 'throttle:admin-write',
        'admin.bookings.destroy' => 'throttle:admin-write',
        'admin.promo-codes.store' => 'throttle:admin-write',
    ];

    foreach ($expected as $routeName => $middleware) {
        $route = Route::getRoutes()->getByName($routeName);

        expect($route)->not->toBeNull("Route [{$routeName}] is not registered.");
        expect($route->gatherMiddleware())->toContain($middleware);
    }
});

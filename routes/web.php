<?php

use App\Http\Controllers\Admin\BookingsController;
use App\Http\Controllers\Admin\CalendarController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\GuestsController;
use App\Http\Controllers\Admin\LoginController;
use App\Http\Controllers\Admin\PromoCodeController as AdminPromoCodeController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\BookPageController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\PromoCodeController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [WelcomeController::class, 'show'])->name('home');
Route::get('/book', [BookPageController::class, 'show'])->name('book');
Route::get('/checkout', [CheckoutController::class, 'show'])->name('checkout');
Route::post('/checkout', [BookingController::class, 'store'])->name('checkout.store')->middleware('throttle:booking');
Route::post('/promo/validate', [PromoCodeController::class, 'validate'])->name('promo.validate')->middleware('throttle:promo');

Route::prefix('admin')->name('admin.')->group(function (): void {
    Route::get('login', [LoginController::class, 'show'])->name('login');
    Route::post('login', [LoginController::class, 'store'])->name('login.store')->middleware('throttle:login');
    Route::post('logout', [LoginController::class, 'destroy'])->name('logout');

    Route::middleware(['admin', 'throttle:admin-write'])->group(function (): void {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

        Route::get('calendar', [CalendarController::class, 'index'])->name('calendar');
        Route::post('blocked-periods', [CalendarController::class, 'blockDates'])->name('blocked-periods.store');
        Route::delete('blocked-periods/{blockedPeriod}', [CalendarController::class, 'unblockDates'])->name('blocked-periods.destroy');

        Route::get('bookings', [BookingsController::class, 'index'])->name('bookings.index');
        Route::get('bookings/export', [BookingsController::class, 'export'])->name('bookings.export');
        Route::patch('bookings/{booking}/payment-status', [BookingsController::class, 'updatePaymentStatus'])->name('bookings.updatePaymentStatus');
        Route::delete('bookings/{booking}', [BookingsController::class, 'destroy'])->name('bookings.destroy');

        Route::get('guests', [GuestsController::class, 'index'])->name('guests.index');

        Route::get('settings', [SettingsController::class, 'index'])->name('settings.index');
        Route::patch('settings', [SettingsController::class, 'update'])->name('settings.update');
        Route::patch('apartments/{apartment}', [SettingsController::class, 'updatePrice'])->name('apartments.updatePrice');
        Route::patch('apartments/{apartment}/name', [SettingsController::class, 'updateName'])->name('apartments.updateName');

        Route::post('promo-codes', [AdminPromoCodeController::class, 'store'])->name('promo-codes.store');
        Route::patch('promo-codes/{promoCode}/toggle', [AdminPromoCodeController::class, 'toggle'])->name('promo-codes.toggle');
        Route::delete('promo-codes/{promoCode}', [AdminPromoCodeController::class, 'destroy'])->name('promo-codes.destroy');
    });
});

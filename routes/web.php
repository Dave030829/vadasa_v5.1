<?php

use App\Http\Controllers\Admin\DashboardController;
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
        Route::patch('apartments/{apartment}', [DashboardController::class, 'updatePrice'])->name('apartments.updatePrice');
        Route::patch('apartments/{apartment}/name', [DashboardController::class, 'updateName'])->name('apartments.updateName');
        Route::patch('settings', [SettingsController::class, 'update'])->name('settings.update');
        Route::delete('bookings/{booking}', [DashboardController::class, 'destroyBooking'])->name('bookings.destroy');
        Route::post('blocked-periods', [DashboardController::class, 'blockDates'])->name('blocked-periods.store');
        Route::delete('blocked-periods/{blockedPeriod}', [DashboardController::class, 'unblockDates'])->name('blocked-periods.destroy');
        Route::post('promo-codes', [AdminPromoCodeController::class, 'store'])->name('promo-codes.store');
        Route::patch('promo-codes/{promoCode}/toggle', [AdminPromoCodeController::class, 'toggle'])->name('promo-codes.toggle');
        Route::delete('promo-codes/{promoCode}', [AdminPromoCodeController::class, 'destroy'])->name('promo-codes.destroy');
    });
});

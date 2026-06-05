<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\LoginController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\BookPageController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::get('/book', [BookPageController::class, 'show'])->name('book');
Route::inertia('/checkout', 'checkout')->name('checkout');
Route::post('/checkout', [BookingController::class, 'store'])->name('checkout.store');

Route::prefix('admin')->name('admin.')->group(function (): void {
    Route::get('login', [LoginController::class, 'show'])->name('login');
    Route::post('login', [LoginController::class, 'store'])->name('login.store');
    Route::post('logout', [LoginController::class, 'destroy'])->name('logout');

    Route::middleware('admin')->group(function (): void {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::patch('apartments/{apartment}', [DashboardController::class, 'updatePrice'])->name('apartments.updatePrice');
    });
});

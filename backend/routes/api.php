<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\ResourceController;
use App\Http\Controllers\Api\V1\SocialAuthController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::post('register', [AuthController::class, 'register']);
        Route::post('login', [AuthController::class, 'login'])->middleware('web');
        Route::post('login-email', [AuthController::class, 'loginEmail'])->middleware('web');
        Route::post('token', [AuthController::class, 'token']);
        Route::post('forgot-password', [AuthController::class, 'forgotPassword'])->middleware(['web', 'throttle:forgot-password']);
        Route::post('reset-password', [AuthController::class, 'resetPassword'])->middleware(['web', 'throttle:reset-password']);
        Route::get('google/redirect', [SocialAuthController::class, 'googleRedirect'])->middleware('web');
        Route::get('google/callback', [SocialAuthController::class, 'googleCallback'])->middleware('web');
        Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
        Route::get('me', [AuthController::class, 'me'])->middleware('auth:sanctum');
    });

    Route::get('tours', [ResourceController::class, 'index'])->defaults('resource', 'tours');
    Route::get('tours/{id}', [ResourceController::class, 'show'])->defaults('resource', 'tours');
    Route::get('tour-variants', [ResourceController::class, 'index'])->defaults('resource', 'tour-variants');
    Route::get('tour-variants/{id}', [ResourceController::class, 'show'])->defaults('resource', 'tour-variants');
    Route::get('tour-departures', [ResourceController::class, 'index'])->defaults('resource', 'tour-departures');
    Route::get('tour-departures/{id}', [ResourceController::class, 'show'])->defaults('resource', 'tour-departures');
    Route::get('tour-variant-prices', [ResourceController::class, 'index'])->defaults('resource', 'tour-variant-prices');
    Route::get('tour-variant-prices/{id}', [ResourceController::class, 'show'])->defaults('resource', 'tour-variant-prices');

    Route::middleware(['auth:sanctum', 'role:admin,super_admin'])->group(function () {
        Route::post('tours', [ResourceController::class, 'store'])->defaults('resource', 'tours');
        Route::put('tours/{id}', [ResourceController::class, 'update'])->defaults('resource', 'tours');
        Route::delete('tours/{id}', [ResourceController::class, 'destroy'])->defaults('resource', 'tours');

        Route::post('tour-variants', [ResourceController::class, 'store'])->defaults('resource', 'tour-variants');
        Route::put('tour-variants/{id}', [ResourceController::class, 'update'])->defaults('resource', 'tour-variants');
        Route::delete('tour-variants/{id}', [ResourceController::class, 'destroy'])->defaults('resource', 'tour-variants');

        Route::post('tour-departures', [ResourceController::class, 'store'])->defaults('resource', 'tour-departures');
        Route::put('tour-departures/{id}', [ResourceController::class, 'update'])->defaults('resource', 'tour-departures');
        Route::delete('tour-departures/{id}', [ResourceController::class, 'destroy'])->defaults('resource', 'tour-departures');

        Route::post('tour-variant-prices', [ResourceController::class, 'store'])->defaults('resource', 'tour-variant-prices');
        Route::put('tour-variant-prices/{id}', [ResourceController::class, 'update'])->defaults('resource', 'tour-variant-prices');
        Route::delete('tour-variant-prices/{id}', [ResourceController::class, 'destroy'])->defaults('resource', 'tour-variant-prices');
    });
});

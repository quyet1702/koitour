<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\RateLimiter;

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
        RateLimiter::for('api', function (Request $request) {
            return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('forgot-password', function (Request $request) {
            $email = is_string($request->input('email')) ? mb_strtolower(trim($request->input('email'))) : null;

            return [
                Limit::perMinute(10)->by($request->ip()),
                Limit::perMinute(5)->by($email ? "forgot-password:{$email}" : $request->ip()),
            ];
        });

        RateLimiter::for('reset-password', function (Request $request) {
            return Limit::perMinute(10)->by($request->ip());
        });
    }
}

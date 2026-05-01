<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_departure_holds', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_departure_id')->constrained('tour_departures')->cascadeOnDelete();
            $table->foreignUuid('cart_id')->constrained('carts')->cascadeOnDelete();
            $table->unsignedInteger('quantity')->default(1);
            $table->timestampTz('expires_at');
            $table->timestampTz('created_at')->useCurrent();
            $table->unique(['cart_id', 'tour_departure_id'], 'departure_holds_cart_dep_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_departure_holds');
    }
};


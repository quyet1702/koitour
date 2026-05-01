<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cart_items', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('cart_id')->constrained('carts')->cascadeOnDelete();
            $table->foreignUuid('tour_variant_id')->constrained('tour_variants')->restrictOnDelete();
            $table->foreignUuid('departure_id')->constrained('tour_departures')->restrictOnDelete();
            $table->unsignedInteger('quantity')->default(1);
            $table->decimal('unit_price', 18, 2)->nullable();
            $table->char('currency', 3)->nullable();
            $table->json('snapshot')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->unique(['cart_id', 'tour_variant_id', 'departure_id'], 'cart_items_cart_var_dep_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cart_items');
    }
};


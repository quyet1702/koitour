<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('checkout_id', 255)->nullable()->unique();
            $table->string('idempotency_key', 255)->nullable()->unique();
            $table->foreignUuid('user_id')->constrained('users')->restrictOnDelete();
            $table->foreignUuid('tour_id')->constrained('tours')->restrictOnDelete();
            $table->foreignUuid('tour_variant_id')->constrained('tour_variants')->restrictOnDelete();
            $table->foreignUuid('departure_id')->constrained('tour_departures')->restrictOnDelete();
            $table->string('status', 30);
            $table->decimal('total_amount', 18, 2);
            $table->char('currency', 3);
            $table->decimal('exchange_rate', 18, 8)->nullable();
            $table->json('snapshot');
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('deleted_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};


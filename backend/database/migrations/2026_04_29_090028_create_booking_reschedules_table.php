<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('booking_reschedules', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('booking_id')->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('from_departure_id')->constrained('tour_departures')->restrictOnDelete();
            $table->foreignUuid('to_departure_id')->constrained('tour_departures')->restrictOnDelete();
            $table->text('reason')->nullable();
            $table->string('status', 20)->default('pending');
            $table->string('requested_by_type', 20)->nullable();
            $table->uuid('requested_by_id')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_reschedules');
    }
};


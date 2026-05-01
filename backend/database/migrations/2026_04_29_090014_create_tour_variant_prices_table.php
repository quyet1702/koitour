<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_variant_prices', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_variant_id')->constrained('tour_variants')->restrictOnDelete();
            $table->foreignUuid('departure_id')->nullable()->constrained('tour_departures')->restrictOnDelete();
            $table->char('currency', 3);
            $table->decimal('amount', 18, 2);
            $table->timestampTz('effective_from')->nullable();
            $table->timestampTz('effective_to')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_variant_prices');
    }
};


<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_contracts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_id')->constrained('tours')->cascadeOnDelete();
            $table->foreignUuid('tour_variant_id')->nullable()->constrained('tour_variants')->cascadeOnDelete();
            $table->foreignUuid('departure_id')->nullable()->constrained('tour_departures')->cascadeOnDelete();
            $table->foreignUuid('contract_id')->constrained('contracts')->restrictOnDelete();
            $table->unsignedInteger('contract_version');
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(
                ['tour_id', 'tour_variant_id', 'departure_id', 'contract_id', 'contract_version'],
                'tour_contracts_scope_contract_uk'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_contracts');
    }
};


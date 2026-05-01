<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('booking_contracts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('booking_id')->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('contract_id')->constrained('contracts')->restrictOnDelete();
            $table->unsignedInteger('contract_version');
            $table->string('status', 20)->default('required');
            $table->foreignUuid('signed_file_id')->nullable()->constrained('files')->restrictOnDelete();
            $table->timestampTz('signed_at')->nullable();
            $table->timestampTz('submitted_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(['booking_id', 'contract_version'], 'booking_contracts_booking_ver_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_contracts');
    }
};


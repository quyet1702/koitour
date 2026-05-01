<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contract_signatures', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('booking_id')->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('contract_id')->constrained('contracts')->restrictOnDelete();
            $table->unsignedInteger('contract_version');
            $table->foreignUuid('signer_user_id')->constrained('users')->restrictOnDelete();
            $table->foreignUuid('signed_file_id')->constrained('files')->restrictOnDelete();
            $table->timestampTz('signed_at');
            $table->timestampTz('created_at')->useCurrent();

            $table->unique(
                ['booking_id', 'contract_version', 'signer_user_id'],
                'contract_sigs_booking_ver_signer_uk'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contract_signatures');
    }
};


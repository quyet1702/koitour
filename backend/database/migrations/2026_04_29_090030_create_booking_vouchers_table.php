<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('booking_vouchers', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('booking_id')->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('file_id')->constrained('files')->restrictOnDelete();
            $table->string('voucher_type', 50);
            $table->unsignedInteger('version')->nullable();
            $table->string('status', 20)->default('issued');
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('sent_at')->nullable();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(['booking_id', 'voucher_type', 'version'], 'booking_vouchers_btv_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_vouchers');
    }
};


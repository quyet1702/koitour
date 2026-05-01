<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('refunds', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('refund_request_id')->nullable()->constrained('refund_requests')->restrictOnDelete();
            $table->foreignUuid('booking_id')->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('payment_id')->constrained('payments')->restrictOnDelete();
            $table->string('idempotency_key', 255)->unique();
            $table->string('external_refund_id', 255)->nullable();
            $table->decimal('amount', 18, 2);
            $table->char('currency', 3);
            $table->string('status', 20)->default('pending');
            $table->timestampTz('processed_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('redacted_at')->nullable();

            $table->unique(['payment_id', 'external_refund_id'], 'refunds_payment_ext_refund_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('refunds');
    }
};


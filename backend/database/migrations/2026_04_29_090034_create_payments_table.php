<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('checkout_id', 255)->nullable()->unique();
            $table->foreignUuid('booking_id')->nullable()->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('user_id')->nullable()->constrained('users')->restrictOnDelete();
            $table->foreignUuid('gateway_id')->constrained('payment_gateways')->restrictOnDelete();
            $table->string('idempotency_key', 255)->unique();
            $table->string('external_payment_id', 255)->nullable();
            $table->decimal('amount', 18, 2);
            $table->char('currency', 3);
            $table->decimal('exchange_rate', 18, 8)->nullable();
            $table->string('status', 20)->default('initiated');
            $table->timestampTz('initiated_at')->nullable();
            $table->timestampTz('succeeded_at')->nullable();
            $table->timestampTz('failed_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('redacted_at')->nullable();

            $table->unique(['gateway_id', 'external_payment_id'], 'payments_gateway_ext_pay_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};


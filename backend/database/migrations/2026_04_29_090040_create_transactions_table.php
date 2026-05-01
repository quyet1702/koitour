<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('booking_id')->nullable()->constrained('bookings')->restrictOnDelete();
            $table->foreignUuid('payment_id')->nullable()->constrained('payments')->restrictOnDelete();
            $table->foreignUuid('refund_id')->nullable()->constrained('refunds')->restrictOnDelete();
            $table->string('type', 50);
            $table->decimal('amount', 18, 2);
            $table->char('currency', 3);
            $table->decimal('exchange_rate', 18, 8)->nullable();
            $table->string('external_reference', 255)->nullable()->unique();
            $table->timestampTz('occurred_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('redacted_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};


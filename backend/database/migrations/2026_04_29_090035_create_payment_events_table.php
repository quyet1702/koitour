<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payment_events', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('gateway_id')->constrained('payment_gateways')->restrictOnDelete();
            $table->foreignUuid('payment_id')->nullable()->constrained('payments')->restrictOnDelete();
            $table->string('external_event_id', 255);
            $table->string('event_type', 100)->nullable();
            $table->json('payload');
            $table->string('payload_checksum', 64)->nullable();
            $table->timestampTz('received_at')->useCurrent();
            $table->timestampTz('processed_at')->nullable();
            $table->string('processing_status', 20)->default('received');
            $table->text('error_reason')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('redacted_at')->nullable();

            $table->unique(['gateway_id', 'external_event_id'], 'pay_events_gateway_ext_event_uk');
            $table->unique(['gateway_id', 'payload_checksum'], 'pay_events_gateway_checksum_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_events');
    }
};


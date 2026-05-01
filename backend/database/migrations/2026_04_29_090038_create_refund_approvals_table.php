<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('refund_approvals', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('refund_request_id')->constrained('refund_requests')->restrictOnDelete();
            $table->foreignUuid('approver_user_id')->nullable()->constrained('users')->restrictOnDelete();
            $table->string('status', 20)->default('pending');
            $table->timestampTz('decided_at')->nullable();
            $table->text('note')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->unique(['refund_request_id'], 'refund_approvals_request_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('refund_approvals');
    }
};


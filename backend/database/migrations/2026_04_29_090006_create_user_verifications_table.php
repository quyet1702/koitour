<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_verifications', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->restrictOnDelete();
            $table->string('type', 50);
            $table->string('destination', 255);
            $table->string('token_hash', 255)->unique();
            $table->timestampTz('expires_at');
            $table->timestampTz('consumed_at')->nullable();
            $table->unsignedInteger('attempt_count')->default(0);
            $table->timestampTz('created_at')->useCurrent();
            $table->unique(['user_id', 'type', 'destination'], 'user_verif_user_type_dest_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_verifications');
    }
};


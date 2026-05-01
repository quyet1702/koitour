<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('auth_identities', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->restrictOnDelete();
            $table->string('provider', 50);
            $table->string('provider_user_id', 255)->nullable();
            $table->string('email', 255)->nullable();
            $table->string('phone', 50)->nullable();
            $table->boolean('is_verified')->default(false);
            $table->timestampTz('verified_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(['provider', 'provider_user_id'], 'auth_ids_provider_user_uk');
            $table->unique(['provider', 'email'], 'auth_ids_provider_email_uk');
            $table->unique(['provider', 'phone'], 'auth_ids_provider_phone_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('auth_identities');
    }
};


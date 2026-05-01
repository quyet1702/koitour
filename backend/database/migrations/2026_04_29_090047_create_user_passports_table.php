<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_passports', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->restrictOnDelete();
            $table->string('passport_number', 50);
            $table->text('full_name')->nullable();
            $table->text('nationality')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->date('issue_date')->nullable();
            $table->date('expiry_date')->nullable();
            $table->foreignUuid('passport_file_id')->nullable()->constrained('files')->restrictOnDelete();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('deleted_at')->nullable();

            $table->unique(['user_id', 'passport_number'], 'user_passports_user_passport_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_passports');
    }
};


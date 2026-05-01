<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contracts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('code', 100)->nullable();
            $table->text('name');
            $table->unsignedInteger('version')->default(1);
            $table->foreignUuid('file_id')->constrained('files')->restrictOnDelete();
            $table->string('status', 20)->default('active');
            $table->timestampTz('effective_from')->nullable();
            $table->timestampTz('effective_to')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(['code', 'version'], 'contracts_code_version_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contracts');
    }
};


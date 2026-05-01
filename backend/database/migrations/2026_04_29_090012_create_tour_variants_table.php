<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_variants', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_id')->constrained('tours')->restrictOnDelete();
            $table->string('code', 100)->nullable();
            $table->text('name');
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('deleted_at')->nullable();

            $table->unique(['tour_id', 'code'], 'tour_variants_tour_code_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_variants');
    }
};


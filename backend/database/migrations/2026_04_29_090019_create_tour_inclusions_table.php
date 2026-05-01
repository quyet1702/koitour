<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_inclusions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_id')->constrained('tours')->cascadeOnDelete();
            $table->string('locale_code', 16)->nullable();
            $table->text('content');
            $table->unsignedInteger('sort_order')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->foreign('locale_code')->references('code')->on('locales')->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_inclusions');
    }
};


<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_translations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_id')->constrained('tours')->cascadeOnDelete();
            $table->string('locale_code', 16);
            $table->text('title');
            $table->text('summary')->nullable();
            $table->text('description')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->foreign('locale_code')->references('code')->on('locales')->restrictOnDelete();
            $table->unique(['tour_id', 'locale_code'], 'tour_trans_tour_locale_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_translations');
    }
};


<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('itinerary_translations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('itinerary_item_id')->constrained('tour_itinerary_items')->cascadeOnDelete();
            $table->string('locale_code', 16);
            $table->text('title')->nullable();
            $table->text('description')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->foreign('locale_code')->references('code')->on('locales')->restrictOnDelete();
            $table->unique(['itinerary_item_id', 'locale_code'], 'it_trans_item_locale_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('itinerary_translations');
    }
};


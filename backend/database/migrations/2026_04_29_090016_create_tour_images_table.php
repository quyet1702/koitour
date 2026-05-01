<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_images', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('tour_id')->constrained('tours')->cascadeOnDelete();
            $table->foreignUuid('file_id')->constrained('files')->restrictOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('alt_text')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->unique(['tour_id', 'sort_order'], 'tour_images_tour_sort_uk');
            $table->unique(['tour_id', 'file_id'], 'tour_images_tour_file_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_images');
    }
};


<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('saved_tours', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignUuid('tour_id')->constrained('tours')->cascadeOnDelete();
            $table->timestampTz('created_at')->useCurrent();
            $table->unique(['user_id', 'tour_id'], 'saved_tours_user_tour_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('saved_tours');
    }
};


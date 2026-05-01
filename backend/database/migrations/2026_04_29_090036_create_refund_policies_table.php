<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('refund_policies', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('code', 50);
            $table->unsignedInteger('version')->default(1);
            $table->json('rules');
            $table->timestampTz('effective_from')->nullable();
            $table->timestampTz('effective_to')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->unique(['code', 'version'], 'refund_policies_code_version_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('refund_policies');
    }
};


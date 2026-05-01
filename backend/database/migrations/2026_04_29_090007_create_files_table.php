<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('files', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->text('owner_type')->nullable();
            $table->uuid('owner_id')->nullable();
            $table->string('purpose', 100);
            $table->string('storage_provider', 50);
            $table->string('bucket', 128);
            $table->string('object_key', 512);
            $table->string('mime_type', 255)->nullable();
            $table->unsignedBigInteger('size_bytes')->nullable();
            $table->string('checksum_sha256', 64)->nullable();
            $table->string('status', 20)->default('active');
            $table->json('metadata')->nullable();
            $table->timestampTz('expires_at')->nullable();
            $table->string('scan_status', 50)->nullable();
            $table->string('scan_engine', 50)->nullable();
            $table->timestampTz('scanned_at')->nullable();
            $table->text('quarantine_reason')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();
            $table->timestampTz('deleted_at')->nullable();

            $table->unique(['storage_provider', 'bucket', 'object_key'], 'files_storage_object_uk');
            $table->unique(['checksum_sha256'], 'files_checksum_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('files');
    }
};


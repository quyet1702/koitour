<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notification_events', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('template_id')->nullable()->constrained('notification_templates')->restrictOnDelete();
            $table->string('dedupe_key', 255)->nullable();
            $table->string('channel', 20);
            $table->string('recipient', 255);
            $table->json('payload')->nullable();
            $table->string('request_id', 255)->nullable();
            $table->string('status', 20)->default('queued');
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('processed_at')->nullable();

            $table->unique(['channel', 'recipient', 'template_id', 'dedupe_key'], 'notif_events_dedupe_tpl_uk');
            $table->unique(['channel', 'recipient', 'dedupe_key'], 'notif_events_dedupe_no_tpl_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notification_events');
    }
};


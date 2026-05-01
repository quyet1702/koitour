<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notification_templates', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('code', 100);
            $table->string('channel', 20);
            $table->string('locale_code', 16)->nullable();
            $table->text('subject')->nullable();
            $table->text('body');
            $table->json('metadata')->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('updated_at')->useCurrent();

            $table->foreign('locale_code')->references('code')->on('locales')->restrictOnDelete();
            $table->unique(['code', 'channel', 'locale_code'], 'notif_tpl_code_channel_locale_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notification_templates');
    }
};


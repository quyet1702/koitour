<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exchange_rates', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->char('base_currency', 3);
            $table->char('quote_currency', 3);
            $table->decimal('rate', 18, 8);
            $table->date('as_of');
            $table->text('source')->nullable();
            $table->timestampTz('created_at')->useCurrent();

            $table->unique(['base_currency', 'quote_currency', 'as_of'], 'ex_rates_pair_date_uk');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exchange_rates');
    }
};


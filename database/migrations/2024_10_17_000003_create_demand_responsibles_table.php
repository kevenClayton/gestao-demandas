<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('demand_responsibles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('demand_id');
            $table->uuid('user_id');
            $table->timestamps();

            $table->foreign('demand_id')->references('id')->on('demands')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');

            $table->unique(['demand_id', 'user_id']);
            $table->index('demand_id');
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('demand_responsibles');
    }
};

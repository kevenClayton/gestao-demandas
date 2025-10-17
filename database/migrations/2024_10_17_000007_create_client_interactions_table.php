<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('client_interactions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('demand_id');
            $table->uuid('user_id')->nullable();
            $table->text('message');
            $table->boolean('is_internal')->default(false);
            $table->timestamp('created_at')->useCurrent();

            $table->foreign('demand_id')->references('id')->on('demands')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');

            $table->index('demand_id');
            $table->index(['created_at' => 'desc']);
            
            $table->check(['LENGTH(message) > 0']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('client_interactions');
    }
};
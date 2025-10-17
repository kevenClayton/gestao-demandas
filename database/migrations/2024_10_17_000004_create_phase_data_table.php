<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('phase_data', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('demand_id');
            $table->enum('stage', ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado']);
            $table->integer('progress_percentage')->default(0);
            $table->timestamp('deadline')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('demand_id')->references('id')->on('demands')->onDelete('cascade');

            $table->unique(['demand_id', 'stage']);
            $table->index('demand_id');
            
            $table->check(['progress_percentage >= 0 AND progress_percentage <= 100']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('phase_data');
    }
};
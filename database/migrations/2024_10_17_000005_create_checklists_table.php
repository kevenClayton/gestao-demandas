<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('checklists', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('demand_id');
            $table->enum('stage', ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado']);
            $table->string('title', 500);
            $table->boolean('is_completed')->default(false);
            $table->integer('position')->default(0);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('completed_at')->nullable();

            $table->foreign('demand_id')->references('id')->on('demands')->onDelete('cascade');

            $table->index('demand_id');
            $table->index('stage');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('checklists');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('demands', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('title', 500);
            $table->text('description')->nullable();
            $table->enum('stage', ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado'])->default('descricao');
            $table->enum('priority', ['baixa', 'media', 'alta'])->default('media');
            $table->integer('priority_order')->default(0);
            $table->uuid('team_id')->nullable();
            $table->uuid('created_by')->nullable();
            $table->enum('origin', ['sistema', 'email', 'whatsapp', 'formulario', 'outros'])->default('sistema');
            $table->timestamp('general_deadline')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->foreign('team_id')->references('id')->on('teams')->onDelete('set null');
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');

            $table->index('stage');
            $table->index('team_id');
            $table->index('priority');
            $table->index(['created_at' => 'desc']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('demands');
    }
};
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('checklist_templates', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->enum('stage', ['descricao', 'em_progresso', 'a_fazer', 'testando', 'publicado']);
            $table->string('title', 500);
            $table->integer('position')->default(0);
            $table->timestamps();

            $table->index('stage');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('checklist_templates');
    }
};

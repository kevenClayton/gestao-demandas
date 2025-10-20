<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\KanbanController;
use App\Http\Controllers\DemandController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\ChecklistController;
use App\Http\Controllers\InteractionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Kanban Board
    Route::get('/kanban', [KanbanController::class, 'index'])->name('kanban');
    Route::patch('/kanban/{demand}/stage', [KanbanController::class, 'updateStage'])->name('kanban.update-stage');

    // Demands
    Route::resource('demands', DemandController::class);

    // Teams
    Route::resource('teams', TeamController::class);

    // Checklists
    Route::post('/demands/{demand}/checklists', [ChecklistController::class, 'store'])->name('checklists.store');
    Route::patch('/checklists/{checklist}', [ChecklistController::class, 'update'])->name('checklists.update');
    Route::delete('/checklists/{checklist}', [ChecklistController::class, 'destroy'])->name('checklists.destroy');
    Route::post('/demands/{demand}/checklists/apply-templates', [ChecklistController::class, 'applyTemplates'])->name('checklists.apply-templates');
    Route::patch('/checklists/{checklist}/toggle', [ChecklistController::class, 'toggleCompletion'])->name('checklists.toggle');

    // Interactions
    Route::post('/demands/{demand}/interactions', [InteractionController::class, 'store'])->name('interactions.store');
    Route::patch('/interactions/{interaction}', [InteractionController::class, 'update'])->name('interactions.update');
    Route::delete('/interactions/{interaction}', [InteractionController::class, 'destroy'])->name('interactions.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

<?php

namespace App\Providers;

use App\Models\Demand;
use App\Models\Team;
use App\Models\ChecklistTemplate;
use App\Models\ClientInteraction;
use App\Observers\DemandObserver;
use App\Policies\DemandPolicy;
use App\Policies\TeamPolicy;
use App\Policies\ChecklistTemplatePolicy;
use App\Policies\ClientInteractionPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Demand::observe(DemandObserver::class);

        // Registrar policies
        Gate::policy(Demand::class, DemandPolicy::class);
        Gate::policy(Team::class, TeamPolicy::class);
        Gate::policy(ChecklistTemplate::class, ChecklistTemplatePolicy::class);
        Gate::policy(ClientInteraction::class, ClientInteractionPolicy::class);
    }
}

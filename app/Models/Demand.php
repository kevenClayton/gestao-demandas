<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Demand extends Model
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'title',
        'description',
        'stage',
        'priority',
        'priority_order',
        'team_id',
        'created_by',
        'origin',
        'general_deadline',
    ];

    protected $casts = [
        'general_deadline' => 'datetime',
    ];

    public function team()
    {
        return $this->belongsTo(Team::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function responsibles()
    {
        return $this->belongsToMany(User::class, 'demand_responsibles');
    }

    public function phaseData()
    {
        return $this->hasMany(PhaseData::class);
    }

    public function checklists()
    {
        return $this->hasMany(Checklist::class);
    }

    public function interactions()
    {
        return $this->hasMany(ClientInteraction::class);
    }

    public function versions()
    {
        return $this->hasMany(DemandVersion::class);
    }

    // Scopes
    public function scopeByStage($query, $stage)
    {
        return $query->where('stage', $stage);
    }

    public function scopeByTeam($query, $teamId)
    {
        return $query->where('team_id', $teamId);
    }

    public function scopeHighPriority($query)
    {
        return $query->where('priority', 'alta');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class PhaseData extends Model
{
    use HasUuids;

    protected $fillable = [
        'demand_id',
        'stage',
        'progress_percentage',
        'deadline',
        'notes',
    ];

    protected $casts = [
        'deadline' => 'datetime',
    ];

    public function demand()
    {
        return $this->belongsTo(Demand::class);
    }
}

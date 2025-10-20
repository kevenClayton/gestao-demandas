<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Checklist extends Model
{
    use HasUuids;

    public $timestamps = false;

    protected $fillable = [
        'demand_id',
        'stage',
        'title',
        'is_completed',
        'position',
        'completed_at',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function demand()
    {
        return $this->belongsTo(Demand::class);
    }
}

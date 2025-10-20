<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ChecklistTemplate extends Model
{
    use HasUuids;

    protected $fillable = [
        'stage',
        'title',
        'position',
    ];
}

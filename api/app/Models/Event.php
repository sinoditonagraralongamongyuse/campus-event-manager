<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    public const CATEGORIES = [
        'Academic',
        'Cultural',
        'Sports',
        'Workshop',
        'Career',
        'Community',
    ];

    public const STATUSES = [
        'upcoming',
        'ongoing',
        'completed',
        'cancelled',
    ];

    protected $fillable = [
        'title',
        'category',
        'location',
        'organizer',
        'event_date',
        'event_time',
        'capacity',
        'status',
        'description',
    ];

    protected $casts = [
        'event_date' => 'date:Y-m-d',
        'capacity' => 'integer',
    ];
}

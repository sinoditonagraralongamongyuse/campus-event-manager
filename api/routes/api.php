<?php

use App\Http\Controllers\Api\EventController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'campus-manager-api',
        'timestamp' => now()->toIso8601String(),
    ]);
});

Route::apiResource('events', EventController::class);

<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RecommendationController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/student-form', [RecommendationController::class, 'showForm']);
Route::post('/recommend', [RecommendationController::class, 'recommend']);
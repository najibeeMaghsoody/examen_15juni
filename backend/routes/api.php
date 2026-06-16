<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

// Public routes (everyone)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
//Route::post('/contact', [ContactRequestController::class, 'store']);

// Protected routes (only authenticated users)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Only Owner routes
    Route::middleware('role:owner')->group(function () {
        Route::get('/admin/dashboard', function () {
            return response()->json(['message' => 'Owner Dashboard']);
        });
        Route::get('/admin/users', function () {
            return response()->json(['message' => 'All users']);
        });
    });

    // Only Instructor routes
    Route::middleware('role:instructor')->group(function () {
        Route::get('/instructor/dashboard', function () {
            return response()->json(['message' => 'Instructor Dashboard']);
        });
    });

    // Only Student routes
    Route::middleware('role:student')->group(function () {
        Route::get('/student/dashboard', function () {
            return response()->json(['message' => 'Student Dashboard']);
        });
    });
  
});
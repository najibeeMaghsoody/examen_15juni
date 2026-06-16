<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use App\Models\LessonCredit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\HasApiTokens;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        try {
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'student', // Veranderd van 'customer' naar 'student'
                'address' => $request->address,
                'phone' => $request->phone,
            ]);

            // Maak automatisch lesson_credits aan voor de nieuwe student
            LessonCredit::create([
                'student_id' => $user->id,
                'total_lessons' => 0,
                'used_lessons' => 0,
                'remaining_lessons' => 0,
            ]);

            /** @var \App\Models\User $user */
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Account succesvol aangemaakt',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'address' => $user->address,
                    'phone' => $user->phone,
                ],
                'token' => $token,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Er is iets misgegaan tijdens het registreren',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function login(LoginRequest $request)
    {
        try {
            $credentials = $request->only('email', 'password');

            if (!Auth::attempt($credentials)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Ongeldig emailadres of wachtwoord',
                ], 401);
            }

            /** @var \App\Models\User $user */
            $user = Auth::user();
            
            $user->tokens()->delete();
            
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Succesvol ingelogd',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'address' => $user->address,
                    'phone' => $user->phone,
                ],
                'token' => $token,
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Er is iets misgegaan tijdens het inloggen',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function logout(Request $request)
    {
        try {
            /** @var \App\Models\User $user */
            $user = $request->user();
            $request->user()->currentAccessToken()->delete();

            return response()->json([
                'success' => true,
                'message' => 'Succesvol uitgelogd',
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Er is iets misgegaan tijdens het uitloggen',
            ], 500);
        }
    }

    public function me(Request $request)
    {
        $user = $request->user();
        
        // Laad de lesson credits als de gebruiker een student is
        if ($user->role === 'student') {
            $user->load('lessonCredits');
        }
        
        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'address' => $user->address,
                'phone' => $user->phone,
                'lesson_credits' => $user->lessonCredits,
            ],
        ]);
    }
}
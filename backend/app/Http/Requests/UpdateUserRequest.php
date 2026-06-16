<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\Rule;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        $userId = $this->route('id');
        $user = $this->user();
        
        // Owner heeft volledige toegang, instructeur kan alleen studenten bijwerken
        if ($user->role === 'owner') {
            return true;
        }
        
        if ($user->role === 'instructor') {
            // Instructeur mag alleen studenten bijwerken
            $targetUser = \App\Models\User::find($userId);
            return $targetUser && $targetUser->role === 'student';
        }
        
        // Gebruiker mag alleen zijn eigen profiel bijwerken
        return $user->id == $userId;
    }

    public function rules(): array
    {
        $userId = $this->route('id');
        $user = $this->user();
        
        $rules = [
            'name' => 'sometimes|string|max:255',
            'email' => [
                'sometimes',
                'email',
                Rule::unique('users')->ignore($userId)
            ],
            'password' => 'sometimes|string|min:8|confirmed',
            'address' => 'nullable|string',
            'phone' => 'nullable|string|max:20',
        ];
        
        // Alleen owner kan rollen wijzigen
        if ($user->role === 'owner') {
            $rules['role'] = 'sometimes|in:owner,instructor,student';
        }
        
        return $rules;
    }

    public function messages(): array
    {
        return [
            'email.unique' => 'Dit emailadres is al in gebruik',
            'password.min' => 'Wachtwoord moet minimaal 8 karakters zijn',
            'password.confirmed' => 'Wachtwoorden komen niet overeen',
            'role.in' => 'Ongeldige rol',
            'phone.max' => 'Telefoonnummer mag maximaal 20 karakters zijn',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'success' => false,
            'message' => 'Validatiefout',
            'errors' => $validator->errors()
        ], 422));
    }
}
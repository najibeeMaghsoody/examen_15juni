<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Auth;

class BulkUpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Alleen owner kan bulk updates doen
        return Auth::check() && Auth::user()->role === 'owner';
    }

    public function rules(): array
    {
        return [
            'users' => 'required|array|min:1',
            'users.*.id' => 'required|exists:users,id',
            'users.*.role' => 'sometimes|in:owner,instructor,student',
            'users.*.name' => 'sometimes|string|max:255',
            'users.*.email' => 'sometimes|email|unique:users,email,' . $this->users['*.id'],
            'users.*.phone' => 'sometimes|string|max:20',
            'users.*.address' => 'sometimes|string',
        ];
    }

    public function messages(): array
    {
        return [
            'users.required' => 'Gebruikersarray is verplicht',
            'users.*.id.required' => 'Gebruiker ID is verplicht',
            'users.*.id.exists' => 'Gebruiker bestaat niet',
            'users.*.role.in' => 'Ongeldige rol',
            'users.*.email.unique' => 'Emailadres is al in gebruik',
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
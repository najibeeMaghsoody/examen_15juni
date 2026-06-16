<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Auth;

class SickReportRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();
        
        // Alleen instructeurs kunnen ziekmeldingen voor zichzelf maken
        // Owner kan ze bekijken maar niet aanmaken
        if ($this->isMethod('POST')) {
            return $user->role === 'instructor';
        }
        
        // Owner en instructeur kunnen bekijken/updaten
        return in_array($user->role, ['owner', 'instructor']);
    }

    public function rules(): array
    {
        return [
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string',
            'status' => 'sometimes|in:open,approved,rejected',
        ];
    }

    public function messages(): array
    {
        return [
            'start_date.required' => 'Startdatum is verplicht',
            'end_date.required' => 'Einddatum is verplicht',
            'end_date.after_or_equal' => 'Einddatum moet na of gelijk aan startdatum zijn',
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
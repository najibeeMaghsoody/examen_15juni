<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Auth;

class ExamRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();
        return in_array($user->role, ['owner', 'instructor']);
    }

    public function rules(): array
    {
        return [
            'student_id' => 'required|exists:users,id',
            'instructor_id' => 'required|exists:users,id',
            'exam_date' => 'required|date',
            'exam_type' => 'required|in:theory,practical',
            'result' => 'required|in:pending,passed,failed',
            'notes' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'student_id.required' => 'Student is verplicht',
            'student_id.exists' => 'Student bestaat niet',
            'instructor_id.required' => 'Instructeur is verplicht',
            'instructor_id.exists' => 'Instructeur bestaat niet',
            'exam_date.required' => 'Examen datum is verplicht',
            'exam_type.required' => 'Examen type is verplicht',
            'exam_type.in' => 'Ongeldig examen type',
            'result.required' => 'Resultaat is verplicht',
            'result.in' => 'Ongeldig resultaat',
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
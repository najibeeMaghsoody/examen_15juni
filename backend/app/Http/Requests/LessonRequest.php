<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Auth;

class LessonRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();
        
        if ($this->isMethod('POST')) {
            // Aanmaken: owner, instructeur, of student (alleen voor zichzelf)
            if ($user->role === 'student') {
                return $this->input('student_id') == $user->id;
            }
            return in_array($user->role, ['owner', 'instructor']);
        }
        
        // Update/Delete: owner of instructeur, of student (alleen eigen lessen)
        if ($user->role === 'student') {
            $lesson = \App\Models\Lesson::find($this->route('id'));
            return $lesson && $lesson->student_id == $user->id;
        }
        
        return in_array($user->role, ['owner', 'instructor']);
    }

    public function rules(): array
    {
        return [
            'student_id' => 'required|exists:users,id',
            'instructor_id' => 'required|exists:users,id',
            'car_id' => 'required|exists:cars,id',
            'lesson_date' => 'required|date|after_or_equal:today',
            'lesson_time' => 'required|date_format:H:i',
            'duration' => 'required|integer|min:30|max:180',
            'pickup_address' => 'required|string|max:255',
            'lesson_goal' => 'nullable|string',
            'topics' => 'nullable|string',
            'instructor_comment' => 'nullable|string',
            'student_comment' => 'nullable|string',
            'status' => 'sometimes|in:planned,completed,cancelled',
            'cancellation_reason' => 'required_if:status,cancelled|nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'student_id.required' => 'Student is verplicht',
            'student_id.exists' => 'Student bestaat niet',
            'instructor_id.required' => 'Instructeur is verplicht',
            'instructor_id.exists' => 'Instructeur bestaat niet',
            'car_id.required' => 'Auto is verplicht',
            'car_id.exists' => 'Auto bestaat niet',
            'lesson_date.required' => 'Datum is verplicht',
            'lesson_date.after_or_equal' => 'Datum moet vandaag of in de toekomst zijn',
            'lesson_time.required' => 'Tijd is verplicht',
            'duration.required' => 'Duur is verplicht',
            'duration.min' => 'Duur moet minimaal 30 minuten zijn',
            'duration.max' => 'Duur mag maximaal 180 minuten zijn',
            'pickup_address.required' => 'Ophaaladres is verplicht',
            'status.in' => 'Ongeldige status',
            'cancellation_reason.required_if' => 'Annuleringsreden is verplicht bij annuleren',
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
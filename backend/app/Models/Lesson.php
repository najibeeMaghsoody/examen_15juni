<?php
// app/Models/Lesson.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id', 'instructor_id', 'car_id', 'lesson_date', 'lesson_time',
        'duration', 'pickup_address', 'lesson_goal', 'topics', 
        'instructor_comment', 'student_comment', 'status', 'cancellation_reason'
    ];

    protected $casts = [
        'lesson_date' => 'date',
        'lesson_time' => 'datetime:H:i',
    ];

    public function student()
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function car()
    {
        return $this->belongsTo(Car::class);
    }

    // Accessor voor start en eind tijd
    public function getStartTimeAttribute()
    {
        return $this->lesson_time;
    }

    public function getEndTimeAttribute()
    {
        return $this->lesson_time->copy()->addMinutes($this->duration);
    }
}
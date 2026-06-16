<?php
// app/Models/User.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
   use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name', 'email', 'password', 'role', 'address', 'phone'
    ];

    protected $hidden = ['password', 'remember_token'];

    // Relaties
    public function lessonsAsStudent()
    {
        return $this->hasMany(Lesson::class, 'student_id');
    }

    public function lessonsAsInstructor()
    {
        return $this->hasMany(Lesson::class, 'instructor_id');
    }

    public function examsAsStudent()
    {
        return $this->hasMany(Exam::class, 'student_id');
    }

    public function examsAsInstructor()
    {
        return $this->hasMany(Exam::class, 'instructor_id');
    }

    public function announcements()
    {
        return $this->hasMany(Announcement::class, 'created_by');
    }

    public function sickReports()
    {
        return $this->hasMany(SickReport::class, 'instructor_id');
    }

    public function vacationPeriods()
    {
        return $this->hasMany(VacationPeriod::class, 'student_id');
    }

    public function lessonCredits()
    {
        return $this->hasOne(LessonCredit::class, 'student_id');
    }

    // Helpers
    public function isOwner()
    {
        return $this->role === 'owner';
    }

    public function isInstructor()
    {
        return $this->role === 'instructor';
    }

    public function isStudent()
    {
        return $this->role === 'student';
    }
}
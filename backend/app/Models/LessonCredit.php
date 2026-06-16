<?php
// app/Models/LessonCredit.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LessonCredit extends Model
{
    use HasFactory;

    protected $fillable = ['student_id', 'total_lessons', 'used_lessons', 'remaining_lessons'];

    public function student(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function useLesson(): bool
    {
        if ($this->remaining_lessons > 0) {
            $this->used_lessons++;
            $this->remaining_lessons--;
            $this->save();
            return true;
        }
        return false;
    }

    public function addLessons(int $amount): void
    {
        $this->total_lessons += $amount;
        $this->remaining_lessons += $amount;
        $this->save();
    }
}
<?php
// app/Models/Car.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    use HasFactory;

    protected $fillable = ['brand', 'model', 'license_plate', 'is_electric'];

    public function lessons()
    {
        return $this->hasMany(Lesson::class);
    }
}
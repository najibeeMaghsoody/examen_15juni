<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lessons', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('instructor_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('car_id')->constrained('cars')->onDelete('cascade');
            $table->date('lesson_date');
            $table->time('lesson_time');
            $table->integer('duration'); // in minuten
            $table->text('pickup_address');
            $table->text('lesson_goal')->nullable();
            $table->text('topics')->nullable();
            $table->text('instructor_comment')->nullable();
            $table->text('student_comment')->nullable();
            $table->enum('status', ['planned', 'completed', 'cancelled']);
            $table->text('cancellation_reason')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lessons');
    }
};
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category', 50)->default('Academic');
            $table->string('location');
            $table->string('organizer', 120)->nullable();
            $table->date('event_date');
            $table->string('event_time', 20)->nullable();
            $table->unsignedInteger('capacity')->nullable();
            $table->string('status', 20)->default('upcoming');
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};

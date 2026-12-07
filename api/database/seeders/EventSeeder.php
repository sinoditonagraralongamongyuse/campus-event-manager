<?php

namespace Database\Seeders;

use App\Models\Event;
use Illuminate\Database\Seeder;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        if (Event::query()->exists()) {
            return;
        }

        $events = [
            [
                'title' => 'Fall Tech & Innovation Expo',
                'category' => 'Academic',
                'location' => 'Engineering Atrium',
                'organizer' => 'Computer Science Society',
                'event_date' => now()->addDays(4)->format('Y-m-d'),
                'event_time' => '10:00',
                'capacity' => 220,
                'status' => 'upcoming',
                'description' => 'Student capstone prototypes, robotics demos, and faculty lightning talks open to all departments.',
            ],
            [
                'title' => 'UI/UX Prototyping Workshop',
                'category' => 'Workshop',
                'location' => 'Design Studio 3B',
                'organizer' => 'Product Design Guild',
                'event_date' => now()->addDays(7)->format('Y-m-d'),
                'event_time' => '14:30',
                'capacity' => 45,
                'status' => 'upcoming',
                'description' => 'Hands-on Figma and design-system sprint covering accessible component patterns for student apps.',
            ],
            [
                'title' => 'Campus Career & Internship Fair',
                'category' => 'Career',
                'location' => 'University Sports Pavilion',
                'organizer' => 'Career Development Office',
                'event_date' => now()->addDays(12)->format('Y-m-d'),
                'event_time' => '09:00',
                'capacity' => 500,
                'status' => 'upcoming',
                'description' => 'Meet 40+ engineering, finance, and creative employers offering summer internships and graduate roles.',
            ],
            [
                'title' => 'Acoustic Night Under the Quad',
                'category' => 'Cultural',
                'location' => 'Central Lawn Amphitheater',
                'organizer' => 'Campus Arts Collective',
                'event_date' => now()->format('Y-m-d'),
                'event_time' => '18:30',
                'capacity' => 180,
                'status' => 'ongoing',
                'description' => 'Live acoustic sets by student bands, spoken word performances, and warm cider stands.',
            ],
            [
                'title' => 'Inter-Department Futsal Finals',
                'category' => 'Sports',
                'location' => 'West Recreation Court',
                'organizer' => 'Athletics Union',
                'event_date' => now()->addDays(19)->format('Y-m-d'),
                'event_time' => '16:00',
                'capacity' => 300,
                'status' => 'upcoming',
                'description' => 'Championship match between Engineering United and Business Titans with trophy ceremony.',
            ],
            [
                'title' => 'Green Campus Tree-Planting Drive',
                'category' => 'Community',
                'location' => 'North Botanical Walkway',
                'organizer' => 'Eco Volunteers',
                'event_date' => now()->subDays(5)->format('Y-m-d'),
                'event_time' => '08:00',
                'capacity' => 90,
                'status' => 'completed',
                'description' => 'Planted 65 native shade saplings along the commuter bike path with student volunteers.',
            ],
        ];

        foreach ($events as $event) {
            Event::create($event);
        }
    }
}

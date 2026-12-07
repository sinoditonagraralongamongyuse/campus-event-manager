<?php

namespace Tests\Feature;

use App\Models\Event;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EventApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_ok(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertJsonPath('status', 'ok')
            ->assertJsonPath('service', 'campus-manager-api');
    }

    public function test_can_create_list_filter_update_and_delete_events(): void
    {
        $createResponse = $this->postJson('/api/events', [
            'title' => 'Laravel Architecture Seminar',
            'category' => 'Academic',
            'location' => 'Hall A-102',
            'organizer' => 'Engineering Club',
            'event_date' => '2026-12-20',
            'event_time' => '15:00',
            'capacity' => 80,
            'status' => 'upcoming',
            'description' => 'Comparing headless JSON APIs with monolithic setups.',
        ]);

        $createResponse->assertCreated()
            ->assertJsonPath('data.title', 'Laravel Architecture Seminar')
            ->assertJsonPath('data.category', 'Academic')
            ->assertJsonPath('data.capacity', 80);

        $eventId = $createResponse->json('data.id');

        Event::create([
            'title' => 'Winter Music Gala',
            'category' => 'Cultural',
            'location' => 'Grand Theater',
            'event_date' => '2026-12-24',
            'status' => 'upcoming',
        ]);

        $this->getJson('/api/events?category=Academic&search=Laravel')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $eventId)
            ->assertJsonPath('meta.total', 2)
            ->assertJsonPath('meta.filtered_total', 1);

        $this->getJson("/api/events/{$eventId}")
            ->assertOk()
            ->assertJsonPath('data.location', 'Hall A-102');

        $this->putJson("/api/events/{$eventId}", [
            'status' => 'ongoing',
            'capacity' => 100,
        ])
            ->assertOk()
            ->assertJsonPath('data.status', 'ongoing')
            ->assertJsonPath('data.capacity', 100);

        $this->deleteJson("/api/events/{$eventId}")
            ->assertOk()
            ->assertJsonPath('message', 'Campus event deleted successfully.');

        $this->getJson("/api/events/{$eventId}")
            ->assertNotFound();
    }

    public function test_validation_errors_are_returned_as_422_json(): void
    {
        $this->postJson('/api/events', [
            'title' => '',
            'category' => 'InvalidCategory',
            'location' => '',
            'event_date' => 'not-a-date',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['title', 'category', 'location', 'event_date']);
    }
}

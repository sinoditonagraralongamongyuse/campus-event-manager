<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEventRequest;
use App\Http\Requests\UpdateEventRequest;
use App\Http\Resources\EventResource;
use App\Models\Event;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EventController extends Controller
{
    /**
     * List campus events with optional search, category, status, and sort filters.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Event::query();

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($subQuery) use ($search) {
                $subQuery->where('title', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%")
                    ->orWhere('organizer', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($category = $request->query('category')) {
            if ($category !== 'All') {
                $query->where('category', $category);
            }
        }

        if ($status = $request->query('status')) {
            if ($status !== 'all') {
                $query->where('status', $status);
            }
        }

        $direction = $request->query('sort') === 'latest' ? 'desc' : 'asc';
        $events = $query->orderBy('event_date', $direction)
            ->orderBy('event_time', $direction)
            ->orderBy('id', 'desc')
            ->get();

        $allEvents = Event::query()->select(['status', 'capacity'])->get();
        $countsByStatus = collect(Event::STATUSES)
            ->mapWithKeys(fn (string $statusKey) => [
                $statusKey => $allEvents->where('status', $statusKey)->count(),
            ]);

        return response()->json([
            'data' => EventResource::collection($events),
            'meta' => [
                'total' => $allEvents->count(),
                'filtered_total' => $events->count(),
                'total_capacity' => (int) $allEvents->sum('capacity'),
                'counts_by_status' => $countsByStatus,
                'categories' => Event::CATEGORIES,
                'statuses' => Event::STATUSES,
            ],
        ], 200);
    }

    /**
     * Create a new campus event.
     */
    public function store(StoreEventRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $validated['status'] = $validated['status'] ?? 'upcoming';

        $event = Event::create($validated);

        return response()->json([
            'message' => 'Campus event created successfully.',
            'data' => new EventResource($event),
        ], 201);
    }

    /**
     * Return a single campus event by ID.
     */
    public function show(Event $event): JsonResponse
    {
        return response()->json([
            'data' => new EventResource($event),
        ], 200);
    }

    /**
     * Update an existing campus event.
     */
    public function update(UpdateEventRequest $request, Event $event): JsonResponse
    {
        $event->update($request->validated());

        return response()->json([
            'message' => 'Campus event updated successfully.',
            'data' => new EventResource($event->fresh()),
        ], 200);
    }

    /**
     * Remove a campus event.
     */
    public function destroy(Event $event): JsonResponse
    {
        $event->delete();

        return response()->json([
            'message' => 'Campus event deleted successfully.',
        ], 200);
    }
}

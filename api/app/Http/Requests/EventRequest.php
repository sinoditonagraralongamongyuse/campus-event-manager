<?php

namespace App\Http\Requests;

use App\Models\Event;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class EventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Build shared validation rules for creating or updating an event.
     */
    protected function sharedRules(bool $isUpdate = false): array
    {
        $requiredRule = $isUpdate ? ['sometimes', 'required'] : ['required'];

        return [
            'title' => [...$requiredRule, 'string', 'max:255'],
            'category' => [...$requiredRule, 'string', Rule::in(Event::CATEGORIES)],
            'location' => [...$requiredRule, 'string', 'max:255'],
            'organizer' => ['nullable', 'string', 'max:120'],
            'event_date' => [...$requiredRule, 'date'],
            'event_time' => ['nullable', 'string', 'max:20'],
            'capacity' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'status' => ['sometimes', 'required', 'string', Rule::in(Event::STATUSES)],
            'description' => ['nullable', 'string', 'max:3000'],
        ];
    }
}

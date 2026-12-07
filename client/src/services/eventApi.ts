import type {
  CampusEvent,
  EventFilters,
  EventPayload,
  EventsListResponse,
  ValidationErrors,
} from '../types/event';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000/api';

export class ApiValidationError extends Error {
  errors: ValidationErrors;

  constructor(message: string, errors: ValidationErrors) {
    super(message);
    this.name = 'ApiValidationError';
    this.errors = errors;
  }
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  const text = await response.text();
  if (!text) return null;
  return JSON.parse(text) as T;
}

export async function fetchEvents(filters: EventFilters): Promise<EventsListResponse> {
  const params = new URLSearchParams();
  if (filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.category !== 'All') params.set('category', filters.category);
  if (filters.status !== 'all') params.set('status', filters.status);
  params.set('sort', filters.sort);

  const query = params.toString();
  const url = `${API_BASE_URL}/events${query ? `?${query}` : ''}`;

  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Unable to load events (HTTP ${response.status}).`);
  }

  const payload = await parseJsonSafe<EventsListResponse>(response);
  if (!payload) {
    throw new Error('Received empty response from API.');
  }

  return payload;
}

export async function saveEvent(
  payload: EventPayload,
  editingId: number | null
): Promise<{ message: string; data: CampusEvent }> {
  const url = editingId
    ? `${API_BASE_URL}/events/${editingId}`
    : `${API_BASE_URL}/events`;

  const response = await fetch(url, {
    method: editingId ? 'PUT' : 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const body = await parseJsonSafe<{
    message?: string;
    data?: CampusEvent;
    errors?: ValidationErrors;
  }>(response);

  if (response.status === 422 && body?.errors) {
    throw new ApiValidationError(
      body.message ?? 'Please review the highlighted fields.',
      body.errors
    );
  }

  if (!response.ok || !body?.data) {
    throw new Error(body?.message ?? `Failed to save event (HTTP ${response.status}).`);
  }

  return {
    message: body.message ?? 'Saved successfully.',
    data: body.data,
  };
}

export async function deleteEvent(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/events/${id}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    const body = await parseJsonSafe<{ message?: string }>(response);
    throw new Error(body?.message ?? `Failed to delete event (HTTP ${response.status}).`);
  }
}

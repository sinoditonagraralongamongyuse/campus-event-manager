export type EventCategory =
  | 'Academic'
  | 'Cultural'
  | 'Sports'
  | 'Workshop'
  | 'Career'
  | 'Community';

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export const EVENT_CATEGORIES: EventCategory[] = [
  'Academic',
  'Cultural',
  'Sports',
  'Workshop',
  'Career',
  'Community',
];

export const EVENT_STATUSES: EventStatus[] = [
  'upcoming',
  'ongoing',
  'completed',
  'cancelled',
];

export const STATUS_LABELS: Record<EventStatus, string> = {
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export interface CampusEvent {
  id: number;
  title: string;
  category: EventCategory;
  location: string;
  organizer: string | null;
  event_date: string;
  event_time: string | null;
  capacity: number | null;
  status: EventStatus;
  description: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface EventPayload {
  title: string;
  category: EventCategory;
  location: string;
  organizer: string | null;
  event_date: string;
  event_time: string | null;
  capacity: number | null;
  status: EventStatus;
  description: string | null;
}

export interface EventsMeta {
  total: number;
  filtered_total: number;
  total_capacity: number;
  counts_by_status: Record<EventStatus, number>;
}

export interface EventsListResponse {
  data: CampusEvent[];
  meta: EventsMeta;
}

export interface EventFilters {
  search: string;
  category: 'All' | EventCategory;
  status: 'all' | EventStatus;
  sort: 'soonest' | 'latest';
}

export type ValidationErrors = Record<string, string[]>;

import {
  EVENT_CATEGORIES,
  EVENT_STATUSES,
  STATUS_LABELS,
  type EventCategory,
  type EventFilters,
  type EventStatus,
} from '../types/event';

interface FilterToolbarProps {
  filters: EventFilters;
  onChange: (next: EventFilters) => void;
  filteredCount: number;
  totalCount: number;
}

export function FilterToolbar({
  filters,
  onChange,
  filteredCount,
  totalCount,
}: FilterToolbarProps) {
  const categories: Array<'All' | EventCategory> = ['All', ...EVENT_CATEGORIES];

  return (
    <section className="toolbar" aria-label="Filter and search events">
      <div className="toolbar-top">
        <div className="search-box">
          <svg
            className="search-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search by title, venue, or organizer..."
            aria-label="Search events"
          />
        </div>

        <div className="toolbar-selects">
          <select
            value={filters.status}
            onChange={(e) =>
              onChange({ ...filters, status: e.target.value as 'all' | EventStatus })
            }
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            {EVENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>

          <select
            value={filters.sort}
            onChange={(e) =>
              onChange({ ...filters, sort: e.target.value as 'soonest' | 'latest' })
            }
            aria-label="Sort events"
          >
            <option value="soonest">Soonest first</option>
            <option value="latest">Latest first</option>
          </select>
        </div>
      </div>

      <div className="toolbar-bottom">
        <div className="category-pills" role="tablist" aria-label="Categories">
          {categories.map((category) => {
            const active = filters.category === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`pill ${active ? 'is-active' : ''}`}
                onClick={() => onChange({ ...filters, category })}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="results-count">
          Showing <strong>{filteredCount}</strong> of {totalCount}
        </span>
      </div>
    </section>
  );
}

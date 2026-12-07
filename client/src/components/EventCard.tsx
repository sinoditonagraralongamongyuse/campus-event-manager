import { STATUS_LABELS, type CampusEvent } from '../types/event';
import { formatDateParts, formatTime12h } from '../utils/date';

interface EventCardProps {
  event: CampusEvent;
  isConfirmingDelete: boolean;
  isDeleting: boolean;
  onEdit: (event: CampusEvent) => void;
  onRequestDelete: (id: number) => void;
  onCancelDelete: () => void;
  onConfirmDelete: (id: number) => void;
}

export function EventCard({
  event,
  isConfirmingDelete,
  isDeleting,
  onEdit,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
}: EventCardProps) {
  const dateInfo = formatDateParts(event.event_date);
  const formattedTime = formatTime12h(event.event_time);

  return (
    <article className={`event-card status-${event.status}`}>
      <div className="card-header">
        <div className="card-badges">
          <span className={`category-tag cat-${event.category.toLowerCase()}`}>
            {event.category}
          </span>
          <span className={`status-pill status-${event.status}`}>
            {STATUS_LABELS[event.status]}
          </span>
        </div>

        <div className="date-chip" title={dateInfo.full}>
          <span className="date-chip-month">{dateInfo.month}</span>
          <span className="date-chip-day">{dateInfo.day}</span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{event.title}</h3>
        {event.description && <p className="card-description">{event.description}</p>}

        <dl className="card-meta">
          <div className="meta-row">
            <dt>Schedule</dt>
            <dd>
              {dateInfo.full}
              {formattedTime ? ` · ${formattedTime}` : ''}
            </dd>
          </div>
          <div className="meta-row">
            <dt>Venue</dt>
            <dd>{event.location}</dd>
          </div>
          {event.organizer && (
            <div className="meta-row">
              <dt>Host</dt>
              <dd>{event.organizer}</dd>
            </div>
          )}
          {event.capacity !== null && (
            <div className="meta-row">
              <dt>Capacity</dt>
              <dd className="mono">{event.capacity} seats</dd>
            </div>
          )}
        </dl>
      </div>

      <footer className="card-footer">
        {isConfirmingDelete ? (
          <div className="delete-confirm">
            <span>Remove this event?</span>
            <div className="delete-confirm-actions">
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => onConfirmDelete(event.id)}
                disabled={isDeleting}
              >
                {isDeleting ? 'Removing...' : 'Confirm'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={onCancelDelete}
                disabled={isDeleting}
              >
                Keep
              </button>
            </div>
          </div>
        ) : (
          <div className="card-actions">
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => onEdit(event)}
            >
              Edit details
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ghost-danger"
              onClick={() => onRequestDelete(event.id)}
            >
              Delete
            </button>
          </div>
        )}
      </footer>
    </article>
  );
}

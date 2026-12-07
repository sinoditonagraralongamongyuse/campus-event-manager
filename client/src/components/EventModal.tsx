import { useEffect, useState } from 'react';
import {
  EVENT_CATEGORIES,
  EVENT_STATUSES,
  STATUS_LABELS,
  type CampusEvent,
  type EventCategory,
  type EventPayload,
  type EventStatus,
  type ValidationErrors,
} from '../types/event';

interface EventModalProps {
  isOpen: boolean;
  editingEvent: CampusEvent | null;
  isSubmitting: boolean;
  errors: ValidationErrors;
  onClose: () => void;
  onSubmit: (payload: EventPayload) => Promise<void>;
}

export function EventModal({
  isOpen,
  editingEvent,
  isSubmitting,
  errors,
  onClose,
  onSubmit,
}: EventModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('Academic');
  const [status, setStatus] = useState<EventStatus>('upcoming');
  const [location, setLocation] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [capacity, setCapacity] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    if (editingEvent) {
      setTitle(editingEvent.title);
      setCategory(editingEvent.category);
      setStatus(editingEvent.status);
      setLocation(editingEvent.location);
      setOrganizer(editingEvent.organizer ?? '');
      setEventDate(editingEvent.event_date.slice(0, 10));
      setEventTime(editingEvent.event_time ?? '');
      setCapacity(editingEvent.capacity !== null ? String(editingEvent.capacity) : '');
      setDescription(editingEvent.description ?? '');
    } else {
      setTitle('');
      setCategory('Academic');
      setStatus('upcoming');
      setLocation('');
      setOrganizer('');
      setEventDate('');
      setEventTime('');
      setCapacity('');
      setDescription('');
    }
  }, [editingEvent, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const fieldError = (name: string) => errors[name]?.[0];

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsedCapacity = capacity.trim() === '' ? null : Number(capacity);

    await onSubmit({
      title: title.trim(),
      category,
      status,
      location: location.trim(),
      organizer: organizer.trim() || null,
      event_date: eventDate,
      event_time: eventTime.trim() || null,
      capacity: Number.isNaN(parsedCapacity) ? null : parsedCapacity,
      description: description.trim() || null,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="modal-kicker">
              {editingEvent ? `Editing #${editingEvent.id}` : 'Schedule Activity'}
            </p>
            <h2 id="modal-title">
              {editingEvent ? 'Update campus event' : 'Create campus event'}
            </h2>
          </div>

          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <form className="modal-form" onSubmit={handleFormSubmit} noValidate>
          <div className={`field ${fieldError('title') ? 'has-error' : ''}`}>
            <label htmlFor="event-title">Event title *</label>
            <input
              id="event-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Robotics Showcase & Demo Day"
              autoFocus
            />
            {fieldError('title') && <p className="field-error">{fieldError('title')}</p>}
          </div>

          <div className="field-row">
            <div className={`field ${fieldError('category') ? 'has-error' : ''}`}>
              <label htmlFor="event-category">Category *</label>
              <select
                id="event-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
              >
                {EVENT_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {fieldError('category') && (
                <p className="field-error">{fieldError('category')}</p>
              )}
            </div>

            <div className={`field ${fieldError('status') ? 'has-error' : ''}`}>
              <label htmlFor="event-status">Status *</label>
              <select
                id="event-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as EventStatus)}
              >
                {EVENT_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {STATUS_LABELS[item]}
                  </option>
                ))}
              </select>
              {fieldError('status') && (
                <p className="field-error">{fieldError('status')}</p>
              )}
            </div>
          </div>

          <div className="field-row">
            <div className={`field ${fieldError('location') ? 'has-error' : ''}`}>
              <label htmlFor="event-location">Location / Venue *</label>
              <input
                id="event-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Innovation Hall 201"
              />
              {fieldError('location') && (
                <p className="field-error">{fieldError('location')}</p>
              )}
            </div>

            <div className={`field ${fieldError('organizer') ? 'has-error' : ''}`}>
              <label htmlFor="event-organizer">Organizer</label>
              <input
                id="event-organizer"
                type="text"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                placeholder="e.g. Student Union"
              />
              {fieldError('organizer') && (
                <p className="field-error">{fieldError('organizer')}</p>
              )}
            </div>
          </div>

          <div className="field-row field-row-3">
            <div className={`field ${fieldError('event_date') ? 'has-error' : ''}`}>
              <label htmlFor="event-date">Date *</label>
              <input
                id="event-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
              {fieldError('event_date') && (
                <p className="field-error">{fieldError('event_date')}</p>
              )}
            </div>

            <div className={`field ${fieldError('event_time') ? 'has-error' : ''}`}>
              <label htmlFor="event-time">Start time</label>
              <input
                id="event-time"
                type="time"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
              />
              {fieldError('event_time') && (
                <p className="field-error">{fieldError('event_time')}</p>
              )}
            </div>

            <div className={`field ${fieldError('capacity') ? 'has-error' : ''}`}>
              <label htmlFor="event-capacity">Capacity</label>
              <input
                id="event-capacity"
                type="number"
                min={1}
                max={100000}
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                placeholder="e.g. 120"
              />
              {fieldError('capacity') && (
                <p className="field-error">{fieldError('capacity')}</p>
              )}
            </div>
          </div>

          <div className={`field ${fieldError('description') ? 'has-error' : ''}`}>
            <label htmlFor="event-description">Description</label>
            <textarea
              id="event-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Key agenda points, speakers, or registration notes..."
            />
            {fieldError('description') && (
              <p className="field-error">{fieldError('description')}</p>
            )}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting
                ? 'Saving...'
                : editingEvent
                  ? 'Save changes'
                  : 'Publish event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

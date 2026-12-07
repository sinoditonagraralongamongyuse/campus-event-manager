import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { EventCard } from './components/EventCard';
import { EventModal } from './components/EventModal';
import { FilterToolbar } from './components/FilterToolbar';
import { StatsBar } from './components/StatsBar';
import {
  API_BASE_URL,
  ApiValidationError,
  deleteEvent,
  fetchEvents,
  saveEvent,
} from './services/eventApi';
import type {
  CampusEvent,
  EventFilters,
  EventPayload,
  EventsMeta,
  ValidationErrors,
} from './types/event';

interface ToastNotice {
  type: 'success' | 'error';
  text: string;
}

const DEFAULT_META: EventsMeta = {
  total: 0,
  filtered_total: 0,
  total_capacity: 0,
  counts_by_status: {
    upcoming: 0,
    ongoing: 0,
    completed: 0,
    cancelled: 0,
  },
};

const INITIAL_FILTERS: EventFilters = {
  search: '',
  category: 'All',
  status: 'all',
  sort: 'soonest',
};

function App() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [meta, setMeta] = useState<EventsMeta>(DEFAULT_META);
  const [filters, setFilters] = useState<EventFilters>(INITIAL_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [notice, setNotice] = useState<ToastNotice | null>(null);

  const loadEvents = useCallback(async (activeFilters: EventFilters) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const response = await fetchEvents(activeFilters);
      setEvents(response.data);
      setMeta(response.meta);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to connect to Campus Manager API.';
      setLoadError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadEvents(filters);
    }, filters.search ? 220 : 0);

    return () => window.clearTimeout(timer);
  }, [filters, loadEvents]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const openCreateModal = () => {
    setEditingEvent(null);
    setValidationErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (event: CampusEvent) => {
    setEditingEvent(event);
    setValidationErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
    setValidationErrors({});
  };

  const handleSave = async (payload: EventPayload) => {
    setIsSubmitting(true);
    setValidationErrors({});

    try {
      const result = await saveEvent(payload, editingEvent?.id ?? null);
      closeModal();
      setNotice({ type: 'success', text: result.message });
      await loadEvents(filters);
    } catch (error) {
      if (error instanceof ApiValidationError) {
        setValidationErrors(error.errors);
      } else {
        setNotice({
          type: 'error',
          text: error instanceof Error ? error.message : 'Could not save campus event.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteEvent(id);
      setConfirmDeleteId(null);
      setNotice({ type: 'success', text: 'Campus event removed.' });
      await loadEvents(filters);
    } catch (error) {
      setNotice({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to delete event.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              CM
            </span>
            <div>
              <h1>Campus Manager</h1>
              <p>Decoupled Activity &amp; Event Directory</p>
            </div>
          </div>

          <div className="topbar-actions">
            <span
              className={`api-pill ${loadError ? 'is-offline' : 'is-online'}`}
              title={`API endpoint: ${API_BASE_URL}`}
            >
              <span className="api-dot" />
              {loadError ? 'API Unreachable' : 'JSON API Connected'}
            </span>
            <button type="button" className="btn btn-primary" onClick={openCreateModal}>
              + New Event
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {notice && (
          <div className={`toast toast-${notice.type}`} role="status">
            <span>{notice.text}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        <StatsBar meta={meta} />

        <FilterToolbar
          filters={filters}
          onChange={setFilters}
          filteredCount={events.length}
          totalCount={meta.total}
        />

        {isLoading ? (
          <div className="state-box">
            <div className="spinner" aria-hidden="true" />
            <p>Loading campus schedule...</p>
          </div>
        ) : loadError ? (
          <div className="state-box state-error">
            <h3>Could not reach the Laravel JSON API</h3>
            <p>
              {loadError} Verify the backend server is listening at{' '}
              <code>{API_BASE_URL}</code>.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => void loadEvents(filters)}
            >
              Retry connection
            </button>
          </div>
        ) : events.length === 0 ? (
          <div className="state-box">
            <h3>No matching campus events</h3>
            <p>
              {meta.total === 0
                ? 'Start by publishing your first campus activity.'
                : 'Try clearing your search term or switching category/status filters.'}
            </p>
            {meta.total > 0 ? (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setFilters(INITIAL_FILTERS)}
              >
                Reset filters
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={openCreateModal}>
                + Publish first event
              </button>
            )}
          </div>
        ) : (
          <section className="events-grid" aria-label="Campus events directory">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isConfirmingDelete={confirmDeleteId === event.id}
                isDeleting={deletingId === event.id}
                onEdit={openEditModal}
                onRequestDelete={setConfirmDeleteId}
                onCancelDelete={() => setConfirmDeleteId(null)}
                onConfirmDelete={handleConfirmDelete}
              />
            ))}
          </section>
        )}
      </main>

      <EventModal
        isOpen={isModalOpen}
        editingEvent={editingEvent}
        isSubmitting={isSubmitting}
        errors={validationErrors}
        onClose={closeModal}
        onSubmit={handleSave}
      />
    </div>
  );
}

export default App;

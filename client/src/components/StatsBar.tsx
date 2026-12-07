import type { EventsMeta } from '../types/event';

interface StatsBarProps {
  meta: EventsMeta;
}

export function StatsBar({ meta }: StatsBarProps) {
  const upcomingCount = meta.counts_by_status?.upcoming ?? 0;
  const ongoingCount = meta.counts_by_status?.ongoing ?? 0;

  return (
    <section className="stats-grid" aria-label="Campus summary metrics">
      <div className="stat-card">
        <span className="stat-label">Total Events</span>
        <strong className="stat-value">{meta.total}</strong>
        <span className="stat-hint">Across all departments</span>
      </div>

      <div className="stat-card">
        <span className="stat-label">Upcoming</span>
        <strong className="stat-value stat-indigo">{upcomingCount}</strong>
        <span className="stat-hint">Scheduled ahead</span>
      </div>

      <div className="stat-card">
        <span className="stat-label">Active Now</span>
        <strong className="stat-value stat-emerald">{ongoingCount}</strong>
        <span className="stat-hint">Currently running</span>
      </div>

      <div className="stat-card">
        <span className="stat-label">Total Seats</span>
        <strong className="stat-value stat-amber">
          {meta.total_capacity.toLocaleString()}
        </strong>
        <span className="stat-hint">Combined venue capacity</span>
      </div>
    </section>
  );
}

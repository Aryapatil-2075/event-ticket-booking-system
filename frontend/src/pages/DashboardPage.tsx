import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { BookButton } from '../components/BookButton';
import { EventTable } from '../components/EventTable';
import { SearchFilters } from '../components/SearchFilters';
import type { EventItem } from '../types';

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export function DashboardPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadEvents(search?: Record<string, string>): Promise<void> {
    setLoading(true);
    setError(null);
    try {
      setEvents(search ? await api.searchEvents(search) : await api.listEvents());
    } catch (err) {
      setError(errorMessage(err, 'Could not load events'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleBook(event: EventItem, tickets: number): Promise<void> {
    setMessage(null);
    setError(null);
    try {
      await api.bookTickets(event._id, tickets);
      setMessage(`Booked ${tickets} ticket(s) for ${event.name}.`);
      await loadEvents();
    } catch (err) {
      setError(errorMessage(err, 'Booking failed'));
    }
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold">Upcoming events</h1>
      <SearchFilters onSearch={loadEvents} />
      {message && <p className="rounded bg-green-50 p-2 text-sm text-green-700">{message}</p>}
      {error && <p role="alert" className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
      {loading && <p className="text-sm text-gray-500">Loading events…</p>}
      {!loading && events.length === 0 && <p className="text-sm text-gray-500">No upcoming events match.</p>}
      {!loading && events.length > 0 && (
        <EventTable
          events={events}
          renderAction={(event) => (
            <BookButton event={event} onBook={(tickets) => handleBook(event, tickets)} />
          )}
        />
      )}
    </section>
  );
}
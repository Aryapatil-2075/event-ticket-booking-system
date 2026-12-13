import { useEffect, useState } from 'react';
import { api, type EventPayload } from '../api/client';
import { AdminEventForm } from '../components/AdminEventForm';
import type { EventItem } from '../types';

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export function AdminPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [seatInputs, setSeatInputs] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load(): Promise<void> {
    try {
      setEvents(await api.listEvents());
    } catch (err) {
      setError(errorMessage(err, 'Could not load events'));
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openNew(): void {
    setEditing(null);
    setFormOpen(true);
    setMessage(null);
  }

  function openEdit(event: EventItem): void {
    setEditing(event);
    setFormOpen(true);
    setMessage(null);
  }

  function closeForm(): void {
    setEditing(null);
    setFormOpen(false);
  }

  // Errors are thrown so the form can show them next to the fields.
  async function saveEvent(payload: EventPayload): Promise<void> {
    if (editing) {
      await api.updateEvent(editing._id, payload);
    } else {
      await api.createEvent(payload);
    }
    closeForm();
    setMessage('Event saved.');
    await load();
  }

  async function deleteEvent(event: EventItem): Promise<void> {
    if (!window.confirm(`Delete ${event.name}?`)) return;
    setMessage(null);
    setError(null);
    try {
      await api.deleteEvent(event._id);
      setMessage(`Deleted ${event.name}.`);
      await load();
    } catch (err) {
      setError(errorMessage(err, 'Could not delete event'));
    }
  }

  async function addSeats(event: EventItem): Promise<void> {
    const seats = Number(seatInputs[event._id]);
    setMessage(null);
    setError(null);
    try {
      await api.addSeats(event._id, seats);
      setSeatInputs((current) => ({ ...current, [event._id]: '' }));
      setMessage(`Added ${seats} seats to ${event.name}.`);
      await load();
    } catch (err) {
      setError(errorMessage(err, 'Could not add seats'));
    }
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Manage events</h1>
        <button type="button" onClick={openNew}
          className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
          New event
        </button>
      </div>

      {formOpen && (
        <AdminEventForm
          key={editing?._id ?? 'new'}
          initial={editing ?? undefined}
          onSubmit={saveEvent}
          onCancel={closeForm}
        />
      )}

      {message && <p className="rounded bg-green-50 p-2 text-sm text-green-700">{message}</p>}
      {error && <p role="alert" className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Date and time</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Seats left</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {events.map((event) => (
              <tr key={event._id}>
                <td className="whitespace-nowrap px-4 py-3 font-mono">{event.eventCode}</td>
                <td className="px-4 py-3">{event.name}</td>
                <td className="whitespace-nowrap px-4 py-3">{new Date(event.date).toLocaleString()}</td>
                <td className="px-4 py-3">₹{event.price}</td>
                <td className="px-4 py-3">{event.seatsAvailable}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => openEdit(event)}
                      className="rounded border border-gray-300 px-3 py-1 hover:bg-gray-50">Edit</button>
                    <button type="button" onClick={() => deleteEvent(event)}
                      className="rounded border border-red-300 px-3 py-1 text-red-700 hover:bg-red-50">Delete</button>
                    <input
                      type="number"
                      min={1}
                      aria-label={`Seats to add for ${event.name}`}
                      value={seatInputs[event._id] ?? ''}
                      onChange={(e) => setSeatInputs((current) => ({ ...current, [event._id]: e.target.value }))}
                      className="w-20 rounded border border-gray-300 px-2 py-1"
                    />
                    <button type="button" onClick={() => addSeats(event)} disabled={!seatInputs[event._id]}
                      className="rounded bg-indigo-600 px-3 py-1 text-white hover:bg-indigo-700 disabled:bg-gray-300">
                      Add seats
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Booking } from '../types';

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

/** A booking can be cancelled only while it is confirmed and its event hasn't started. */
export function canCancel(booking: Booking, now: Date = new Date()): boolean {
  return booking.status === 'confirmed' && booking.event !== null && new Date(booking.event.date) > now;
}

export function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load(): Promise<void> {
    try {
      setBookings(await api.myBookings());
    } catch (err) {
      setError(errorMessage(err, 'Could not load bookings'));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCancel(bookingId: string): Promise<void> {
    setError(null);
    try {
      await api.cancelBooking(bookingId);
      await load();
    } catch (err) {
      setError(errorMessage(err, 'Cancellation failed'));
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">My bookings</h1>
      {error && <p role="alert" className="mb-4 rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
      {bookings.length === 0 && <p className="text-sm text-gray-500">You have no bookings yet.</p>}
      <ul className="space-y-4">
        {bookings.map((booking) => (
          <li key={booking._id} className="rounded-xl bg-white p-5 shadow">
            <h2 className="font-semibold">{booking.event?.name ?? 'Event removed'}</h2>
            <p className="text-sm text-gray-600">
              {booking.tickets} ticket(s) · ₹{booking.totalPrice} · {booking.status}
            </p>
            {booking.event && <p className="text-sm">{new Date(booking.event.date).toLocaleString()}</p>}
            {canCancel(booking) && (
              <button type="button" onClick={() => handleCancel(booking._id)}
                className="mt-3 rounded border border-red-300 px-3 py-1 text-sm text-red-700 hover:bg-red-50">
                Cancel
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

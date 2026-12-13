import { useState } from 'react';
import type { EventItem } from '../types';

interface Props {
  event: EventItem;
  onBook: (tickets: number) => void;
  now?: Date;
}

export function BookButton({ event, onBook, now = new Date() }: Props) {
  const [tickets, setTickets] = useState(1);
  const soldOut = event.seatsAvailable <= 0;
  const started = new Date(event.date) <= now;
  const disabled = soldOut || started;
  const reason = started ? 'Event has started' : soldOut ? 'Sold out' : null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={`tickets-${event._id}`} className="text-sm text-gray-600">Tickets</label>
      <input
        id={`tickets-${event._id}`}
        type="number"
        min={1}
        max={Math.max(event.seatsAvailable, 1)}
        value={tickets}
        onChange={(e) => setTickets(Number(e.target.value))}
        disabled={disabled}
        className="w-20 rounded border border-gray-300 px-2 py-1"
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => onBook(tickets)}
        className="rounded bg-indigo-600 px-4 py-1.5 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Book
      </button>
      {reason && <span className="text-sm text-gray-500">{reason}</span>}
    </div>
  );
}

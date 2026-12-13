import type { ReactNode } from 'react';
import type { EventItem } from '../types';

interface Props {
  event: EventItem;
  action?: ReactNode;
}

export function EventCard({ event, action }: Props) {
  return (
    <article className="rounded-xl bg-white p-5 shadow">
      <p className="text-xs uppercase tracking-wide text-indigo-600">
        {event.category} · {event.eventCode}
      </p>
      <h2 className="mt-1 text-lg font-semibold">{event.name}</h2>
      <p className="text-sm text-gray-600">{event.venue}</p>
      <p className="mt-2 text-sm">{new Date(event.date).toLocaleString()}</p>
      <p className="text-sm">₹{event.price} · {event.seatsAvailable} seats left</p>
      {action && <div className="mt-4">{action}</div>}
    </article>
  );
}

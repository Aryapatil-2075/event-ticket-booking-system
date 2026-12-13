import type { ReactNode } from 'react';
import type { EventItem } from '../types';

interface Props {
    events: EventItem[];
    renderAction: (event: EventItem) => ReactNode;
}

export function EventTable({ events, renderAction }: Props) {
    return (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
                    <tr>
                        <th className="px-4 py-3">Code</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Venue</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Date and time</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Seats left</th>
                        <th className="px-4 py-3">Book</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {events.map((event) => (
                        <tr key={event._id} className="hover:bg-gray-50">
                            <td className="whitespace-nowrap px-4 py-3 font-mono">{event.eventCode}</td>
                            <td className="px-4 py-3 font-medium">{event.name}</td>
                            <td className="px-4 py-3">{event.venue}</td>
                            <td className="px-4 py-3 capitalize">{event.category}</td>
                            <td className="whitespace-nowrap px-4 py-3">{new Date(event.date).toLocaleString()}</td>
                            <td className="whitespace-nowrap px-4 py-3">₹{event.price}</td>
                            <td className="px-4 py-3">{event.seatsAvailable}</td>
                            <td className="px-4 py-3">{renderAction(event)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
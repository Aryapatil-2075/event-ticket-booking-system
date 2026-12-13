import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { api } from '../api/client';
import { MyBookingsPage } from '../pages/MyBookingsPage';
import type { Booking } from '../types';

vi.mock('../api/client', () => ({
  api: { myBookings: vi.fn(), cancelBooking: vi.fn() },
}));

const future = new Date(Date.now() + 5 * 86_400_000).toISOString();
const past = new Date(Date.now() - 86_400_000).toISOString();

const event = (date: string) => ({
  _id: 'e1',
  eventCode: 'CON-001',
  name: 'Night Lights',
  venue: 'Mumbai Arena',
  date,
  price: 1500,
});

const bookings: Booking[] = [
  { _id: 'b1', tickets: 2, unitPrice: 1500, totalPrice: 3000, status: 'confirmed', bookedAt: future, event: event(future) },
  { _id: 'b2', tickets: 1, unitPrice: 1500, totalPrice: 1500, status: 'cancelled', bookedAt: future, event: event(future) },
  { _id: 'b3', tickets: 1, unitPrice: 1500, totalPrice: 1500, status: 'confirmed', bookedAt: past, event: event(past) },
];

describe('MyBookingsPage', () => {
  it('shows Cancel only for confirmed bookings of events that have not started', async () => {
    vi.mocked(api.myBookings).mockResolvedValue(bookings);
    render(<MyBookingsPage />);

    await screen.findAllByRole('listitem');

    expect(screen.getAllByRole('button', { name: 'Cancel' })).toHaveLength(1);
  });
});

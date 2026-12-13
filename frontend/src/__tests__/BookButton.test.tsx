import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BookButton } from '../components/BookButton';
import type { EventItem } from '../types';

const upcoming: EventItem = {
  _id: 'e1',
  eventCode: 'CON-001',
  name: 'Night Lights',
  venue: 'Mumbai Arena',
  category: 'concert',
  date: new Date(Date.now() + 5 * 86_400_000).toISOString(),
  price: 1500,
  seatsAvailable: 10,
};

describe('BookButton', () => {
  it('is disabled when the event is sold out', () => {
    render(<BookButton event={{ ...upcoming, seatsAvailable: 0 }} onBook={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Book' })).toBeDisabled();
    expect(screen.getByText('Sold out')).toBeInTheDocument();
  });

  it('is disabled when the event has already started', () => {
    const started = { ...upcoming, date: new Date(Date.now() - 3_600_000).toISOString() };
    render(<BookButton event={started} onBook={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Book' })).toBeDisabled();
  });

  it('is enabled and sends the chosen ticket count', async () => {
    const onBook = vi.fn();
    render(<BookButton event={upcoming} onBook={onBook} />);
    const user = userEvent.setup();

    const input = screen.getByLabelText('Tickets');
    await user.clear(input);
    await user.type(input, '2');
    await user.click(screen.getByRole('button', { name: 'Book' }));

    expect(onBook).toHaveBeenCalledWith(2);
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AdminEventForm } from '../components/AdminEventForm';
import type { EventItem } from '../types';

const existing: EventItem = {
  _id: 'e1',
  eventCode: 'CON-001',
  name: 'Night Lights',
  venue: 'Mumbai Arena',
  category: 'concert',
  date: new Date(Date.now() + 5 * 86_400_000).toISOString(),
  price: 1500,
  seatsAvailable: 100,
};

describe('AdminEventForm', () => {
  it('shows a validation message and does not submit when fields are empty', async () => {
    const onSubmit = vi.fn();
    render(<AdminEventForm onSubmit={onSubmit} />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Save event' }));

    expect(screen.getByRole('alert')).toHaveTextContent('All fields are required.');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows the API error when saving fails', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('event code already exists'));
    render(<AdminEventForm initial={existing} onSubmit={onSubmit} />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Save event' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('event code already exists');
  });
});

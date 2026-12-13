import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchFilters } from '../components/SearchFilters';

describe('SearchFilters', () => {
  it('sends only the filters that have values', async () => {
    const onSearch = vi.fn();
    render(<SearchFilters onSearch={onSearch} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Name'), 'Rock');
    await user.selectOptions(screen.getByLabelText('Category'), 'concert');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith({ name: 'Rock', category: 'concert' });
  });
});

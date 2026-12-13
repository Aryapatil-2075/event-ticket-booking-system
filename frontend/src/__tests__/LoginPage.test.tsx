import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../api/client';
import { AuthProvider } from '../context/AuthContext';
import { LoginPage } from '../pages/LoginPage';

vi.mock('../api/client', () => ({
  api: { login: vi.fn(), register: vi.fn() },
}));

function renderLogin() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('sends the entered credentials to the API', async () => {
    vi.mocked(api.login).mockResolvedValue({
      token: 'token',
      user: { id: '1', name: 'Alice', email: 'alice@example.com', role: 'user' },
    });
    renderLogin();
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Email'), 'alice@example.com');
    await user.type(screen.getByLabelText('Password'), 'Alice@12345');
    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(api.login).toHaveBeenCalledWith('alice@example.com', 'Alice@12345');
  });

  it('shows the API error message when login fails', async () => {
    vi.mocked(api.login).mockRejectedValue(new Error('invalid email or password'));
    renderLogin();
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Email'), 'alice@example.com');
    await user.type(screen.getByLabelText('Password'), 'WrongPass1');
    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('invalid email or password');
  });
});

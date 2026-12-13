import type { User } from '../types';

const SESSION_KEY = 'ticket_session';

export interface Session {
  token: string;
  user: User;
}

export const session = {
  load(): Session | null {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  },
  save(value: Session): void {
    localStorage.setItem(SESSION_KEY, JSON.stringify(value));
  },
  clear(): void {
    localStorage.removeItem(SESSION_KEY);
  },
};

import { createContext, useContext, useState, type ReactNode } from 'react';
import { api, type AuthResponse } from '../api/client';
import { session } from '../api/session';
import type { User } from '../types';

interface AuthValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => session.load()?.user ?? null);

  function saveSession(response: AuthResponse): void {
    session.save({ token: response.token, user: response.user });
    setUser(response.user);
  }

  const value: AuthValue = {
    user,
    login: async (email, password) => saveSession(await api.login(email, password)),
    register: async (name, email, password) => saveSession(await api.register(name, email, password)),
    logout: () => {
      session.clear();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}

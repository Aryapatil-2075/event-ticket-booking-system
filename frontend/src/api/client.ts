import type { Booking, EventItem, User } from '../types';
import { session } from './session';

export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  const current = session.load();
  if (current) {
    headers.Authorization = `Bearer ${current.token}`;
  }
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`/api${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, data.error ?? 'Request failed');
  }
  return data as T;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface EventPayload {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  date: string;
  price: number;
  seatsAvailable: number;
}

export const api = {
  login: (email: string, password: string) =>
    apiRequest<AuthResponse>('/auth/login', { method: 'POST', body: { email, password } }),
  register: (name: string, email: string, password: string) =>
    apiRequest<AuthResponse>('/auth/register', { method: 'POST', body: { name, email, password } }),
  listEvents: () => apiRequest<EventItem[]>('/events'),
  searchEvents: (params: Record<string, string>) =>
    apiRequest<EventItem[]>(`/events/search?${new URLSearchParams(params).toString()}`),
  bookTickets: (eventId: string, tickets: number) =>
    apiRequest<Booking>(`/events/${eventId}/book`, { method: 'POST', body: { tickets } }),
  myBookings: () => apiRequest<Booking[]>('/bookings/me'),
  cancelBooking: (bookingId: string) =>
    apiRequest<Booking>(`/bookings/${bookingId}/cancel`, { method: 'POST' }),
  createEvent: (payload: EventPayload) =>
    apiRequest<EventItem>('/events', { method: 'POST', body: payload }),
  updateEvent: (eventId: string, payload: Partial<EventPayload>) =>
    apiRequest<EventItem>(`/events/${eventId}`, { method: 'PUT', body: payload }),
  deleteEvent: (eventId: string) => apiRequest<void>(`/events/${eventId}`, { method: 'DELETE' }),
  addSeats: (eventId: string, seats: number) =>
    apiRequest<EventItem>(`/events/${eventId}/add-seats`, { method: 'POST', body: { seats } }),
};

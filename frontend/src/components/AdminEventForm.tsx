import { useState, type FormEvent, type ReactNode } from 'react';
import type { EventItem } from '../types';
import type { EventPayload } from '../api/client';

const CATEGORIES = ['concert', 'conference', 'sports', 'theatre'];

interface FormValues {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  date: string;
  price: string;
  seatsAvailable: string;
}

interface Props {
  initial?: EventItem;
  onSubmit: (payload: EventPayload) => Promise<void>;
  onCancel?: () => void;
}

/** Converts an ISO date to the "YYYY-MM-DDTHH:mm" format used by datetime-local inputs. */
function toLocalInput(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function AdminEventForm({ initial, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<FormValues>({
    eventCode: initial?.eventCode ?? '',
    name: initial?.name ?? '',
    venue: initial?.venue ?? '',
    category: initial?.category ?? '',
    date: initial ? toLocalInput(initial.date) : '',
    price: initial ? String(initial.price) : '',
    seatsAvailable: initial ? String(initial.seatsAvailable) : '',
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function update(field: keyof FormValues, value: string): void {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    const allFilled = Object.values(values).every((value) => value.trim() !== '');
    if (!allFilled || !CATEGORIES.includes(values.category)) {
      setError('All fields are required.');
      return;
    }
    const price = Number(values.price);
    const seats = Number(values.seatsAvailable);
    if (!Number.isFinite(price) || price < 0) {
      setError('Price must be 0 or more.');
      return;
    }
    if (!Number.isInteger(seats) || seats < 0) {
      setError('Seats must be a whole number, 0 or more.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        eventCode: values.eventCode.trim(),
        name: values.name.trim(),
        venue: values.venue.trim(),
        category: values.category,
        date: new Date(values.date).toISOString(),
        price,
        seatsAvailable: seats,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save event');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl bg-white p-6 shadow sm:grid-cols-2">
      {error && (
        <p role="alert" className="rounded bg-red-50 p-2 text-sm text-red-700 sm:col-span-2">{error}</p>
      )}
      <Field id="event-code" label="Event code" value={values.eventCode} onChange={(v) => update('eventCode', v)} />
      <Field id="event-name" label="Name" value={values.name} onChange={(v) => update('name', v)} />
      <Field id="event-venue" label="Venue" value={values.venue} onChange={(v) => update('venue', v)} />
      <div>
        <label htmlFor="event-category" className="block text-sm text-gray-600">Category</label>
        <select id="event-category" value={values.category} onChange={(e) => update('category', e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2">
          <option value="">Choose a category</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      <Field id="event-date" label="Date and time" type="datetime-local" value={values.date}
        onChange={(v) => update('date', v)} />
      <Field id="event-price" label="Price" type="number" value={values.price} onChange={(v) => update('price', v)} />
      <Field id="event-seats" label="Seats available" type="number" value={values.seatsAvailable}
        onChange={(v) => update('seatsAvailable', v)} />
      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" disabled={saving}
          className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-60">
          Save event
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded border border-gray-300 px-4 py-2">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
}

function Field({ id, label, type = 'text', value, onChange }: FieldProps): ReactNode {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-gray-600">{label}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
    </div>
  );
}

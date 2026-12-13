import { useState, type FormEvent } from 'react';

const CATEGORY_OPTIONS = [
  { value: '', label: 'All categories' },
  { value: 'concert', label: 'Concert' },
  { value: 'conference', label: 'Conference' },
  { value: 'sports', label: 'Sports' },
  { value: 'theatre', label: 'Theatre' },
];

interface Props {
  onSearch: (params: Record<string, string>) => void;
}

export function SearchFilters({ onSearch }: Props) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = { name, category, minPrice, maxPrice };
    const params = Object.fromEntries(
      Object.entries(values).filter(([, value]) => value.trim() !== '')
    );
    onSearch(params);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-5">
      <div>
        <label htmlFor="search-name" className="block text-sm text-gray-600">Name</label>
        <input id="search-name" value={name} onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-2 py-1" />
      </div>
      <div>
        <label htmlFor="search-category" className="block text-sm text-gray-600">Category</label>
        <select id="search-category" value={category} onChange={(e) => setCategory(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-2 py-1">
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="search-min" className="block text-sm text-gray-600">Min price</label>
        <input id="search-min" type="number" min={0} value={minPrice} onChange={(e) => setMinPrice(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-2 py-1" />
      </div>
      <div>
        <label htmlFor="search-max" className="block text-sm text-gray-600">Max price</label>
        <input id="search-max" type="number" min={0} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-2 py-1" />
      </div>
      <div className="flex items-end">
        <button type="submit" className="w-full rounded bg-indigo-600 px-4 py-1.5 text-white hover:bg-indigo-700">
          Search
        </button>
      </div>
    </form>
  );
}

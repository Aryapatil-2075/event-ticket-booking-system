import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  }

  return (
    <section className="mx-auto mt-16 max-w-sm rounded-xl bg-white p-8 shadow">
      <h1 className="mb-6 text-2xl font-bold">Create account</h1>
      {error && <p role="alert" className="mb-4 rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="register-name" className="block text-sm">Name</label>
          <input id="register-name" value={name} onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
        </div>
        <div>
          <label htmlFor="register-email" className="block text-sm">Email</label>
          <input id="register-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
        </div>
        <div>
          <label htmlFor="register-password" className="block text-sm">Password (min 8 characters)</label>
          <input id="register-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
        </div>
        <button type="submit" className="w-full rounded bg-indigo-600 py-2 text-white hover:bg-indigo-700">
          Register
        </button>
      </form>
      <p className="mt-6 text-sm">Already registered? <Link to="/login" className="text-indigo-600">Log in</Link></p>
    </section>
  );
}

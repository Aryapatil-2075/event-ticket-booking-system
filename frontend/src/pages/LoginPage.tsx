import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !password) {
      setError('Enter your email and password.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto mt-16 max-w-sm rounded-xl bg-white p-8 shadow">
      <h1 className="mb-6 text-2xl font-bold">Log in</h1>
      {error && <p role="alert" className="mb-4 rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm">Email</label>
          <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
        </div>
        <div>
          <label htmlFor="login-password" className="block text-sm">Password</label>
          <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2" />
        </div>
        <button type="submit" disabled={submitting}
          className="w-full rounded bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-60">
          Log in
        </button>
      </form>
      <p className="mt-6 text-sm">No account? <Link to="/register" className="text-indigo-600">Register</Link></p>
    </section>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="bg-indigo-700 text-white shadow">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="text-lg font-bold">Event Tickets</Link>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link to="/">Events</Link>
          {user?.role === 'user' && <Link to="/bookings">My Bookings</Link>}
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          {user && (
            <button type="button" onClick={handleLogout} className="rounded bg-white/10 px-3 py-1 hover:bg-white/20">
              Log out
            </button>
          )}
          {!user && <Link to="/login">Log in</Link>}
        </div>
      </div>
    </nav>
  );
}

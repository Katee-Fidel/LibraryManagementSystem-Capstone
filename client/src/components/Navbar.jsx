import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">📚 Library</Link>
      <div className="nav-links">
        <Link to="/">Catalog</Link>
        {user && <Link to="/reading-list">Reading List</Link>}
        {user && <Link to="/borrow">My Borrows</Link>}
        {user && <Link to="/spaces">Book a Space</Link>}
        {user && <Link to="/recommendations">For You</Link>}
        {user?.role === 'ADMIN' && <Link to="/admin/books">Admin</Link>}
        {user ? (
          <>
            <span className="nav-user">{user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

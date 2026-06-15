// ── Компонент: Header ────────────────────────────────────────

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">TechBlog</NavLink>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink to="/create" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                + New Post
              </NavLink>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login"    className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
              <NavLink to="/register" className="btn btn-primary">Sign Up</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

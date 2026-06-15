// ── Урок 8: Страница 404 ──────────────────────────────────
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Oops! This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
        ← Go Home
      </Link>
    </div>
  );
}

export default NotFound;

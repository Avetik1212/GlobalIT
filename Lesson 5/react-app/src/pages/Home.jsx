// ── Урок 8: Главная страница ──────────────────────────────
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: 60 }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: 16 }}>
        Welcome to <span style={{ color: '#e94560' }}>GlobalIT</span>
      </h1>
      <p style={{ color: '#718096', fontSize: '1.1rem', marginBottom: 40 }}>
        React course — Lesson 8: Multi-page navigation with React Router
      </p>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/users" className="btn btn-primary" style={{ textDecoration: 'none', padding: '12px 28px' }}>
          View Users
        </Link>
        <Link to="/about" className="btn btn-secondary" style={{ textDecoration: 'none', padding: '12px 28px' }}>
          About
        </Link>
      </div>
    </div>
  );
}

export default Home;

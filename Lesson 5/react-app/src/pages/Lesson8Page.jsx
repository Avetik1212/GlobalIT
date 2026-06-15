// ============================================================
//  Lesson 8 Page — React Router
//  Здесь практикуем: BrowserRouter, Routes, Route,
//  Link, NavLink, useParams, useNavigate, 404
// ============================================================

import { Link, useNavigate } from 'react-router-dom';

function Lesson8Page() {
  const navigate = useNavigate();

  const routes = [
    { path: '/home',      label: 'Home',          desc: 'Simple landing page' },
    { path: '/users',     label: 'Users',         desc: 'List loaded from API + click to detail' },
    { path: '/users/1',   label: 'User Detail',   desc: 'useParams() — reads :id from URL' },
    { path: '/about',     label: 'About',         desc: 'Static info page' },
    { path: '/xyz-404',   label: '404 Page',      desc: 'Route path="*" catches unknown URLs' },
  ];

  return (
    <div className="container" style={{ maxWidth: 700 }}>
      <h1 className="lesson-title">Lesson 8 — React Router</h1>
      <p className="lesson-subtitle">
        Practice: BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate
      </p>

      {/* ── Как работает роутер ───────────────────────────── */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 24, marginBottom: 28 }}>
        <h3 style={{ marginBottom: 16 }}>How React Router works</h3>
        <div style={{ fontFamily: 'monospace', background: '#f8fafc', borderRadius: 8, padding: 16, fontSize: '0.88rem', lineHeight: 2 }}>
          <div><span style={{ color: '#e94560' }}>&lt;BrowserRouter&gt;</span>  ← оборачивает всё приложение</div>
          <div style={{ paddingLeft: 20 }}><span style={{ color: '#3182ce' }}>&lt;Routes&gt;</span>  ← контейнер маршрутов</div>
          <div style={{ paddingLeft: 40 }}><span style={{ color: '#48bb78' }}>&lt;Route path="/" element=&#123;&lt;Home /&gt;&#125; /&gt;</span></div>
          <div style={{ paddingLeft: 40 }}><span style={{ color: '#48bb78' }}>&lt;Route path="/users" element=&#123;&lt;Users /&gt;&#125; /&gt;</span></div>
          <div style={{ paddingLeft: 40 }}><span style={{ color: '#48bb78' }}>&lt;Route path="/users/:id" element=&#123;&lt;UserDetail /&gt;&#125; /&gt;</span></div>
          <div style={{ paddingLeft: 40 }}><span style={{ color: '#e53e3e' }}>&lt;Route path="*" element=&#123;&lt;NotFound /&gt;&#125; /&gt;</span>  ← 404</div>
          <div style={{ paddingLeft: 20 }}><span style={{ color: '#3182ce' }}>&lt;/Routes&gt;</span></div>
          <div><span style={{ color: '#e94560' }}>&lt;/BrowserRouter&gt;</span></div>
        </div>
      </div>

      {/* ── Страницы проекта ──────────────────────────────── */}
      <h3 style={{ marginBottom: 16 }}>Pages in this project — try them:</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
        {routes.map(r => (
          <div key={r.path} style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '12px 18px' }}>
            <code style={{ background: '#f0f4f8', padding: '3px 10px', borderRadius: 6, fontSize: '0.85rem', minWidth: 140 }}>
              {r.path}
            </code>
            <span style={{ fontWeight: 600, minWidth: 100 }}>{r.label}</span>
            <span style={{ color: '#718096', fontSize: '0.9rem', flex: 1 }}>{r.desc}</span>
            <Link to={r.path} style={{ color: '#e94560', fontWeight: 600, fontSize: '0.9rem' }}>Open →</Link>
          </div>
        ))}
      </div>

      {/* ── Хуки роутера ─────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <h4 style={{ marginBottom: 8 }}>useNavigate</h4>
          <p style={{ color: '#718096', fontSize: '0.88rem', marginBottom: 12 }}>Переход через код, не кликом</p>
          <button className="btn btn-primary" onClick={() => navigate('/users')}>
            Go to Users
          </button>
          <button className="btn btn-secondary" style={{ marginTop: 8, width: '100%' }} onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <h4 style={{ marginBottom: 8 }}>useParams</h4>
          <p style={{ color: '#718096', fontSize: '0.88rem', marginBottom: 12 }}>Читает :id из URL</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1, 2, 3].map(id => (
              <Link key={id} to={`/users/${id}`} style={{ color: '#e94560', fontWeight: 600 }}>
                /users/{id} → User #{id}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Задание ──────────────────────────────────────── */}
      <div style={{ background: '#fffbea', border: '1px solid #f6e05e', borderRadius: 12, padding: 20 }}>
        <h3 style={{ marginBottom: 8 }}>📝 Your Task</h3>
        <p>1. Add a new page <code>/posts</code> that loads posts from API</p>
        <p>2. Add <code>/posts/:id</code> — detail page for one post</p>
        <p>3. Add links to these pages in the Header</p>
      </div>
    </div>
  );
}

export default Lesson8Page;

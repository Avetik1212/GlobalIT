// ============================================================
//  Lesson 7 Page — useEffect + Fetch API
//  Здесь практикуем: useEffect, загрузка данных, кастомный хук
// ============================================================

import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import UserApiCard from '../components/UserApiCard';

// Компонент поиска пользователей
function SearchUsers() {
  const [query, setQuery] = useState('');
  const { data: users, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users'
  );

  // Фильтрация на клиенте
  const filtered = users?.filter(u =>
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  ) ?? [];

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search by name or email..."
        style={{
          width: '100%',
          maxWidth: 420,
          padding: '10px 14px',
          border: '2px solid #e2e8f0',
          borderRadius: 8,
          fontSize: '0.95rem',
          outline: 'none',
          marginBottom: 20
        }}
      />

      {loading && <p className="loading-text">Loading users...</p>}
      {error   && <p className="error-text">Error: {error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="loading-text">No users found for "{query}"</p>
      )}

      <div className="cards-grid">
        {filtered.map(user => (
          <UserApiCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

// Компонент загрузки поста по ID
function PostViewer() {
  const [postId, setPostId] = useState(1);
  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {[1, 2, 3, 4, 5].map(id => (
          <button
            key={id}
            className="btn btn-secondary"
            onClick={() => setPostId(id)}
            style={{ fontWeight: postId === id ? 800 : 400 }}
          >
            Post {id}
          </button>
        ))}
      </div>

      {loading && <p className="loading-text">Loading post...</p>}
      {error   && <p className="error-text">Error: {error}</p>}
      {post && (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 24 }}>
          <p style={{ color: '#718096', fontSize: '0.85rem', marginBottom: 8 }}>Post #{post.id}</p>
          <h3 style={{ marginBottom: 12 }}>{post.title}</h3>
          <p style={{ color: '#4a5568', lineHeight: 1.7 }}>{post.body}</p>
        </div>
      )}
    </div>
  );
}

function Lesson7Page() {
  return (
    <div className="container">
      <h1 className="lesson-title">Lesson 7 — useEffect & Fetch API</h1>
      <p className="lesson-subtitle">
        Practice: useEffect, loading states, custom hook useFetch, API requests
      </p>

      {/* ── Поиск пользователей ──────────────────────────── */}
      <h2 style={{ marginBottom: 16 }}>User Search (live filter)</h2>
      <SearchUsers />

      {/* ── Просмотр поста ───────────────────────────────── */}
      <h2 style={{ margin: '40px 0 16px' }}>Post Viewer (load by ID)</h2>
      <PostViewer />

      {/* ── Задание ──────────────────────────────────────── */}
      <div style={{ background: '#fffbea', border: '1px solid #f6e05e', borderRadius: 12, padding: 20, marginTop: 40 }}>
        <h3 style={{ marginBottom: 8 }}>📝 Your Task</h3>
        <p>1. Add a "Refresh" button that reloads the user list</p>
        <p>2. Click on a UserCard → show that user's posts below</p>
        <p>3. Add a loading spinner animation instead of "Loading..."</p>
      </div>
    </div>
  );
}

export default Lesson7Page;

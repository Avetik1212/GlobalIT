// ── Урок 8: Страница деталей пользователя ─────────────────
// useParams — читаем :id из URL

import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

function UserDetail() {
  const { id }     = useParams();            // читаем /users/:id
  const navigate   = useNavigate();
  const { data: user,  loading: uLoading } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const { data: posts, loading: pLoading } = useFetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);

  if (uLoading) return <p className="loading-text">Loading user...</p>;
  if (!user)    return <p className="error-text">User not found</p>;

  return (
    <div className="container" style={{ maxWidth: 700 }}>
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary"
        style={{ marginBottom: 24 }}
      >
        ← Back
      </button>

      {/* Профиль */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e2e8f0', marginBottom: 28 }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>{user.name}</h1>
        <p style={{ color: '#718096', marginBottom: 16 }}>@{user.username}</p>
        <p>📧 {user.email}</p>
        <p>📞 {user.phone}</p>
        <p>🌐 {user.website}</p>
        <p>📍 {user.address?.city}, {user.address?.street}</p>
        <p>🏢 {user.company?.name}</p>
      </div>

      {/* Посты пользователя */}
      <h2 style={{ marginBottom: 16 }}>Posts by {user.name}</h2>
      {pLoading ? (
        <p className="loading-text">Loading posts...</p>
      ) : (
        posts?.map(post => (
          <div key={post.id} style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e2e8f0', marginBottom: 12 }}>
            <h4 style={{ marginBottom: 6 }}>{post.title}</h4>
            <p style={{ color: '#718096', fontSize: '0.9rem' }}>{post.body.slice(0, 100)}...</p>
          </div>
        ))
      )}
    </div>
  );
}

export default UserDetail;

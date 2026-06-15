// ── Страница: Home ───────────────────────────────────────────
// Урок 15: список постов с поиском и пагинацией

import { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts,   setPosts]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [search,  setSearch]  = useState('');
  const [tag,     setTag]     = useState('');
  const [page,    setPage]    = useState(1);
  const [total,   setTotal]   = useState(0);
  const LIMIT = 6;

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: LIMIT, search });
    if (tag) params.set('tag', tag);

    fetch(`/api/posts?${params}`)
      .then((r) => r.json())
      .then((d) => { setPosts(d.data); setTotal(d.total); })
      .catch((e) => setError(e.message))
      .finally(()  => setLoading(false));
  }, [page, search, tag]);

  const pages = Math.ceil(total / LIMIT);

  return (
    <main className="container">
      <div className="home-hero">
        <h1>TechBlog</h1>
        <p>Articles about web development, JavaScript and Node.js</p>
      </div>

      <div className="search-form">
        <input
          name="search"
          value={search}
          placeholder="Search posts..."
          className="search-input"
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        {tag && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => { setTag(''); setPage(1); }}
          >
            #{tag} x
          </button>
        )}
      </div>

      {loading && <p className="status">Loading...</p>}
      {error   && <p className="status error">{error}</p>}

      {!loading && !error && (
        <>
          {posts.length === 0 ? (
            <p className="status">No posts found.</p>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onTagSelect={(nextTag) => { setTag(nextTag); setPage(1); }}
                />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="pagination">
              <button className="btn btn-ghost" onClick={() => setPage((p) => p - 1)} disabled={page === 1}>← Prev</button>
              <span>{page} / {pages}</span>
              <button className="btn btn-ghost" onClick={() => setPage((p) => p + 1)} disabled={page === pages}>Next →</button>
            </div>
          )}
        </>
      )}
    </main>
  );
}

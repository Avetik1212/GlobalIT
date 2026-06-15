// ── Страница: CreatePost ─────────────────────────────────────

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CreatePost() {
  const navigate      = useNavigate();
  const { token, user } = useAuth();

  const [form, setForm]   = useState({ title: '', content: '', excerpt: '', tags: '' });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const body = {
        title:   form.title,
        content: form.content,
        excerpt: form.excerpt,
        tags:    form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };

      const res  = await fetch('/api/posts', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      navigate(`/posts/${data._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="container">
      <div className="form-page">
        <h1>New Post</h1>

        {error && <p className="alert alert-error">{error}</p>}

        <form className="post-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} required placeholder="Post title" />
          </label>

          <label>
            Short description (optional)
            <input name="excerpt" value={form.excerpt} onChange={handleChange} placeholder="Brief summary..." />
          </label>

          <label>
            Content
            <textarea name="content" value={form.content} onChange={handleChange} required rows={10} placeholder="Write your post..." />
          </label>

          <label>
            Tags (comma separated)
            <input name="tags" value={form.tags} onChange={handleChange} placeholder="JavaScript, React, Node.js" />
          </label>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

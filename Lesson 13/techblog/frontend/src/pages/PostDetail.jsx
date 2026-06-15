// ── Страница: PostDetail ─────────────────────────────────────
// Урок 15: детальный просмотр поста + комментарии + лайк

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [post,     setPost]     = useState(null);
  const [comments, setComments] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [newComment, setNewComment] = useState('');
  const [liked,    setLiked]    = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    Promise.all([
      fetch(`/api/posts/${id}`).then((r) => r.json()),
      fetch(`/api/posts/${id}/comments`).then((r) => r.json()),
    ])
      .then(([postData, commentsData]) => {
        setPost(postData);
        setComments(commentsData);
        setLikesCount(postData.likes?.length || 0);
        if (user) setLiked(postData.likes?.includes(user._id));
      })
      .catch((e) => setError(e.message))
      .finally(()  => setLoading(false));
  }, [id, user]);

  async function handleLike() {
    if (!token) return navigate('/login');
    const res  = await fetch(`/api/posts/${id}/like`, {
      method:  'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setLiked(data.liked);
    setLikesCount(data.likes);
  }

  async function handleComment(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    const res  = await fetch(`/api/posts/${id}/comments`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body:    JSON.stringify({ text: newComment }),
    });
    const comment = await res.json();
    setComments((prev) => [...prev, comment]);
    setNewComment('');
  }

  async function handleDeleteComment(commentId) {
    await fetch(`/api/comments/${commentId}`, {
      method:  'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    setComments((prev) => prev.filter((c) => c._id !== commentId));
  }

  async function handleDeletePost() {
    if (!window.confirm('Delete this post?')) return;

    const res = await fetch(`/api/posts/${id}`, {
      method:  'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) navigate('/');
    else {
      const data = await res.json();
      setError(data.error || 'Could not delete post');
    }
  }

  if (loading) return <main className="container"><p className="status">Loading...</p></main>;
  if (error)   return <main className="container"><p className="status error">{error}</p></main>;
  if (!post)   return null;

  return (
    <main className="container post-detail">
      <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>← Back</button>

      <article className="post-full">
        {post.tags?.length > 0 && (
          <div className="post-tags">
            {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        )}

        <h1>{post.title}</h1>

        <div className="post-meta">
          <span>By <strong>{post.author?.name}</strong></span>
          <span>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span>{post.views || 0} views</span>
        </div>

        <div className="post-content">{post.content}</div>

        <button className={`btn ${liked ? 'btn-liked' : 'btn-ghost'}`} onClick={handleLike}>
          {liked ? '♥' : '♡'} {likesCount} {likesCount === 1 ? 'like' : 'likes'}
        </button>

        {user && (user._id === post.author?._id || user.role === 'admin') && (
          <button className="btn btn-danger" onClick={handleDeletePost}>Delete post</button>
        )}
      </article>

      <section className="comments">
        <h2>Comments ({comments.length})</h2>

        {user && (
          <form className="comment-form" onSubmit={handleComment}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
            />
            <button type="submit" className="btn btn-primary">Post comment</button>
          </form>
        )}

        {comments.length === 0 && <p className="status">No comments yet. Be the first!</p>}

        <ul className="comment-list">
          {comments.map((c) => (
            <li key={c._id} className="comment">
              <div className="comment-header">
                <strong>{c.author?.name}</strong>
                <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                {user && (user._id === c.author?._id || user.role === 'admin') && (
                  <button className="btn btn-danger-sm" onClick={() => handleDeleteComment(c._id)}>Delete</button>
                )}
              </div>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

// ── Компонент: PostCard ──────────────────────────────────────

import { Link } from 'react-router-dom';

export default function PostCard({ post, onTagSelect }) {
  const { _id, title, excerpt, content, author, tags, likes, views, createdAt } = post;

  const preview  = excerpt || (content ? `${content.slice(0, 120)}...` : '');
  const dateStr  = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <article className="post-card">
      <div className="post-card-body">
        {tags?.length > 0 && (
          <div className="post-tags">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className="tag tag-button"
                onClick={() => onTagSelect?.(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        <h2 className="post-card-title">
          <Link to={`/posts/${_id}`}>{title}</Link>
        </h2>

        <p className="post-card-excerpt">{preview}</p>
      </div>

      <div className="post-card-footer">
        <div className="post-meta">
          <span className="post-author">{author?.name || 'Unknown'}</span>
          <span className="post-date">{dateStr}</span>
        </div>
        <div className="post-likes">
          <span>{views || 0} views</span>
          <span>♥ {likes?.length || 0}</span>
        </div>
      </div>
    </article>
  );
}

// ============================================================
//  УРОК 15 — ФИНАЛЬНЫЙ ПРОЕКТ: REACT FRONTEND
//  TechBlog — полная реализация интерфейса
//  GlobalIT | 2026
// ============================================================
//
//  Установка frontend:
//  cd frontend
//  npx create-react-app .
//  npm install react-router-dom
//  npm start
//
//  Структура:
//  src/
//    context/    AuthContext.jsx
//    pages/      Home.jsx, PostDetail.jsx, CreatePost.jsx,
//                Login.jsx, Register.jsx, Profile.jsx
//    components/ Header.jsx, PostCard.jsx, CommentSection.jsx
//    hooks/      useFetch.js
//    App.jsx
//    App.css
// ============================================================

import { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";


// ────────────────────────────────────────────────────────────
// 1. context/AuthContext.jsx — КОНТЕКСТ АВТОРИЗАЦИИ
//    Хранит данные текущего пользователя и токен.
//    Доступен из любого компонента через useAuth()
// ────────────────────────────────────────────────────────────

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user,  setUser]  = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem("token"));

    // Восстанавливаем пользователя при загрузке
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user",  JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    };

    // Вспомогательная функция для запросов с токеном
    const authFetch = (url, options = {}) => {
        return fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                ...options.headers,
            }
        });
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, authFetch }}>
            {children}
        </AuthContext.Provider>
    );
}

const useAuth = () => useContext(AuthContext);


// ────────────────────────────────────────────────────────────
// 2. components/Header.jsx — ШАПКА САЙТА
// ────────────────────────────────────────────────────────────

function Header() {
    const { user, logout } = useAuth();

    return (
        <header className="header">
            <Link to="/" className="logo">TechBlog</Link>
            <nav className="nav">
                <NavLink to="/"      end>Home</NavLink>
                {user ? (
                    <>
                        <NavLink to="/create">Write Post</NavLink>
                        <NavLink to="/profile">
                            {user.avatar
                                ? <img src={user.avatar} alt={user.name} className="avatar-small" />
                                : user.name
                            }
                        </NavLink>
                        <button onClick={logout} className="btn-logout">Logout</button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">Login</NavLink>
                        <NavLink to="/register" className="btn-primary">Sign Up</NavLink>
                    </>
                )}
            </nav>
        </header>
    );
}


// ────────────────────────────────────────────────────────────
// 3. components/PostCard.jsx — КАРТОЧКА ПОСТА
// ────────────────────────────────────────────────────────────

function PostCard({ post }) {
    const date = new Date(post.createdAt).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric"
    });

    return (
        <article className="post-card">
            {post.cover && <img src={post.cover} alt={post.title} className="post-cover" />}
            <div className="post-card-body">
                <div className="post-meta">
                    <span className="post-author">
                        {post.author?.avatar && <img src={post.author.avatar} alt="" />}
                        {post.author?.name}
                    </span>
                    <span className="post-date">{date}</span>
                </div>
                <h2>
                    <Link to={`/posts/${post._id}`}>{post.title}</Link>
                </h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-footer">
                    <div className="post-tags">
                        {post.tags?.map(tag => (
                            <Link key={tag} to={`/?tag=${tag}`} className="tag">#{tag}</Link>
                        ))}
                    </div>
                    <div className="post-stats">
                        <span>👁 {post.views}</span>
                        <span>❤️ {post.likes?.length || 0}</span>
                    </div>
                    <Link to={`/posts/${post._id}`} className="read-more">Read more →</Link>
                </div>
            </div>
        </article>
    );
}


// ────────────────────────────────────────────────────────────
// 4. pages/Home.jsx — ГЛАВНАЯ СТРАНИЦА
// ────────────────────────────────────────────────────────────

function HomePage() {
    const [posts,   setPosts]   = useState([]);
    const [loading, setLoading] = useState(true);
    const [search,  setSearch]  = useState("");
    const [tag,     setTag]     = useState("");
    const [page,    setPage]    = useState(1);
    const [hasNext, setHasNext] = useState(false);

    useEffect(() => {
        loadPosts();
    }, [search, tag, page]);

    async function loadPosts() {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page, limit: 9 });
            if (search) params.set("search", search);
            if (tag)    params.set("tag",    tag);

            const res  = await fetch(`${API}/posts?${params}`);
            const data = await res.json();
            setPosts(data.posts);
            setHasNext(data.pagination.hasNext);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="container">
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search posts..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1); }}
                />
                {tag && (
                    <span className="active-tag">
                        #{tag} <button onClick={() => setTag("")}>✕</button>
                    </span>
                )}
            </div>

            {loading ? (
                <div className="loading">Loading posts...</div>
            ) : posts.length === 0 ? (
                <div className="empty">No posts found</div>
            ) : (
                <>
                    <div className="posts-grid">
                        {posts.map(post => <PostCard key={post._id} post={post} />)}
                    </div>
                    <div className="pagination">
                        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>← Prev</button>
                        <span>Page {page}</span>
                        <button onClick={() => setPage(p => p + 1)} disabled={!hasNext}>Next →</button>
                    </div>
                </>
            )}
        </main>
    );
}


// ────────────────────────────────────────────────────────────
// 5. pages/PostDetail.jsx — СТРАНИЦА ПОСТА
// ────────────────────────────────────────────────────────────

function PostDetailPage() {
    const { id }            = useParams();
    const { user, authFetch } = useAuth();
    const navigate            = useNavigate();

    const [post,     setPost]     = useState(null);
    const [comments, setComments] = useState([]);
    const [loading,  setLoading]  = useState(true);
    const [comment,  setComment]  = useState("");
    const [liked,    setLiked]    = useState(false);

    useEffect(() => {
        loadPost();
        loadComments();
    }, [id]);

    async function loadPost() {
        setLoading(true);
        const res  = await fetch(`${API}/posts/${id}`);
        const data = await res.json();
        setPost(data.post);
        setLiked(user && data.post.likes?.includes(user.id));
        setLoading(false);
    }

    async function loadComments() {
        const res  = await fetch(`${API}/posts/${id}/comments`);
        const data = await res.json();
        setComments(data.comments);
    }

    async function handleLike() {
        if (!user) return navigate("/login");
        const res  = await authFetch(`${API}/posts/${id}/like`, { method: "POST" });
        const data = await res.json();
        setLiked(data.liked);
        setPost(p => ({ ...p, likes: { length: data.likesCount } }));
    }

    async function handleComment(e) {
        e.preventDefault();
        if (!user) return navigate("/login");

        const res  = await authFetch(`${API}/posts/${id}/comments`, {
            method: "POST",
            body:   JSON.stringify({ content: comment })
        });
        const data = await res.json();

        if (res.ok) {
            setComments([data.comment, ...comments]);
            setComment("");
        }
    }

    async function handleDelete() {
        if (!window.confirm("Delete this post?")) return;
        await authFetch(`${API}/posts/${id}`, { method: "DELETE" });
        navigate("/");
    }

    if (loading) return <div className="loading">Loading post...</div>;
    if (!post)   return <div className="error">Post not found</div>;

    const date = new Date(post.createdAt).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric"
    });

    return (
        <main className="container post-detail">
            {post.cover && <img src={post.cover} alt={post.title} className="post-cover-full" />}
            <h1>{post.title}</h1>
            <div className="post-meta">
                <span>{post.author?.name} · {date}</span>
                <span>👁 {post.views} · ❤️ {post.likes?.length}</span>
            </div>

            <div className="post-content">{post.content}</div>

            <div className="post-actions">
                <button className={`like-btn ${liked ? "liked" : ""}`} onClick={handleLike}>
                    {liked ? "❤️" : "🤍"} {post.likes?.length || 0}
                </button>
                {user?.id === post.author?._id && (
                    <>
                        <Link to={`/posts/${id}/edit`} className="btn-secondary">Edit</Link>
                        <button onClick={handleDelete} className="btn-danger">Delete</button>
                    </>
                )}
            </div>

            {/* Комментарии */}
            <section className="comments">
                <h3>Comments ({comments.length})</h3>

                {user && (
                    <form onSubmit={handleComment} className="comment-form">
                        <textarea
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                            placeholder="Write a comment..."
                            rows={3}
                            required
                        />
                        <button type="submit">Add Comment</button>
                    </form>
                )}

                {comments.map(c => (
                    <div key={c._id} className="comment">
                        <strong>{c.author?.name}</strong>
                        <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                        <p>{c.content}</p>
                    </div>
                ))}
            </section>
        </main>
    );
}


// ────────────────────────────────────────────────────────────
// 6. pages/CreatePost.jsx — СОЗДАНИЕ ПОСТА
// ────────────────────────────────────────────────────────────

function CreatePostPage() {
    const { authFetch } = useAuth();
    const navigate       = useNavigate();

    const [form, setForm] = useState({ title: "", content: "", tags: "", cover: "" });
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.content.length < 50) {
            setError("Content must be at least 50 characters");
            return;
        }
        setSaving(true);
        const res  = await authFetch(`${API}/posts`, {
            method: "POST",
            body:   JSON.stringify(form)
        });
        const data = await res.json();
        setSaving(false);

        if (res.ok) {
            navigate(`/posts/${data.post._id}`);
        } else {
            setError(data.error);
        }
    };

    return (
        <main className="container create-post">
            <h1>Write New Post</h1>
            {error && <p className="error-msg">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input  name="title"   value={form.title}   onChange={handleChange} placeholder="Post title"           required />
                <input  name="tags"    value={form.tags}    onChange={handleChange} placeholder="Tags (js, react, web)" />
                <input  name="cover"   value={form.cover}   onChange={handleChange} placeholder="Cover image URL (optional)" />
                <textarea name="content" value={form.content} onChange={handleChange} placeholder="Write your post..." rows={15} required />
                <button type="submit" disabled={saving}>
                    {saving ? "Publishing..." : "Publish Post"}
                </button>
            </form>
        </main>
    );
}


// ────────────────────────────────────────────────────────────
// 7. pages/Login.jsx + Register.jsx
// ────────────────────────────────────────────────────────────

function LoginPage() {
    const { login } = useAuth();
    const navigate   = useNavigate();
    const [form,  setForm]  = useState({ email: "", password: "" });
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res  = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body:    JSON.stringify(form)
        });
        const data = await res.json();
        if (res.ok) { login(data); navigate("/"); }
        else        { setError(data.error); }
    };

    return (
        <main className="container auth-page">
            <h1>Login</h1>
            {error && <p className="error-msg">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input type="email"    placeholder="Email"    value={form.email}    onChange={e => setForm({...form, email:    e.target.value})} required />
                <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? <Link to="/register">Sign up</Link></p>
        </main>
    );
}

function RegisterPage() {
    const { login } = useAuth();
    const navigate   = useNavigate();
    const [form,  setForm]  = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res  = await fetch(`${API}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body:    JSON.stringify(form)
        });
        const data = await res.json();
        if (res.ok) { login(data); navigate("/"); }
        else        { setError(data.error); }
    };

    return (
        <main className="container auth-page">
            <h1>Create Account</h1>
            {error && <p className="error-msg">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input type="text"     placeholder="Your name" value={form.name}     onChange={e => setForm({...form, name:     e.target.value})} required />
                <input type="email"    placeholder="Email"     value={form.email}    onChange={e => setForm({...form, email:    e.target.value})} required />
                <input type="password" placeholder="Password"  value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                <button type="submit">Create Account</button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </main>
    );
}


// ────────────────────────────────────────────────────────────
// 8. App.jsx — ГЛАВНЫЙ КОМПОНЕНТ С РОУТЕРОМ
// ────────────────────────────────────────────────────────────

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/"              element={<HomePage />}       />
                    <Route path="/posts/:id"     element={<PostDetailPage />} />
                    <Route path="/create"        element={<CreatePostPage />} />
                    <Route path="/login"         element={<LoginPage />}      />
                    <Route path="/register"      element={<RegisterPage />}   />
                    <Route path="*"              element={<h1 style={{textAlign:"center",marginTop:"100px"}}>404 — Page Not Found</h1>} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;


// ────────────────────────────────────────────────────────────
// 9. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  1. Настрой Frontend проект (create-react-app + react-router-dom)
//  2. Создай все файлы: AuthContext, Header, PostCard
//  3. Реализуй страницы: Home, PostDetail, Login, Register, CreatePost
//  4. Проверь что:
//     - Список постов загружается с бэкенда
//     - Поиск работает в реальном времени
//     - Вход / регистрация работают
//     - После входа меняется навигация
//     - Можно создать пост (только авторизованным)
//     - Лайки и комментарии работают
//  5. Проверь работу на мобильном (DevTools → Toggle Device)
//
// ────────────────────────────────────────────────────────────

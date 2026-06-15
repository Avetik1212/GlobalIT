// ============================================================
//  УРОК 7 — REACT: useEffect И ЗАПРОСЫ К API
//  GlobalIT | 2026
// ============================================================
//
//  useEffect — хук для "побочных эффектов":
//  - загрузка данных с сервера
//  - подписки (таймеры, события)
//  - работа с localStorage
//  - всё что происходит ПОСЛЕ рендера компонента
// ============================================================

import { useState, useEffect } from "react";


// ────────────────────────────────────────────────────────────
// 1. СИНТАКСИС useEffect
//
//    useEffect(callback, dependencies)
//
//    dependencies — массив зависимостей:
//    []          — запустить ОДИН РАЗ при монтировании
//    [value]     — запустить при каждом изменении value
//    без []      — запускать ПОСЛЕ КАЖДОГО рендера (редко нужно)
// ────────────────────────────────────────────────────────────

function TimerExample() {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return; // не запускаем если таймер остановлен

        // Запускаем интервал
        const interval = setInterval(() => {
            setSeconds(s => s + 1); // функциональное обновление — безопасно
        }, 1000);

        // Функция очистки — вызывается при размонтировании или до следующего эффекта
        return () => clearInterval(interval);

    }, [running]); // запускаем когда меняется running

    return (
        <div>
            <h2>{seconds} seconds</h2>
            <button onClick={() => setRunning(!running)}>
                {running ? "Pause" : "Start"}
            </button>
            <button onClick={() => { setRunning(false); setSeconds(0); }}>
                Reset
            </button>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 2. ЗАГРУЗКА ДАННЫХ С API
//    Стандартный паттерн: loading + data + error
// ────────────────────────────────────────────────────────────

function UsersList() {
    const [users,   setUsers]   = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);

    useEffect(() => {
        async function fetchUsers() {
            try {
                setLoading(true);
                const response = await fetch("https://jsonplaceholder.typicode.com/users");

                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }

                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false); // всегда выключаем загрузку
            }
        }

        fetchUsers();
    }, []); // [] = запустить один раз при монтировании

    if (loading) return <p>Loading users...</p>;
    if (error)   return <p style={{ color: "red" }}>Error: {error}</p>;

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>
                    <strong>{user.name}</strong> — {user.email}
                </li>
            ))}
        </ul>
    );
}


// ────────────────────────────────────────────────────────────
// 3. ЗАВИСИМОСТЬ В useEffect — ЗАГРУЗКА ПО ID
// ────────────────────────────────────────────────────────────

function UserDetail() {
    const [userId,  setUserId]  = useState(1);
    const [user,    setUser]    = useState(null);
    const [loading, setLoading] = useState(true);

    // Перезагружается каждый раз когда меняется userId
    useEffect(() => {
        setLoading(true);
        setUser(null);

        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then(r => r.json())
            .then(data => {
                setUser(data);
                setLoading(false);
            });
    }, [userId]); // зависимость = userId

    return (
        <div>
            <div>
                {[1, 2, 3, 4, 5].map(id => (
                    <button
                        key={id}
                        onClick={() => setUserId(id)}
                        style={{ fontWeight: userId === id ? "bold" : "normal", margin: 4 }}
                    >
                        User {id}
                    </button>
                ))}
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : user ? (
                <div>
                    <h2>{user.name}</h2>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>City: {user.address.city}</p>
                    <p>Company: {user.company.name}</p>
                </div>
            ) : null}
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 4. КАСТОМНЫЙ ХУК (Custom Hook)
//    Выносим логику в отдельную функцию для переиспользования.
//    Имя кастомного хука ВСЕГДА начинается с "use"
// ────────────────────────────────────────────────────────────


////hasanq stexxx


// Кастомный хук для загрузки данных
function useFetch(url) {
    const [data,    setData]    = useState(null);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);

    useEffect(() => {
        async function load() {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const json = await response.json();
                setData(json);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [url]);

    return { data, loading, error };
}

// Использование кастомного хука — код становится чище
function PostsList() {
    const { data: posts, loading, error } = useFetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    if (loading) return <p>Loading posts...</p>;
    if (error)   return <p>Error: {error}</p>;

    return (
        <ul>
            {posts.map(post => (
                <li key={post.id}>
                    <h4>{post.title}</h4>
                    <p>{post.body.slice(0, 80)}...</p>
                </li>
            ))}
        </ul>
    );
}


// ────────────────────────────────────────────────────────────
// 5. useEffect ДЛЯ localStorage — СОХРАНЕНИЕ ДАННЫХ
// ────────────────────────────────────────────────────────────

function ThemeToggle() {
    // Читаем тему из localStorage при первом рендере
    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") || "light"
    );

    // Сохраняем в localStorage при каждом изменении темы
    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.body.style.background = theme === "dark" ? "#1a1a1a" : "#ffffff";
        document.body.style.color      = theme === "dark" ? "#ffffff" : "#000000";
    }, [theme]);

    return (
        <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
    );
}


// ────────────────────────────────────────────────────────────
// 6. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Создай компонент SearchUsers.
//             Поле ввода для поиска + список пользователей.
//             При изменении текста в поле — фильтруй пользователей
//             по имени (загрузи всех один раз, фильтруй на клиенте).
//             Показывай "No users found" если совпадений нет.
//
//  Задание 2: Создай компонент RandomQuote.
//             При монтировании загружает случайную цитату с API.
//             Кнопка "New Quote" — загружает новую.
//             API: https://api.quotable.io/random
//
//  Задание 3: Создай кастомный хук useLocalStorage(key, defaultValue).
//             Он должен работать как useState, но сохранять значение
//             в localStorage. Используй его для сохранения заметок.
//
// ────────────────────────────────────────────────────────────

// Решение Задания 1 — раскомментируйте:

// function SearchUsers() {
//     const [query,   setQuery]   = useState("");
//     const { data: allUsers, loading } = useFetch("https://jsonplaceholder.typicode.com/users");
//
//     const filtered = allUsers?.filter(u =>
//         u.name.toLowerCase().includes(query.toLowerCase())
//     ) ?? [];
//
//     return (
//         <div>
//             <input
//                 value={query}
//                 onChange={e => setQuery(e.target.value)}
//                 placeholder="Search users..."
//             />
//             {loading ? <p>Loading...</p> : (
//                 filtered.length === 0
//                     ? <p>No users found</p>
//                     : <ul>{filtered.map(u => <li key={u.id}>{u.name}</li>)}</ul>
//             )}
//         </div>
//     );
// }

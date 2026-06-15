// ============================================================
//  УРОК 8 — REACT ROUTER: НАВИГАЦИЯ
//  GlobalIT | 2026
// ============================================================
//
//  Установка:
//  npm install react-router-dom
//
//  React Router — это библиотека для создания
//  многостраничных SPA (Single Page Application).
//  Страницы меняются БЕЗ перезагрузки браузера.
// ============================================================

import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink,
    useParams,
    useNavigate,
    Outlet,
    Navigate
} from "react-router-dom";
import { useState } from "react";


// ────────────────────────────────────────────────────────────
// 1. БАЗОВАЯ НАСТРОЙКА РОУТЕРА
//    BrowserRouter — оборачивает всё приложение
//    Routes — контейнер для маршрутов
//    Route  — один маршрут (path + component)
// ────────────────────────────────────────────────────────────

// Страницы (обычно каждая в отдельном файле)
function HomePage()    { return <h1>Home Page</h1>; }
function AboutPage()   { return <h1>About Us</h1>; }
function ContactPage() { return <h1>Contact</h1>; }
function NotFound()    { return <h1>404 — Page Not Found</h1>; }

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>

            <Routes>
                <Route path="/"        element={<HomePage />}    />
                <Route path="/about"   element={<AboutPage />}   />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*"        element={<NotFound />}    /> {/* 404 */}
            </Routes>
        </BrowserRouter>
    );
}


// ────────────────────────────────────────────────────────────
// 2. NavLink — ПОДСВЕЧИВАЕТ АКТИВНЫЙ МАРШРУТ
//    Отличие от Link: NavLink добавляет класс "active"
//    когда маршрут совпадает с текущим URL
// ────────────────────────────────────────────────────────────

function Navigation() {
    return (
        <nav style={{ display: "flex", gap: "16px", padding: "10px", background: "#1a1a2e" }}>
            {/* end — точное совпадение (только "/" не "/about") */}
            <NavLink to="/" end   style={({ isActive }) => ({ color: isActive ? "#ff4757" : "white" })}>
                Home
            </NavLink>
            <NavLink to="/about"   style={({ isActive }) => ({ color: isActive ? "#ff4757" : "white" })}>
                About
            </NavLink>
            <NavLink to="/contact" style={({ isActive }) => ({ color: isActive ? "#ff4757" : "white" })}>
                Contact
            </NavLink>
        </nav>
    );
}


// ────────────────────────────────────────────────────────────
// 3. ДИНАМИЧЕСКИЕ МАРШРУТЫ С useParams
//    :id — параметр URL, доступен через useParams()
// ────────────────────────────────────────────────────────────

// Маршрут: <Route path="/users/:id" element={<UserPage />} />

function UserPage() {
    const { id } = useParams(); // получаем :id из URL

    return (
        <div>
            <h1>User Profile #{id}</h1>
            <p>Loading data for user {id}...</p>
        </div>
    );
}

// Список пользователей со ссылками
function UsersListPage() {
    const users = [
        { id: 1, name: "Alex"  },
        { id: 2, name: "Sarah" },
        { id: 3, name: "Tom"   },
    ];

    return (
        <div>
            <h1>Users</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        <Link to={`/users/${user.id}`}>{user.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 4. ПРОГРАММНАЯ НАВИГАЦИЯ — useNavigate
//    Перенаправляем пользователя через код, не кликом
// ────────────────────────────────────────────────────────────

function LoginPage() {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: "", password: "" });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Проверяем логин (заглушка)
        if (credentials.email && credentials.password.length >= 6) {
            navigate("/dashboard"); // перенаправляем после входа
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h1>Login</h1>
            <input
                type="email"
                placeholder="Email"
                value={credentials.email}
                onChange={e => setCredentials({ ...credentials, email: e.target.value })}
            />
            <input
                type="password"
                placeholder="Password"
                value={credentials.password}
                onChange={e => setCredentials({ ...credentials, password: e.target.value })}
            />
            <button type="submit">Login</button>
            <button type="button" onClick={() => navigate(-1)}>Go Back</button>
        </form>
    );
}


// ────────────────────────────────────────────────────────────
// 5. ВЛОЖЕННЫЕ МАРШРУТЫ (NESTED ROUTES)
//    Дочерние маршруты рендерятся внутри родительского
//    через компонент <Outlet />
// ────────────────────────────────────────────────────────────

function DashboardLayout() {
    return (
        <div style={{ display: "flex" }}>
            {/* Боковое меню */}
            <aside style={{ width: 200, background: "#f5f5f5", padding: 16 }}>
                <NavLink to="/dashboard"         end>Overview</NavLink><br />
                <NavLink to="/dashboard/profile">Profile</NavLink><br />
                <NavLink to="/dashboard/settings">Settings</NavLink>
            </aside>

            {/* Контент вложенного маршрута */}
            <main style={{ flex: 1, padding: 16 }}>
                <Outlet />  {/* здесь рендерится дочерний маршрут */}
            </main>
        </div>
    );
}

// Настройка вложенных маршрутов в App:
// <Route path="/dashboard" element={<DashboardLayout />}>
//     <Route index          element={<OverviewPage />}  />  ← /dashboard
//     <Route path="profile" element={<ProfilePage />}   />  ← /dashboard/profile
//     <Route path="settings" element={<SettingsPage />} />  ← /dashboard/settings
// </Route>


// ────────────────────────────────────────────────────────────
// 6. ЗАЩИЩЁННЫЕ МАРШРУТЫ (PROTECTED ROUTES)
//    Перенаправляем неавторизованных пользователей
// ────────────────────────────────────────────────────────────

function ProtectedRoute({ isAuthenticated, children }) {
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

// Использование:
// <Route
//     path="/dashboard"
//     element={
//         <ProtectedRoute isAuthenticated={isLoggedIn}>
//             <DashboardPage />
//         </ProtectedRoute>
//     }
// />


// ────────────────────────────────────────────────────────────
// 7. ПОЛНАЯ СТРУКТУРА ПРИЛОЖЕНИЯ
// ────────────────────────────────────────────────────────────

/*
function AppFull() {
    const [isLoggedIn] = useState(false);

    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/"        element={<HomePage />}      />
                <Route path="/about"   element={<AboutPage />}     />
                <Route path="/login"   element={<LoginPage />}     />

                <Route path="/users"   element={<UsersListPage />} />
                <Route path="/users/:id" element={<UserPage />}    />

                <Route
                    path="/dashboard/*"
                    element={
                        <ProtectedRoute isAuthenticated={isLoggedIn}>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index           element={<OverviewPage />}  />
                    <Route path="profile"  element={<ProfilePage />}   />
                    <Route path="settings" element={<SettingsPage />}  />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}
*/


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Создай многостраничное React-приложение со следующими страницами:

//  / — Home: красивая главная страница с приветствием

//  /posts — Posts: список постов загруженных с API
//            https://jsonplaceholder.typicode.com/posts?_limit=10

//  /posts/:id — Post Detail: детали конкретного поста
//               Загружай: https://jsonplaceholder.typicode.com/posts/{id}
//               Показывай заголовок, текст, userId

//  /users — Users: список пользователей с API

//  /users/:id — User Profile: детали пользователя

//  * — 404 страница с кнопкой "Go Home"

//  Навигация должна подсвечивать активный раздел.

// ────────────────────────────────────────────────────────────

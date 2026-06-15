// ============================================================
//  УРОК 16 — ФИНАЛЬНЫЙ ПРОЕКТ: ФИНАЛЬНЫЕ ШТРИХИ И ЧЕКЛИСТ
//  TechBlog — завершение проекта
//  GlobalIT | 2026
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. КАК ЗАПУСТИТЬ ПРОЕКТ ПОЛНОСТЬЮ
// ────────────────────────────────────────────────────────────

/*
  Шаг 1: Запусти MongoDB
  mongod --dbpath ./data/db

  Шаг 2: Запусти Backend (в папке techblog/backend)
  npm run dev   (или node server.js)
  → Сервер: http://localhost:5000

  Шаг 3: Запусти Frontend (в папке techblog/frontend)
  npm start
  → Сайт: http://localhost:3000
*/


// ────────────────────────────────────────────────────────────
// 2. ФИНАЛЬНЫЙ ЧЕКЛИСТ ПРОЕКТА
//    Проверь каждый пункт перед тем как считать проект готовым
// ────────────────────────────────────────────────────────────

const checklist = {

    backend: {
        "MongoDB connected":                true,
        "POST /api/auth/register works":    true,
        "POST /api/auth/login returns JWT": true,
        "GET  /api/auth/me (with token)":   true,
        "GET  /api/posts (list)":           true,
        "GET  /api/posts?search=...":       true,
        "GET  /api/posts/:id (views++)":    true,
        "POST /api/posts (auth required)":  true,
        "PUT  /api/posts/:id (author only)": true,
        "DELETE /api/posts/:id (auth)":     true,
        "POST /api/posts/:id/like":         true,
        "GET  /api/posts/:id/comments":     true,
        "POST /api/posts/:id/comments":     true,
        "Invalid token returns 401":        true,
        "Other user delete returns 403":    true,
    },

    frontend: {
        "Home page loads posts":            true,
        "Search works in real time":        true,
        "Filter by tag works":              true,
        "Pagination works":                 true,
        "Login page works":                 true,
        "Register page works":              true,
        "Nav changes when logged in":       true,
        "Logout clears session":            true,
        "Create post (auth only)":          true,
        "Post detail page loads":           true,
        "Like button works":                true,
        "Comments load and submit":         true,
        "Delete button (only for author)":  true,
        "Mobile responsive":                true,
        "Loading states shown":             true,
        "Error states handled":             true,
    }
};

// Считаем прогресс
const allTasks = Object.values(checklist).flatMap(Object.values);
const done     = allTasks.filter(Boolean).length;
console.log(`Project complete: ${done}/${allTasks.length} tasks done`);


// ────────────────────────────────────────────────────────────
// 3. ЧТО МОЖНО УЛУЧШИТЬ (БОНУС)
//    Эти функции не обязательны, но сделают проект лучше
// ────────────────────────────────────────────────────────────

/*
  BACKEND (бонус):
  ✦ Загрузка аватаров и обложек постов (multer + cloudinary)
  ✦ Email подтверждение при регистрации (nodemailer)
  ✦ Rate limiting — защита от спама (express-rate-limit)
  ✦ Helmet — безопасные HTTP заголовки
  ✦ Refresh tokens — автообновление JWT
  ✦ Redis кэш для популярных постов

  FRONTEND (бонус):
  ✦ Markdown редактор для постов (react-md-editor)
  ✦ Бесконечная прокрутка вместо пагинации
  ✦ Оптимистичные обновления (лайк без ожидания сервера)
  ✦ Скелетон-загрузка вместо "Loading..."
  ✦ Toast уведомления (react-hot-toast)
  ✦ PWA — работа без интернета (service worker)
*/


// ────────────────────────────────────────────────────────────
// 4. ЧТО ИЗУЧИЛИ ЗА 16 ДНЕЙ
// ────────────────────────────────────────────────────────────

const courseSummary = [
    { day:  1, topic: "JavaScript start — variables, types, operators, conditions" },
    { day:  2, topic: "JavaScript practice — functions, arrays, objects, modern syntax" },
    { day:  3, topic: "DOM — querySelector, events, createElement" },
    { day:  4, topic: "Forms, JSON, Fetch API, async/await" },
    { day:  5, topic: "React — JSX, components, props, lists" },
    { day:  6, topic: "React — useState, forms, objects and arrays in state" },
    { day:  7, topic: "React — useEffect, custom hooks, API loading" },
    { day:  8, topic: "React Router — navigation, params, protected routes" },
    { day:  9, topic: "Node.js — modules, fs, http, npm" },
    { day: 10, topic: "Express.js — REST API, middleware, routing" },
    { day: 11, topic: "MongoDB + Mongoose — schemas, CRUD, populate" },
    { day: 12, topic: "Authentication — JWT + bcrypt" },
    { day: 13, topic: "Final Project — TechBlog backend setup" },
    { day: 14, topic: "Final Project — posts, comments, likes API" },
    { day: 15, topic: "Final Project — React frontend" },
    { day: 16, topic: "Final Project — CSS, checklist, demo" },
];

console.log("\n=== COURSE SUMMARY ===");
courseSummary.forEach(({ day, topic }) => {
    console.log(`Day ${String(day).padStart(2, "0")}: ${topic}`);
});
console.log("======================");
console.log("Congratulations! You built a full-stack web application!");


// ────────────────────────────────────────────────────────────
// 5. СЛЕДУЮЩИЕ ШАГИ В ПРОГРАММИРОВАНИИ
// ────────────────────────────────────────────────────────────

/*
  После этого курса рекомендуем изучить:

  JAVASCRIPT (углублённо):
  - TypeScript          — типизация (обязательно для работы!)
  - Design Patterns     — паттерны проектирования

  REACT (углублённо):
  - Redux / Zustand     — глобальное состояние
  - React Query         — умная работа с API
  - Next.js             — React + SSR (серверный рендеринг)
  - Testing (Jest + RTL) — тесты для компонентов

  NODE.JS (углублённо):
  - NestJS              — структурированный backend framework
  - GraphQL             — альтернатива REST
  - WebSockets          — реальное время (чат, уведомления)
  - Docker              — контейнеризация

  БАЗА ДАННЫХ:
  - PostgreSQL + Prisma — реляционная БД
  - Redis               — кэширование

  DEVOPS:
  - Git + GitHub        — контроль версий (обязательно!)
  - CI/CD (GitHub Actions)
  - Deploy: Vercel (frontend) + Railway / Render (backend)
*/

console.log("\nWhat's next? Keep coding every day. You've got this! 🚀");

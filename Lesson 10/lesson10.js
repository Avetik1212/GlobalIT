// ============================================================
//  УРОК 10 — EXPRESS.JS: REST API
//  GlobalIT | 2026
// ============================================================
//
//  Express — самый популярный веб-фреймворк для Node.js.
//  Позволяет быстро создавать серверы и REST API.
//
//  Установка:
//  npm init -y
//  npm install express
//  npm install nodemon --save-dev
//
//  Запуск: node lesson10.js
//  Разработка: nodemon lesson10.js
// ============================================================

const express = require("express");
const app = express();

// ────────────────────────────────────────────────────────────
// 1. MIDDLEWARE (ПРОМЕЖУТОЧНЫЕ ОБРАБОТЧИКИ)
//    Middleware — функции которые выполняются ДО маршрутов.
//    Каждый middleware получает (req, res, next).
//    Вызов next() — передать управление дальше.
// ────────────────────────────────────────────────────────────
//Middleware-ը նման է դռան մոտ կանգնած ստուգողին։ Request-ը գալիս է, middleware-ը ստուգում կամ փոփոխում է այն, հետո ասում է՝ անցիր առաջ։ 
// Այդ «անցիր առաջ»-ը հենց next()-ն է։ Եթե middleware-ը չի կանչում next(), ապա request-ը չի հասնի маршруտին և սերվերը չի պատասխանելու։
// Встроенный middleware — парсить JSON в теле запроса
app.use(express.json());

// Встроенный middleware — парсить form-data
app.use(express.urlencoded({ extended: true }));

// Логирование всех запросов (наш кастомный middleware)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // обязательно! без него запрос зависнет
    // օրնիակ [2026-06-01T10:00:00.000Z] GET /users
});

// CORS — разрешаем запросы с других доменов (нужно для React)
// npm install cors
const cors = require("cors");
app.use(cors());


// ────────────────────────────────────────────────────────────
// 2. МАРШРУТЫ (ROUTES)
//    GET    — получить данные
//    POST   — создать
//    PUT    — полностью обновить
//    PATCH  — частично обновить
//    DELETE — удалить
// ────────────────────────────────────────────────────────────

// Временная "база данных" в памяти
let users = [
    { id: 1, name: "Alex",  email: "alex@mail.com",  age: 25, city: "London" },
    { id: 2, name: "Sarah", email: "sarah@mail.com", age: 22, city: "Berlin" },
    { id: 3, name: "Tom",   email: "tom@mail.com",   age: 30, city: "London" },
];

// GET /users — получить всех пользователей
app.get("/users", (req, res) => {
    // Поиск по query параметру: GET /users?city=London
    const { city, search } = req.query;

    let result = [...users];

    if (city)   result = result.filter(u => u.city.toLowerCase() === city.toLowerCase());
    if (search) result = result.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

    res.json({
        count: result.length,
        users: result
    });
});

// GET /users/:id — получить одного пользователя
app.get("/users/:id", (req, res) => {
    const id   = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
});

// POST /users — создать пользователя
app.post("/users", (req, res) => {
    const { name, email, age, city } = req.body;

    // Валидация
    if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
    }

    // Проверка уникальности email
    const exists = users.find(u => u.email === email);
    if (exists) {
        return res.status(400).json({ error: "Email already taken" });
    }

    const newUser = {
        id:    Date.now(),
        name,
        email,
        age:   age || null,
        city:  city || ""
    };

    users.push(newUser);
    res.status(201).json(newUser); // 201 = Created
});

// PUT /users/:id — полное обновление
app.put("/users/:id", (req, res) => {
    const id    = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    // Полная замена (сохраняем только id)
    users[index] = { id, ...req.body };
    res.json(users[index]);
});

// PATCH /users/:id — частичное обновление
app.patch("/users/:id", (req, res) => {
    const id    = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    // Обновляем только переданные поля
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
});

// DELETE /users/:id — удалить
app.delete("/users/:id", (req, res) => {
    const id    = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    users.splice(index, 1);
    res.json({ message: `User ${id} deleted successfully` });
});


// ────────────────────────────────────────────────────────────
// 3. РОУТЕР — РАЗДЕЛЕНИЕ МАРШРУТОВ ПО ФАЙЛАМ
//    В реальных проектах каждый ресурс = отдельный файл
// ────────────────────────────────────────────────────────────

// Файл: routes/products.js
// -----------------------------------------
// const express = require("express");
// const router  = express.Router();
//
// let products = [
//     { id: 1, name: "Laptop",     price: 999,  stock: 5  },
//     { id: 2, name: "Phone",      price: 599,  stock: 10 },
//     { id: 3, name: "Headphones", price: 149,  stock: 20 },
// ];
//
// router.get("/",    (req, res) => res.json(products));
// router.get("/:id", (req, res) => {
//     const product = products.find(p => p.id === parseInt(req.params.id));
//     product ? res.json(product) : res.status(404).json({ error: "Not found" });
// });
// router.post("/", (req, res) => {
//     const product = { id: Date.now(), ...req.body };
//     products.push(product);
//     res.status(201).json(product);
// });
//
// module.exports = router;
// -----------------------------------------

// В server.js:
// const productsRouter = require("./routes/products");
// app.use("/products", productsRouter);


// ────────────────────────────────────────────────────────────
// 4. MIDDLEWARE ДЛЯ АВТОРИЗАЦИИ (ЗАГЛУШКА)
// ────────────────────────────────────────────────────────────

// Проверяем наличие API ключа в заголовке
function requireApiKey(req, res, next) {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey || apiKey !== "secret-key-12345") {
        return res.status(401).json({ error: "Invalid or missing API key" });
    }

    next(); // ключ верный — передаём управление маршруту
}

// Защищённый маршрут
app.get("/admin/stats", requireApiKey, (req, res) => {
    res.json({
        totalUsers: users.length,
        cities: [...new Set(users.map(u => u.city))],
        avgAge: Math.round(users.reduce((s, u) => s + u.age, 0) / users.length)
    });
});


// ────────────────────────────────────────────────────────────
// 5. ОБРАБОТКА ОШИБОК
// ────────────────────────────────────────────────────────────

// Маршрут для несуществующих URL
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Глобальный обработчик ошибок (4 параметра — обязательно!)
app.use((error, req, res, next) => {
    console.error("Server error:", error.message);
    res.status(500).json({ error: "Internal server error" });
});


// ────────────────────────────────────────────────────────────
// 6. ЗАПУСК СЕРВЕРА
// ────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\nServer running on http://localhost:${PORT}`);
    console.log("\nAvailable endpoints:");
    console.log("  GET    /users            — all users");
    console.log("  GET    /users?city=London — filter by city");
    console.log("  GET    /users/:id        — one user");
    console.log("  POST   /users            — create user");
    console.log("  PUT    /users/:id        — full update");
    console.log("  PATCH  /users/:id        — partial update");
    console.log("  DELETE /users/:id        — delete user");
    console.log("  GET    /admin/stats      — stats (needs API key)");
});


// ────────────────────────────────────────────────────────────
// 7. КАК ТЕСТИРОВАТЬ API
//    Используй Postman, Insomnia или команды curl
//
//  Примеры запросов:
//  GET    http://localhost:3000/users
//  GET    http://localhost:3000/users/1
//  GET    http://localhost:3000/users?city=London
//  POST   http://localhost:3000/users
//         Body: { "name": "Kate", "email": "kate@mail.com", "age": 28 }
//  PATCH  http://localhost:3000/users/1
//         Body: { "city": "Paris" }
//  DELETE http://localhost:3000/users/2
// ────────────────────────────────────────────────────────────


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Создай REST API для интернет-магазина:
//
//  Ресурс: products
//  Поля: id, name, price, category, stock (количество)
//
//  Маршруты:
//  GET    /products              — все товары
//  GET    /products?category=electronics — фильтр по категории
//  GET    /products/:id          — один товар
//  POST   /products              — создать товар
//  PATCH  /products/:id          — обновить цену/количество
//  DELETE /products/:id          — удалить товар
//  GET    /products/stats        — статистика:
//                                  { total, categories, avgPrice, outOfStock }
//
//  Валидация при создании:
//  - name: обязательно, минимум 2 символа
//  - price: обязательно, > 0
//  - stock: >= 0, по умолчанию 0
//
// ────────────────────────────────────────────────────────────

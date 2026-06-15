// ============================================================
//  УРОК 12 — АУТЕНТИФИКАЦИЯ: JWT + BCRYPT
//  GlobalIT | 2026
// ============================================================
//
//  Аутентификация — проверка личности пользователя.
//  Авторизация — проверка прав доступа.
//
//  JWT (JSON Web Token) — способ безопасно передавать
//  данные между клиентом и сервером в виде токена.
//
//  Установка:
//  npm install express mongoose bcryptjs jsonwebtoken
//  npm install dotenv
// ============================================================

const express    = require("express");
const mongoose   = require("mongoose");
const bcrypt     = require("bcryptjs");
const jwt        = require("jsonwebtoken");

const app = express();
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "my-super-secret-key-change-in-production";
const JWT_EXPIRE = "7d"; // токен живёт 7 дней


// ────────────────────────────────────────────────────────────
// 1. МОДЕЛЬ ПОЛЬЗОВАТЕЛЯ С ХЭШИРОВАНИЕМ ПАРОЛЯ
// ────────────────────────────────────────────────────────────

const userSchema = new mongoose.Schema({
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    role:     { type: String, enum: ["user", "admin", "moderator"], default: "user" },
    avatar:   { type: String, default: "" },
}, { timestamps: true });

// Хэшируем пароль перед сохранением
userSchema.pre("save", async function(next) {
    if (!this.isModified("password")) return next(); // только если пароль изменился
    this.password = await bcrypt.hash(this.password, 12); // 12 = сложность хэширования
    next();
});

// Метод для сравнения паролей
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);


// ────────────────────────────────────────────────────────────
// 2. КАК РАБОТАЕТ JWT
//
//    1. Пользователь вводит email + password
//    2. Сервер проверяет → создаёт JWT токен
//    3. Отправляет токен клиенту
//    4. Клиент сохраняет токен (localStorage)
//    5. При каждом запросе — отправляет токен в заголовке:
//       Authorization: Bearer <token>
//    6. Сервер проверяет токен → пропускает или отклоняет
// ────────────────────────────────────────────────────────────

function generateToken(userId) {
    return jwt.sign(
        { id: userId },   // payload — данные внутри токена
        JWT_SECRET,        // секретный ключ
        { expiresIn: JWT_EXPIRE }
    );
}

// Пример токена:
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJpZCI6IjY0ZjFhMmIzYzRkNWU2ZjdhOGI5YzBkMSIsImlhdCI6MTY5MjQ3MDQwMCwiZXhwIjoxNjkzMDc1MjAwfQ.
// abc123signature


// ────────────────────────────────────────────────────────────
// 3. РЕГИСТРАЦИЯ
// ────────────────────────────────────────────────────────────

app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Валидация
        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters" });
        }

        // Проверяем что email не занят
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ error: "Email already registered" });
        }

        // Создаём пользователя (пароль хэшируется автоматически в pre-save)
        const user = await User.create({ name, email, password });

        // Генерируем токен
        const token = generateToken(user._id);

        res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                id:    user._id,
                name:  user.name,
                email: user.email,
                role:  user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ────────────────────────────────────────────────────────────
// 4. ВХОД (LOGIN)
// ────────────────────────────────────────────────────────────

app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email and password required" });
        }

        // Ищем пользователя
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" }); // намеренно нечёткая ошибка
        }

        // Проверяем пароль
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = generateToken(user._id);

        res.json({
            message: "Login successful",
            token,
            user: {
                id:    user._id,
                name:  user.name,
                email: user.email,
                role:  user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ────────────────────────────────────────────────────────────
// 5. MIDDLEWARE АУТЕНТИФИКАЦИИ
//    Проверяет токен перед защищёнными маршрутами
// ────────────────────────────────────────────────────────────

async function authenticate(req, res, next) {
    try {
        // Читаем токен из заголовка: "Bearer <token>"
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "No token provided" });
        }

        const token = authHeader.split(" ")[1]; // берём часть после "Bearer "

        // Верифицируем токен
        const decoded = jwt.verify(token, JWT_SECRET); // бросит ошибку если неверный/просроченный

        // Находим пользователя в БД
        const user = await User.findById(decoded.id).select("-password"); // исключаем пароль
        if (!user) {
            return res.status(401).json({ error: "User not found" });
        }

        req.user = user; // прикрепляем к запросу
        next();

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ error: "Token has expired" });
        }
        res.status(401).json({ error: "Invalid token" });
    }
}

// Middleware для проверки роли (только для admin)
function requireRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({ error: "Access forbidden" });
        }
        next();
    };
}


// ────────────────────────────────────────────────────────────
// 6. ЗАЩИЩЁННЫЕ МАРШРУТЫ
// ────────────────────────────────────────────────────────────

// Получить профиль текущего пользователя
app.get("/api/auth/me", authenticate, (req, res) => {
    res.json({ user: req.user }); // req.user установили в middleware
});

// Обновить профиль
app.patch("/api/auth/me", authenticate, async (req, res) => {
    const allowed = ["name", "avatar", "age"]; // только эти поля можно менять
    const updates = {};

    allowed.forEach(field => {
        if (req.body[field] !== undefined) {
            updates[field] = req.body[field];
        }
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
    res.json({ user });
});

// Только для администраторов
app.get("/api/admin/users", authenticate, requireRole("admin"), async (req, res) => {
    const users = await User.find().select("-password");
    res.json({ count: users.length, users });
});

// Смена пароля
app.post("/api/auth/change-password", authenticate, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: "Both passwords required" });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ error: "New password too short" });
        }

        const user = await User.findById(req.user._id);
        const isMatch = await user.comparePassword(currentPassword);

        if (!isMatch) {
            return res.status(401).json({ error: "Current password is wrong" });
        }

        user.password = newPassword; // хэшируется автоматически в pre-save
        await user.save();

        res.json({ message: "Password changed successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//Ամբողջ Authentication Flow
//REGISTER
//    ↓
// User.create()
//    ↓
// bcrypt.hash()
//    ↓
// MongoDB

// LOGIN
//    ↓
// findOne()
//    ↓
// bcrypt.compare()
//    ↓
// jwt.sign()
//    ↓
// TOKEN

// CLIENT
//    ↓
// localStorage

// REQUEST
//    ↓
// Authorization: Bearer TOKEN
//    ↓
// authenticate()
//    ↓
// jwt.verify()
//    ↓
// req.user
//    ↓
// Protected Route

// ────────────────────────────────────────────────────────────
// 7. КАК ИСПОЛЬЗОВАТЬ ТОКЕН НА ФРОНТЕНДЕ (React)
// ────────────────────────────────────────────────────────────

/*
// Вход и сохранение токена
async function login(email, password) {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();

    if (response.ok) {
        localStorage.setItem("token", data.token);   // сохраняем токен
        localStorage.setItem("user", JSON.stringify(data.user));
        return data.user;
    }
    throw new Error(data.error);
}

// Запрос к защищённому маршруту
async function getMyProfile() {
    const token = localStorage.getItem("token");

    const response = await fetch("/api/auth/me", {
        headers: {
            "Authorization": `Bearer ${token}`  // отправляем токен
        }
    });

    if (response.status === 401) {
        localStorage.removeItem("token"); // токен устарел — выходим
        window.location.href = "/login";
        return;
    }

    return await response.json();
}

// Выход
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
}
*/


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Создай полноценную систему аутентификации:
//
//  POST /api/auth/register  — регистрация
//  POST /api/auth/login     — вход
//  GET  /api/auth/me        — мой профиль (токен!)
//  POST /api/auth/logout    — выход (очистить токен на клиенте)
//  POST /api/auth/change-password — смена пароля (токен!)
//
//  Дополнительно:
//  - Добавь поле "avatar" (URL картинки)
//  - GET /api/users/:id/public — публичный профиль (без email/пароля)
//  - Создай маршрут для постов: POST /api/posts (токен!)
//    author = req.user._id (берём из токена, не из тела запроса!)
//
// ────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Auth server running on port ${PORT}`));

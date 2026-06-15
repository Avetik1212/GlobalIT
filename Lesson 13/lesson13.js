// ============================================================
//  УРОК 13 — ФИНАЛЬНЫЙ ПРОЕКТ: НАСТРОЙКА И BACKEND
//  TechBlog — платформа для публикации статей
//  GlobalIT | 2026
// ============================================================
//
//  Стек технологий:
//  Frontend:  React + React Router + CSS
//  Backend:   Node.js + Express
//  Database:  MongoDB + Mongoose
//  Auth:      JWT + bcryptjs
//
//  Структура проекта:
//  techblog/
//    backend/
//      models/          User.js, Post.js, Comment.js
//      routes/          auth.js, posts.js, comments.js
//      middleware/      auth.js
//      server.js
//      package.json
//    frontend/
//      src/
//        components/    Header.jsx, PostCard.jsx
//        pages/         Home.jsx, Post.jsx, Login.jsx
//        context/       AuthContext.jsx
//        App.jsx
//      package.json
//
//  Установка backend:
//  cd backend
//  npm init -y
//  npm install express mongoose bcryptjs jsonwebtoken cors dotenv
//  npm install nodemon --save-dev
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. server.js — ТОЧКА ВХОДА БЭКЕНДА
// ────────────────────────────────────────────────────────────

const express   = require("express");
const mongoose  = require("mongoose");
const cors      = require("cors");
require("dotenv").config(); // загружаем переменные из .env

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // разрешаем запросы с React
app.use(express.json());

// Подключаем роутеры
app.use("/api/auth",     require("./routes/auth"));
app.use("/api/posts",    require("./routes/posts"));
app.use("/api/comments", require("./routes/comments"));

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Глобальная обработка ошибок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong" });
});

// Подключение к MongoDB и запуск
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/techblog")
    .then(() => {
        console.log("MongoDB connected");
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));
    })
    .catch(err => console.error("DB Error:", err));


// ────────────────────────────────────────────────────────────
// 2. models/User.js — МОДЕЛЬ ПОЛЬЗОВАТЕЛЯ
// ────────────────────────────────────────────────────────────

/*
const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    avatar:   { type: String, default: "" },
    bio:      { type: String, default: "", maxlength: 200 },
    role:     { type: String, enum: ["user", "admin"], default: "user" },
}, { timestamps: true });

userSchema.pre("save", async function(next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

userSchema.methods.comparePassword = async function(password) {
    return bcrypt.compare(password, this.password);
};

// Не отправляем пароль в JSON ответах
userSchema.methods.toJSON = function() {
    const obj = this.toObject();
    delete obj.password;
    return obj;
};

module.exports = mongoose.model("User", userSchema);
*/


// ────────────────────────────────────────────────────────────
// 3. models/Post.js — МОДЕЛЬ ПОСТА
// ────────────────────────────────────────────────────────────

/*
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {
        type:      String,
        required:  [true, "Title is required"],
        trim:      true,
        maxlength: [100, "Title too long"]
    },
    content: {
        type:     String,
        required: [true, "Content is required"],
        minlength: [50, "Content too short"]
    },
    excerpt: {
        type: String,
        default: function() {
            return this.content.slice(0, 150) + "...";
        }
    },
    author:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tags:    [{ type: String, trim: true, lowercase: true }],
    status:  { type: String, enum: ["draft", "published"], default: "published" },
    views:   { type: Number, default: 0 },
    likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    cover:   { type: String, default: "" },
}, { timestamps: true });

// Виртуальное поле — количество лайков
postSchema.virtual("likesCount").get(function() {
    return this.likes.length;
});

// Виртуальное поле — время чтения (1 мин на 200 слов)
postSchema.virtual("readTime").get(function() {
    const words = this.content.split(" ").length;
    return Math.ceil(words / 200) + " min read";
});

module.exports = mongoose.model("Post", postSchema);
*/


// ────────────────────────────────────────────────────────────
// 4. models/Comment.js — МОДЕЛЬ КОММЕНТАРИЯ
// ────────────────────────────────────────────────────────────

/*
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    content: { type: String, required: true, trim: true, maxlength: 1000 },
    author:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    post:    { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);
*/


// ────────────────────────────────────────────────────────────
// 5. middleware/auth.js — ПРОВЕРКА JWT ТОКЕНА
// ────────────────────────────────────────────────────────────

/*
const jwt  = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async function authenticate(req, res, next) {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ error: "No token" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user    = await User.findById(decoded.id);
        if (!user) return res.status(401).json({ error: "User not found" });

        req.user = user;
        next();
    } catch (e) {
        res.status(401).json({ error: "Invalid token" });
    }
};
*/


// ────────────────────────────────────────────────────────────
// 6. routes/auth.js — РЕГИСТРАЦИЯ И ВХОД
// ────────────────────────────────────────────────────────────

/*
const express = require("express");
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const auth    = require("../middleware/auth");
const router  = express.Router();

const generateToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// POST /api/auth/register
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password)
            return res.status(400).json({ error: "All fields required" });

        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ error: "Email taken" });

        const user  = await User.create({ name, email, password });
        const token = generateToken(user._id);
        res.status(201).json({ token, user });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await user.comparePassword(password)))
            return res.status(401).json({ error: "Invalid credentials" });

        const token = generateToken(user._id);
        res.json({ token, user });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// GET /api/auth/me
router.get("/me", auth, (req, res) => {
    res.json({ user: req.user });
});

module.exports = router;
*/


// ────────────────────────────────────────────────────────────
// 7. .env ФАЙЛ — КОНФИГУРАЦИЯ (создай в папке backend)
// ────────────────────────────────────────────────────────────

/*
  Файл: backend/.env
  ------------------
  PORT=5000
  MONGO_URI=mongodb://localhost:27017/techblog
  JWT_SECRET=your-very-long-and-secret-key-here-change-me
  NODE_ENV=development
*/


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Сегодня твоя задача — настроить проект:
//
//  1. Создай папку techblog/backend
//  2. Выполни: npm init -y, установи зависимости
//  3. Создай файл .env с настройками
//  4. Создай все 3 модели: User, Post, Comment
//  5. Создай middleware/auth.js
//  6. Создай routes/auth.js (register + login + me)
//  7. Создай server.js который всё соединяет
//  8. Проверь через Postman:
//     POST /api/auth/register  → получи токен
//     POST /api/auth/login     → снова получи токен
//     GET  /api/auth/me        → с заголовком Authorization: Bearer <token>
//
// ────────────────────────────────────────────────────────────

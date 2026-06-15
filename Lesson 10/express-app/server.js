// ════════════════════════════════════════════════════════════
//  EXPRESS APP — Главный сервер
//  Уроки 10-12: Express + Mongoose + JWT
// ════════════════════════════════════════════════════════════

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const dotenv   = require('dotenv');

// Загружаем переменные из .env файла
dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Подключаем Middleware ────────────────────────────────────
app.use(cors());                          // разрешаем запросы с других доменов
app.use(express.json());                  // парсим JSON тело запроса
app.use(require('./middleware/logger'));   // логируем каждый запрос

// ── Подключаем маршруты ──────────────────────────────────────
app.use('/api/products', require('./routes/products')); // Урок 10
app.use('/api/users',    require('./routes/users'));    // Урок 11
app.use('/api/auth',     require('./routes/auth'));     // Урок 12

// ── Корневой маршрут ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Express API is running!',
    version: '1.0.0',
    routes: {
      products: '/api/products',
      users:    '/api/users',
      auth:     '/api/auth',
    },
  });
});

// ── Глобальный обработчик ошибок ─────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

// ── 404 для неизвестных маршрутов ────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// ── Подключаемся к MongoDB и запускаем сервер ────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/express-app';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected:', MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server running: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });

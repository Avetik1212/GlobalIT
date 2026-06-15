// ════════════════════════════════════════════════════════════
//  TECHBLOG — Backend сервер
//  Урок 13: настройка проекта и подключение всех компонентов
// ════════════════════════════════════════════════════════════

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const dotenv   = require('dotenv');

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ───────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

// простое логирование каждого запроса
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ── Маршруты ─────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/posts',    require('./routes/posts'));
app.use('/api/comments', require('./routes/comments'));

// корневой маршрут — проверка что сервер работает
app.get('/', (_req, res) => {
  res.json({ message: 'TechBlog API is running', version: '1.0.0' });
});

// ── Обработчик 404 ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `${req.method} ${req.url} not found` });
});

// ── Глобальный обработчик ошибок ─────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Server Error' });
});

// ── Подключение к MongoDB ────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/techblog')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB error:', err.message);
    process.exit(1);
  });

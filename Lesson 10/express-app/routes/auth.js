// ── Routes: /api/auth ────────────────────────────────────────
// Урок 12: регистрация, вход, получение профиля

const router = require('express').Router();
const jwt    = require('jsonwebtoken');
const auth   = require('../middleware/auth');
const User   = require('../models/User');

// вспомогательная функция: создаём JWT токен
function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

// POST /api/auth/register — регистрация нового пользователя
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // проверяем обязательные поля
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    // проверяем что email ещё не занят
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // создаём пользователя — пароль хешируется в pre-save хуке модели
    const user  = await User.create({ name, email, password });
    const token = generateToken(user);

    res.status(201).json({ token, user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/auth/login — вход по email + password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // сравниваем пароль с хешем через метод модели
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me — текущий пользователь (защищённый маршрут)
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/logout — выход (на клиенте просто удаляют токен)
router.post('/logout', auth, (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;

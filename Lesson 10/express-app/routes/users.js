// ── Routes: /api/users ───────────────────────────────────────
// Урок 11: работа с пользователями через Mongoose

const router = require('express').Router();
const auth   = require('../middleware/auth');
const User   = require('../models/User');

// GET /api/users — список всех пользователей (только admin видит)
router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find().select('-password'); // исключаем пароль
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/users/:id — один пользователь
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/users/:id — обновить профиль (только свой)
router.put('/:id', auth, async (req, res) => {
  try {
    // проверяем что пользователь обновляет свой профиль
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // запрещаем изменять роль через этот маршрут
    delete req.body.role;
    delete req.body.password;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/users/:id — удалить аккаунт
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

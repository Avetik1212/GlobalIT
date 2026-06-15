// ── Middleware: проверка JWT токена ──────────────────────────

const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // токен приходит в заголовке Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // верифицируем токен — если подпись верна, получаем payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // добавляем данные пользователя в запрос
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

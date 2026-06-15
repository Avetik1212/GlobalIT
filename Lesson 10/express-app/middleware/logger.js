// ── Middleware: логирование запросов ─────────────────────────

const COLORS = {
  reset:   '\x1b[0m',
  green:   '\x1b[32m',
  yellow:  '\x1b[33m',
  red:     '\x1b[31m',
  cyan:    '\x1b[36m',
  magenta: '\x1b[35m',
};

function colorMethod(method) {
  const map = { GET: COLORS.green, POST: COLORS.cyan, PUT: COLORS.yellow, PATCH: COLORS.yellow, DELETE: COLORS.red };
  return (map[method] || COLORS.magenta) + method + COLORS.reset;
}

// middleware — функция с тремя параметрами: req, res, next
module.exports = (req, res, next) => {
  const start = Date.now();
  const time  = new Date().toLocaleTimeString('en-US', { hour12: false });

  // когда ответ отправлен — логируем статус и время
  res.on('finish', () => {
    const ms     = Date.now() - start;
    const status = res.statusCode >= 400 ? COLORS.red + res.statusCode + COLORS.reset
                                         : COLORS.green + res.statusCode + COLORS.reset;
    console.log(`[${time}] ${colorMethod(req.method)} ${req.url} → ${status} (${ms}ms)`);
  });

  next(); // передаём управление следующему middleware / маршруту
};

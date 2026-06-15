// ── HTTP сервер без Express ────────────────────────────────
// Запуск: node server.js  →  http://localhost:3000

const http   = require('http');
const fs     = require('fs');
const path   = require('path');
const logger = require('./modules/logger');

const PORT = 3000;

const server = http.createServer((req, res) => {
  logger.info(`${req.method} ${req.url}`);

  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/' && req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: 'Welcome to Node.js server!', status: 'ok' }));

  } else if (req.url === '/time' && req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ time: new Date().toISOString() }));

  } else if (req.url === '/info' && req.method === 'GET') {
    const os = require('os');
    res.statusCode = 200;
    res.end(JSON.stringify({
      platform:     os.platform(),
      node_version: process.version,
      uptime_sec:   Math.round(process.uptime()),
      memory_mb:    Math.round(os.freemem() / 1024 / 1024),
    }));

  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: `Route ${req.method} ${req.url} not found` }));
  }
});

server.listen(PORT, () => {
  logger.success(`Server running: http://localhost:${PORT}`);
  console.log('Routes:');
  console.log('  GET /       → welcome message');
  console.log('  GET /time   → current time');
  console.log('  GET /info   → system info');
});

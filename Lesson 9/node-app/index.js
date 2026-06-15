// ============================================================
//  Lesson 9 — Node.js Basics
//  Запуск: node index.js
// ============================================================

const os   = require('os');
const path = require('path');
const fs   = require('fs');

// ── 1. Информация о системе ───────────────────────────────
console.log('=== SYSTEM INFO ===');
console.log('Node version:', process.version);
console.log('Platform:',     os.platform());
console.log('CPU cores:',    os.cpus().length);
console.log('Free memory:',  Math.round(os.freemem() / 1024 / 1024) + ' MB');
console.log('Home dir:',     os.homedir());

// ── 2. Аргументы командной строки ─────────────────────────
// Запуск: node index.js hello world
const args = process.argv.slice(2);
if (args.length > 0) {
  console.log('\n=== CLI ARGS ===');
  args.forEach((arg, i) => console.log(`  arg[${i}]: ${arg}`));
}

// ── 3. Работа с путями ────────────────────────────────────
console.log('\n=== PATHS ===');
const filePath = '/users/alex/projects/app.js';
console.log('basename:', path.basename(filePath)); // app.js
console.log('dirname: ', path.dirname(filePath));  // /users/alex/projects
console.log('extname: ', path.extname(filePath));  // .js
console.log('join:    ', path.join('users', 'alex', 'file.txt'));

// ── 4. Работа с файлами ───────────────────────────────────
console.log('\n=== FILES ===');

// Записываем файл
fs.writeFileSync('./files/hello.txt', 'Hello from Node.js!\nSecond line.');
console.log('File written: ./files/hello.txt');

// Читаем файл
const content = fs.readFileSync('./files/hello.txt', 'utf8');
console.log('File content:\n' + content);

// Добавляем строку
fs.appendFileSync('./files/hello.txt', '\nThird line appended.');

// Список файлов в папке
const list = fs.readdirSync('./files');
console.log('Files in /files:', list);

// ── 5. Импорт своих модулей ───────────────────────────────
console.log('\n=== CUSTOM MODULES ===');
const math   = require('./modules/math');
const logger = require('./modules/logger');

console.log('add(5, 3)     =', math.add(5, 3));
console.log('multiply(4,6) =', math.multiply(4, 6));
console.log('factorial(5)  =', math.factorial(5));

logger.info('Server started');
logger.warn('Low memory');
logger.error('Connection failed');

// ── 6. Переменные окружения ───────────────────────────────
console.log('\n=== ENV VARS ===');
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
console.log('PORT:',     PORT);
console.log('NODE_ENV:', NODE_ENV);

console.log('\n✅ Done! All examples ran successfully.');

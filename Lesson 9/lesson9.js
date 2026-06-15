// ============================================================
//  УРОК 9 — NODE.JS: JAVASCRIPT НА СЕРВЕРЕ
//  GlobalIT | 2026
// ============================================================
//
//  Node.js — среда выполнения JavaScript вне браузера.
//  Позволяет писать серверный код на JavaScript.
//
//  Установка:
//  1. nodejs.org — скачай и установи Node.js
//  2. Проверь: node --version   → v20.x.x
//              npm --version    → 10.x.x
//
//  Запуск файла: node lesson9.js
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. МОДУЛИ В NODE.JS
//    Node.js использует CommonJS систему модулей
//    require() — импортировать
//    module.exports — экспортировать
// ────────────────────────────────────────────────────────────

// Встроенные модули Node.js (не нужно устанавливать)
const path = require("path");
const os   = require("os");

console.log("Platform:", os.platform());   // win32 / linux / darwin
console.log("CPU cores:", os.cpus().length);
console.log("Free memory:", Math.round(os.freemem() / 1024 / 1024) + " MB");
console.log("Home dir:", os.homedir());

// Модуль path — работа с путями файлов
const filePath = "/users/Avetik/projects/app.js";
console.log("Basename:", path.basename(filePath));   // app.js
console.log("Dirname:",  path.dirname(filePath));    // /users/Avetik/projects
console.log("Ext:",      path.extname(filePath));    // .js
console.log("Joined:", path.join("users", "Avetik", "file.txt")); // users/Avetik/file.txt


// ────────────────────────────────────────────────────────────
// 2. МОДУЛЬ fs — РАБОТА С ФАЙЛАМИ
// ────────────────────────────────────────────────────────────

const fs = require("fs");

// Синхронное чтение (блокирует выполнение)
try {
    const content = fs.readFileSync("./test.txt", "utf8");
    console.log("File content:", content);
} catch (e) {
    console.log("File not found"); // нет файла — не ошибка
}

// Запись файла
fs.writeFile("./output.txt", "Hello from Node.js!\nSecond line.");
console.log("File written!");

// Добавление в конец файла
fs.appendFileSync("./output.txt", "\nThird line added.");

// Асинхронное чтение (НЕ блокирует — правильный способ)
fs.readFile("./output.txt", "utf8", (error, data) => {
    if (error) {
        console.log("Read error:", error.message);
        return;
    }
    console.log("Async read:", data);
});

// Проверить существует ли файл
const exists = fs.existsSync("./output.txt");
console.log("File exists:", exists); // true / false

// Список файлов в папке
const files = fs.readdirSync("./");
console.log("Files in current dir:", files);

// Создать папку
if (!fs.existsSync("./data")) {
    fs.mkdirSync("./data");
    console.log("Folder created!");
}


// ────────────────────────────────────────────────────────────
// 3. fs С ПРОМИСАМИ (СОВРЕМЕННЫЙ СПОСОБ)
// ────────────────────────────────────────────────────────────

const fsPromises = require("fs").promises;

async function workWithFiles() {
    try {
        // Записываем файл
        await fsPromises.writeFile("./data/users.json", JSON.stringify([
            { id: 1, name: "Alex",  email: "alex@mail.com" },
            { id: 2, name: "Sarah", email: "sarah@mail.com" },
        ], null, 2));
        console.log("users.json created!");

        // Читаем файл
        const content = await fsPromises.readFile("./data/users.json", "utf8");
        const users   = JSON.parse(content);
        console.log("Users loaded:", users.length, "users");
        users.forEach(u => console.log(` - ${u.name}: ${u.email}`));

    } catch (e) {
        console.log("File error:", e.message);
    }
}

workWithFiles();


// ────────────────────────────────────────────────────────────
// 4. HTTP СЕРВЕР — ВСТРОЕННЫЙ МОДУЛЬ
//    Создаём сервер без дополнительных библиотек
// ────────────────────────────────────────────────────────────

const http = require("http");

const server = http.createServer((req, res) => {
    // req — объект запроса
    // res — объект ответа

    console.log(`${req.method} ${req.url}`); // GET /about

    // Устанавливаем заголовки
    res.setHeader("Content-Type", "application/json");

    // Простой роутинг
    if (req.url === "/" && req.method === "GET") {
        res.statusCode = 200;
        res.end(JSON.stringify({ message: "Welcome to Node.js server!" }));

    } else if (req.url === "/users" && req.method === "GET") {
        res.statusCode = 200;
        res.end(JSON.stringify([
            { id: 1, name: "Alex" },
            { id: 2, name: "Sarah" },
        ]));

    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

// Запускаем сервер
// РАСКОММЕНТИРУЙ ЧТОБЫ ЗАПУСТИТЬ:
server.listen(4000, () => {
    console.log("Server running: http://localhost:4000");
});


// ────────────────────────────────────────────────────────────
// 5. NPM — МЕНЕДЖЕР ПАКЕТОВ
//    npm init -y           — создать package.json
//    npm install express   — установить пакет
//    npm install --save-dev nodemon — для разработки
//    npm run start         — запустить скрипт из package.json
// ────────────────────────────────────────────────────────────

// package.json выглядит так:
/*
{
    "name": "my-server",
    "version": "1.0.0",
    "scripts": {
        "start": "node server.js",
        "dev":   "nodemon server.js"
    },
    "dependencies": {
        "express": "^4.18.0"
    },
    "devDependencies": {
        "nodemon": "^3.0.0"
    }
}
*/


// ────────────────────────────────────────────────────────────
// 6. PROCESS — ИНФОРМАЦИЯ О ПРОЦЕССЕ NODE
// ────────────────────────────────────────────────────────────

console.log("Node version:", process.version);        // v20.x.x
console.log("Current dir:", process.cwd());           // рабочая папка
console.log("Script:", process.argv[1]);              // путь к файлу

// Аргументы командной строки
// Запуск: node lesson9.js hello world
// process.argv = ["node", "lesson9.js", "hello", "world"]
const args = process.argv.slice(2); // убираем первые два ("node" и имя файла)
if (args.length > 0) {
    console.log("CLI arguments:", args);
}

// Переменные окружения
// В .env файле: PORT=5000
// В коде:
const PORT = process.env.PORT || 4000;
console.log("Port:", PORT);

// Завершить процесс
// process.exit(0); // 0 = успех, 1 = ошибка


// ────────────────────────────────────────────────────────────
// 7. СОЗДАНИЕ СВОЕГО МОДУЛЯ
// ────────────────────────────────────────────────────────────

// Файл: utils.js
// -----------------------
// function formatDate(date) {
//     return new Date(date).toLocaleDateString("en-US");
// }
//
// function capitalize(str) {
//     return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
// }
//
// module.exports = { formatDate, capitalize };
// -----------------------

// Использование в другом файле:
// const { formatDate, capitalize } = require("./utils");
// console.log(capitalize("hello world")); // Hello world
// console.log(formatDate(new Date()));    // 4/26/2026


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Создай файл math.js который экспортирует функции:
//             add(a, b), subtract(a, b), multiply(a, b), divide(a, b).
//             Импортируй и используй их в lesson9.js.
//
//  Задание 2: Создай скрипт, который:
//             - Создаёт папку "students"
//             - Записывает в students/list.json массив из 5 студентов
//             - Читает файл обратно и выводит имена студентов
//
//  Задание 3: Создай HTTP сервер с маршрутами:
//             GET  /         → { message: "Welcome!" }
//             GET  /time     → { time: "текущее время" }
//             GET  /info     → { platform, node_version, uptime }
//             POST /echo     → возвращает тело запроса обратно
//             *              → 404
//
// ────────────────────────────────────────────────────────────

// Решение Задания 2 — раскомментируйте:

// const fs = require("fs");
//
// async function createStudentsList() {
//     const students = [
//         { id: 1, name: "Alex",  grade: 85 },
//         { id: 2, name: "Sarah", grade: 92 },
//         { id: 3, name: "Tom",   grade: 67 },
//         { id: 4, name: "Kate",  grade: 78 },
//         { id: 5, name: "Dan",   grade: 95 },
//     ];
//
//     if (!fs.existsSync("./students")) {
//         fs.mkdirSync("./students");
//     }
//
//     fs.writeFileSync("./students/list.json", JSON.stringify(students, null, 2));
//     console.log("File saved!");
//
//     const content = fs.readFileSync("./students/list.json", "utf8");
//     const loaded  = JSON.parse(content);
//     console.log("Students:");
//     loaded.forEach(s => console.log(` - ${s.name}: ${s.grade} pts`));
// }
//
// createStudentsList();

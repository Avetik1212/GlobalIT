// ============================================================
//  УРОК 3 — DOM: УПРАВЛЕНИЕ СТРАНИЦЕЙ
//  GlobalIT | 2026
// ============================================================
//
//  ВАЖНО: Этот урок нужно запускать в браузере, не в Node.js!
//  Создай файл index.html, подключи этот файл через <script src="lesson3.js">
//  и открой index.html в браузере. Код работает с HTML-страницей.
//
//  Базовый index.html для этого урока:
//
//  <!DOCTYPE html>
//  <html lang="en">
//  <head><meta charset="UTF-8"><title>DOM Lesson</title></head>
//  <body>
//    <h1 id="title">Hello World</h1>
//    <p class="text">First paragraph</p>
//    <p class="text">Second paragraph</p>
//    <button id="btn">Click me</button>
//    <ul id="list"></ul>
//    <input id="input" type="text" placeholder="Type here...">
//    <div id="box" style="width:100px;height:100px;background:blue"></div>
//    <script src="lesson3.js"></script>
//  </body>
//  </html>
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. ПОИСК ЭЛЕМЕНТОВ НА СТРАНИЦЕ
//    querySelector — находит ОДИН элемент
//    querySelectorAll — находит ВСЕ подходящие элементы
// ────────────────────────────────────────────────────────────

// По ID (# = id)
const title = document.querySelector("#title");
console.log(title); // <h1 id="title">Hello World</h1>

// По классу (. = class)
const paragraphs = document.querySelectorAll(".text");
console.log(paragraphs.length); // 2

// По тегу
const button = document.querySelector("button");

// Старые способы (работают, но querySelector лучше)
const titleOld = document.getElementById("title");
const textsOld = document.getElementsByClassName("text");


// ────────────────────────────────────────────────────────────
// 2. ИЗМЕНЕНИЕ ТЕКСТА И HTML
// ────────────────────────────────────────────────────────────

// textContent — только текст (безопасно)
title.textContent = "Welcome to DOM!";

// innerHTML — текст + HTML теги (осторожно с пользовательским вводом!)
const box = document.querySelector("#box");
box.innerHTML = "<strong>Box content</strong>";

// Чтение значения
console.log(title.textContent); // Welcome to DOM!


// ────────────────────────────────────────────────────────────
// 3. ИЗМЕНЕНИЕ СТИЛЕЙ
// ────────────────────────────────────────────────────────────

// Прямое изменение CSS (camelCase!)
title.style.color = "red";
title.style.fontSize = "32px";
title.style.backgroundColor = "lightyellow";
title.style.padding = "10px";

// Лучший способ — работа с классами
// (стили пишем в CSS, классы переключаем через JS)
title.classList.add("highlight");       // добавить класс
title.classList.remove("highlight");    // убрать класс
title.classList.toggle("active");       // есть → убрать, нет → добавить

let hasClass = title.classList.contains("active"); // true или false
console.log(hasClass);


// ────────────────────────────────────────────────────────────
// 4. АТРИБУТЫ ЭЛЕМЕНТОВ
// ────────────────────────────────────────────────────────────

const input = document.querySelector("#input");

// Читаем атрибут
console.log(input.getAttribute("placeholder")); // Type here...
console.log(input.type);                        // text

// Устанавливаем атрибут
input.setAttribute("placeholder", "Enter your name...");
input.setAttribute("disabled", "");  // делаем поле неактивным

// Убираем атрибут
input.removeAttribute("disabled");   // снова активное

// Значение поля ввода
console.log(input.value); // то, что написал пользователь


// ────────────────────────────────────────────────────────────
// 5. СОБЫТИЯ (EVENTS)
//    addEventListener — правильный способ слушать события
// ────────────────────────────────────────────────────────────

const btn = document.querySelector("#btn");

// Клик
btn.addEventListener("click", function() {
    console.log("Button was clicked!");
    title.textContent = "You clicked the button!";
});

// Со стрелочной функцией (короче)
btn.addEventListener("click", () => {
    title.style.color = "green";
});

// Наведение мыши
title.addEventListener("mouseover", () => {
    title.style.background = "yellow";
});
title.addEventListener("mouseout", () => {
    title.style.background = "";
});

// Ввод в поле
input.addEventListener("input", () => {
    title.textContent = input.value || "Start typing...";
});

// Нажатие клавиши
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("Enter pressed! Value:", input.value);
    }
});


// ────────────────────────────────────────────────────────────
// 6. СОЗДАНИЕ И УДАЛЕНИЕ ЭЛЕМЕНТОВ
// ────────────────────────────────────────────────────────────

const list = document.querySelector("#list");

// Создать новый элемент
function addItem(text) {
    const li = document.createElement("li");
    li.textContent = text;

    // Кнопка удаления
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.addEventListener("click", () => {
        li.remove(); // удалить этот элемент
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);  // добавить в конец списка
}

addItem("Learn JavaScript");
addItem("Learn React");
addItem("Build a project");

// Очистить весь список
function clearList() {
    list.innerHTML = ""; // быстрый способ очистить
}


// ────────────────────────────────────────────────────────────
// 7. ПРАКТИЧЕСКИЙ ПРИМЕР — СЧЁТЧИК
// ────────────────────────────────────────────────────────────

// Добавь в HTML:
// <h2 id="count">0</h2>
// <button id="plus">+</button>
// <button id="minus">-</button>
// <button id="reset">Reset</button>

/*
let score = 0;
const display   = document.querySelector("#count");
const plusBtn   = document.querySelector("#plus");
const minusBtn  = document.querySelector("#minus");
const resetBtn  = document.querySelector("#reset");

plusBtn.addEventListener("click", () => {
    score++;
    display.textContent = score;
    display.style.color = score > 0 ? "green" : "black";
});

minusBtn.addEventListener("click", () => {
    score--;
    display.textContent = score;
    display.style.color = score < 0 ? "red" : "black";
});

resetBtn.addEventListener("click", () => {
    score = 0;
    display.textContent = score;
    display.style.color = "black";
});
*/


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Создай кнопку "Change Color".
//             При каждом клике — меняй цвет фона страницы на
//             случайный цвет (используй Math.random() для RGB).
//
//  Задание 2: Создай поле ввода и <p> тег.
//             Всё что пишет пользователь — сразу отображается в <p>
//             (в реальном времени, событие "input").
//
//  Задание 3: To-Do List — поле ввода + кнопка "Add".
//             При клике — добавляется новый <li> в список.
//             У каждого пункта должна быть кнопка "Done"
//             (при клике перечёркивает текст).
//
// ────────────────────────────────────────────────────────────

// Решения — раскомментируйте и проверьте:

// // Задание 1
// const colorBtn = document.createElement("button");
// colorBtn.textContent = "Change Color";
// document.body.prepend(colorBtn);
// colorBtn.addEventListener("click", () => {
//     const r = Math.floor(Math.random() * 255);
//     const g = Math.floor(Math.random() * 255);
//     const b = Math.floor(Math.random() * 255);
//     document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
// });

// // Задание 2
// const liveInput = document.querySelector("#input");
// const liveOutput = document.querySelector(".text");
// liveInput.addEventListener("input", () => {
//     liveOutput.textContent = liveInput.value || "Start typing...";
// });

// // Задание 3
// // Добавь в HTML:
// // <input id="todo-input" type="text" placeholder="New task...">
// // <button id="add-btn">Add</button>
// // <ul id="todo-list"></ul>
//
// const todoInput = document.querySelector("#todo-input");
// const addBtn    = document.querySelector("#add-btn");
// const todoList  = document.querySelector("#todo-list");
//
// function addTodo() {
//     const text = todoInput.value.trim();
//     if (!text) return;
//
//     const li       = document.createElement("li");
//     const span     = document.createElement("span");
//     span.textContent = text;
//
//     const doneBtn  = document.createElement("button");
//     doneBtn.textContent = "Done";
//     doneBtn.addEventListener("click", () => {
//         span.style.textDecoration =
//             span.style.textDecoration === "line-through" ? "" : "line-through";
//     });
//
//     li.appendChild(span);
//     li.appendChild(doneBtn);
//     todoList.appendChild(li);
//     todoInput.value = "";
// }
//
// addBtn.addEventListener("click", addTodo);
// todoInput.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") addTodo();
// });

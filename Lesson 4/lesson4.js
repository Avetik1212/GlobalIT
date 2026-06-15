// ============================================================
//  УРОК 4 — ФУНКЦИИ: ОБЪЯВЛЕНИЕ, СТРЕЛКИ, ОБЛАСТЬ ВИДИМОСТИ
//  GlobalIT | 2026
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. СПОСОБЫ ОБЪЯВИТЬ ФУНКЦИЮ
// ────────────────────────────────────────────────────────────

function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Anna"));   

const square = function(n) {
    return n * n;
};
console.log(square(5));

const cube = (n) => n * n * n;
console.log(cube(3));    

const double = n => n * 2;
console.log(double(7));   

const max = (a, b) => {
    if (a > b) return a;
    return b;
};
console.log(max(10, 20)); 


// ────────────────────────────────────────────────────────────
// 2. ПАРАМЕТРЫ И АРГУМЕНТЫ
// ────────────────────────────────────────────────────────────

// Параметры по умолчанию
function power(base, exp = 2) {
    return base ** exp;
}
console.log(power(3));        // 9  (exp = 2 по умолчанию)
console.log(power(3, 3));     // 27

// Rest параметры — собирают всё лишнее в массив
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10


// ────────────────────────────────────────────────────────────
// 3. ОБЛАСТЬ ВИДИМОСТИ (SCOPE)
// ────────────────────────────────────────────────────────────

let globalVar = "I am globalIT";

function testScope() {
    let localVar = "I am local";
    console.log(globalVar);   // I am global — доступна
    console.log(localVar);    // I am local  — доступна
}

testScope();
console.log(globalVar);       // I am global — доступна
// console.log(localVar);     // ошибка! — localVar не существует здесь

// Блочная область видимости (let/const)
{
    let blockVar = "only in this block";
    const blockConst = 42;
    console.log(blockVar);    // only in this block
}
// console.log(blockVar);     // ошибка! — не доступна снаружи


// ────────────────────────────────────────────────────────────
// 4. ЗАМЫКАНИЯ (CLOSURES)
//    Функция "запоминает" переменные из внешней области
// ────────────────────────────────────────────────────────────

function makeCounter() {
    let count = 0;              // эта переменная "запомнена"
    return function() {
        count++;
        return count;
    };
}

const counter1 = makeCounter();
const counter2 = makeCounter(); // независимый счётчик
console.log(counter1());        // 1
console.log(counter1());        // 2
console.log(counter2());        // 1 — свой отсчёт


// ────────────────────────────────────────────────────────────
// 5. ФУНКЦИИ ВЫСШЕГО ПОРЯДКА
//    Функции, которые принимают или возвращают другие функции
// ────────────────────────────────────────────────────────────

// Передаём функцию как аргумент (callback)
function applyTwice(fn, value) {
    return fn(fn(value));
}
console.log(applyTwice(double, 3)); // 12 (3 → 6 → 12)

// Встроенные методы массивов принимают callback
const numbers = [1, 2, 3, 4, 5];

const doubled  = numbers.map(n => n * 2);          // [2,4,6,8,10]
const evens    = numbers.filter(n => n % 2 === 0); // [2,4]
const total    = numbers.reduce((acc, n) => acc + n, 0); // 15

console.log(doubled, evens, total);


// ────────────────────────────────────────────────────────────
// 6. ЧИСТЫЕ ФУНКЦИИ
//    Одни и те же входные данные → всегда одинаковый результат
//    Не меняют ничего снаружи
// ────────────────────────────────────────────────────────────

// Чистая функция ✓
function add(a, b) {
    return a + b;
}

// Нечистая функция ✗ (зависит от внешней переменной)
let runningTotal = 0;
function addToTotal(n) {
    runningTotal += n; // побочный эффект!
    return runningTotal;
}


// ────────────────────────────────────────────────────────────
// 7. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────

//  Задание 1: Напиши функцию factorial(n) которая возвращает
//             факториал числа (5! = 5×4×3×2×1 = 120).
//             Реши двумя способами: циклом и рекурсией.

//  Задание 2: Напиши функцию makeMultiplier(factor) которая
//             возвращает новую функцию — умножатель.
//             Пример:  const triple = makeMultiplier(3);
//                      triple(5) → 15

//  Задание 3: Есть массив пользователей:
//             const users = [
//               { name: "Alice", age: 25, active: true  },
//               { name: "Bob",   age: 17, active: false },
//               { name: "Carol", age: 30, active: true  },
//               { name: "Dan",   age: 15, active: true  }
//             ];
//             Используя filter и map, получи массив имён
//             только активных совершеннолетних пользователей.
//
// ────────────────────────────────────────────────────────────

// ============================================================
//  LESSON 4 — ՏՆԱՅԻՆ ԱՇԽԱՏԱՆՔ
//  Функции, замыкания, функции высшего порядка
//  GlobalIT | 2026
// ============================================================
//
//  Запускай в терминале:  node homework4.js
// ============================================================


// ────────────────────────────────────────────────────────────
// ЗАДАНИЕ 1 — factorial(n)
//   Вернуть факториал числа n.
//   5! = 5 × 4 × 3 × 2 × 1 = 120
// ────────────────────────────────────────────────────────────

// Способ 1: с циклом
function factorialLoop(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Способ 2: рекурсия
function factorialRecursion(n) {
    if (n <= 1) return 1;
    return n * factorialRecursion(n - 1);
}

console.log("--- Задание 1 ---");
console.log(factorialLoop(5));       // 120
console.log(factorialRecursion(5));  // 120
console.log(factorialLoop(0));       // 1
console.log(factorialRecursion(6));  // 720


// ────────────────────────────────────────────────────────────
// ЗАДАНИЕ 2 — makeMultiplier(factor)
//   Вернуть функцию, которая умножает на factor.
// ────────────────────────────────────────────────────────────

function makeMultiplier(factor) {
    return function(n) {
        return n * factor;
    };
}

console.log("\n--- Задание 2 ---");
const triple = makeMultiplier(3);
const quadruple = makeMultiplier(4);

console.log(triple(5));      // 15
console.log(triple(10));     // 30
console.log(quadruple(5));   // 20


// ────────────────────────────────────────────────────────────
// ЗАДАНИЕ 3 — filter + map по массиву пользователей
//   Получить имена активных совершеннолетних (age >= 18)
// ────────────────────────────────────────────────────────────

const users = [
    { name: "Alice", age: 25, active: true  },
    { name: "Bob",   age: 17, active: false },
    { name: "Carol", age: 30, active: true  },
    { name: "Dan",   age: 15, active: true  },
];

const activeAdultNames = users
    .filter(user => user.active && user.age >= 18)
    .map(user => user.name);

console.log("\n--- Задание 3 ---");
console.log(activeAdultNames); // ["Alice", "Carol"]

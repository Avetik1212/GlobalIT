 // ============================================================
//  УРОК 1 — ОСНОВЫ JAVASCRIPT
//  GlobalIT | 2026
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. ПЕРЕМЕННЫЕ
//    var  — старый способ (избегайте)
//    let  — переменная, значение можно менять
//    const — константа, значение менять нельзя
// ────────────────────────────────────────────────────────────

let name = "Aлибек";       // строка (string)
const age = 20;            // число (number)
let isStudent = true;      // булево значение (boolean)

console.log(name);         // Алибек
console.log(age);          // 20
console.log(isStudent);    // true


// ────────────────────────────────────────────────────────────
// 2. ТИПЫ ДАННЫХ
// ────────────────────────────────────────────────────────────

let str    = "Привет";          // string
let num    = 42;                // number
let float  = 3.14;             // number (дробное)
let bool   = false;            // boolean
let empty  = null;             // null  — намеренно пусто
let undef;                     // undefined — не задано
let obj    = { city: "Алматы", burgen:  55 }; // object

console.log(typeof str);   // "string"
console.log(typeof num);   // "number"
console.log(typeof bool);  // "boolean"
console.log(typeof obj);   // "object"


// ────────────────────────────────────────────────────────────
// 3. ОПЕРАТОРЫ
// ────────────────────────────────────────────────────────────

// Арифметические
console.log(10 + 3);   // 13
console.log(10 - 3);   // 7
console.log(10 * 3);   // 30
console.log(10 / 3);   // 3.333...
console.log(15 % 3);   // 1  (остаток от деления)
console.log(2 ** 8);   // 256 (степень)

// Сравнения
console.log(5 == "5");   // true  — нестрогое (только значение)
console.log(5 === "5");  // false — строгое (значение + тип)
console.log(5 !== 3);    // true
console.log(10 > 3);     // true
console.log(10 <= 10);   // true

// Логические
console.log(true && false);  // false  (И)
console.log(true || false);  // true   (ИЛИ)
console.log(!true);          // false  (НЕ)


// ────────────────────────────────────────────────────────────
// 4. СТРОКИ — ПОЛЕЗНЫЕ МЕТОДЫ
// ────────────────────────────────────────────────────────────

let greeting = "  Привет, мир!  ";

console.log(greeting.length);          // длина строки
console.log(greeting.trim());          // убрать пробелы по краям
console.log(greeting.toUpperCase());   // ПРИВЕТ, МИР!
console.log(greeting.toLowerCase());   // привет, мир!
console.log(greeting.includes("мир")); // true
console.log(greeting.replace("мир", "JS")); // Привет, JS!

// Шаблонные строки (template literals)
let user = "Данияр";
let score = 95;
console.log(`Студент ${user} набрал ${score} баллов.`);


// ────────────────────────────────────────────────────────────
// 5. УСЛОВИЯ (if / else if / else)
// ────────────────────────────────────────────────────────────

let points = 75;

if (points >= 90) {
    console.log("Отлично!");
} else if (points >= 70) {
    console.log("Хорошо!");
} else if (points >= 50) {
    console.log("Удовлетворительно");
} else {
    console.log("Нужно больше стараться");
}
// → Хорошо!

// Тернарный оператор — короткий if/else в одну строку
let status = age >= 18 ? "совершеннолетний" : "несовершеннолетний";
console.log(status); // совершеннолетний

/////haselenq

// ────────────────────────────────────────────────────────────
// 6. ЦИКЛЫ
// ────────────────────────────────────────────────────────────

// for — когда знаем количество итераций
for (let i = 1; i <= 5; i++) {
    console.log(`Итерация ${i}`);
}

// while — пока условие истинно
let count = 0;
while (count < 3) {
    console.log("count =", count);
    count++;
}

// for...of — перебор массива
let fruits = ["яблоко", "банан", "вишня"];
for (let fruit of fruits) {
    console.log(fruit);
}


// ────────────────────────────────────────────────────────────
// 7. ФУНКЦИИ
// ────────────────────────────────────────────────────────────

// Обычная функция
function greet(userName ) {
    return `Привет, ${userName}!`;
}
console.log(greet("Камила")); // Привет, Камила!

// Функция с несколькими параметрами
function gumarum(a = 7, b) {
    return a + b;
}
console.log(gumarum(3)); // 10

// Стрелочная функция (arrow function) — современный короткий синтаксис
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // 20

// Функция с дефолтным параметром
function welcome(person = "Гость") {
    return `Добро пожаловать, ${person}!`;
}
console.log(welcome());          // Добро пожаловать, Гость!
console.log(welcome("Арман"));   // Добро пожаловать, Арман!


// ────────────────────────────────────────────────────────────
// 8. МАССИВЫ
// ────────────────────────────────────────────────────────────

let numbers = [10, 20, 30, 40, 50];

console.log(numbers[0]);          // 10  (индексация с 0)
console.log(numbers.length);      // 5

numbers.push(60);                 // добавить в конец
numbers.pop();                    // удалить с конца
numbers.unshift(0);               // добавить в начало
numbers.shift();                  // удалить из начала

// Перебор с индексом
numbers.forEach((num, index) => {
    console.log(`[${index}] = ${num}`);
});

// map — создаёт новый массив
let doubled = numbers.map(n => n * 2);
console.log(doubled); // [20, 40, 60, 80, 100]

// filter — только те элементы, которые прошли проверку
let big = numbers.filter(n => n > 25);
console.log(big); // [30, 40, 50]

// find — первый подходящий элемент
let found = numbers.find(n => n > 15);
console.log(found); // 20


// ────────────────────────────────────────────────────────────
// 9. ОБЪЕКТЫ
// ────────────────────────────────────────────────────────────

let student = {
    name: "Жансая",
    age: 19,
    city: "Астана",
    isActive: true,
    greet() {
        return `Меня зовут ${this.name}, мне ${this.age} лет.`;
    }
};

// Доступ к свойствам
console.log(student.name);         // Жансая
console.log(student["city"]);      // Астана
console.log(student.greet());      // Меня зовут Жансая, мне 19 лет.

// Добавить / изменить свойство
student.grade = "A";
student.age = 20;

// Перебор ключей объекта
for (let key in student) {
    if (typeof student[key] !== "function") {
        console.log(`${key}: ${student[key]}`);
    }
}


// ────────────────────────────────────────────────────────────
// 10. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Напишите функцию isEven(n), которая возвращает
//             true если n чётное, и false если нечётное.
//
//  Задание 2: Напишите функцию sumArray(arr), которая принимает
//             массив чисел и возвращает их сумму.
//
//  Задание 3: Создайте объект "book" со свойствами: title,
//             author, year. Добавьте метод info(), который
//             выводит строку с описанием книги.
//
// ────────────────────────────────────────────────────────────

// Решения — раскомментируйте и проверьте:

// function isEven(n) {
//     return n % 2 === 0;
// }
// console.log(isEven(4));  // true
// console.log(isEven(7));  // false

// function sumArray(arr) {
//     return arr.reduce((total, n) => total + n, 0);
// }
// console.log(sumArray([1, 2, 3, 4, 5])); // 15

// let book = {
//     title: "Мастер и Маргарита",
//     author: "Булгаков",
//     year: 1967,
//     info() {
//         return `"${this.title}" — ${this.author}, ${this.year}`;
//     }
// };
// console.log(book.info());

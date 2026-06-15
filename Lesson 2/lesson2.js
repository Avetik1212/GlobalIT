// ============================================================
//  УРОК 2 — ПРОДВИНУТЫЙ JAVASCRIPT
//  GlobalIT | 2026
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. ДЕСТРУКТУРИЗАЦИЯ ОБЪЕКТОВ
//    Быстро извлекаем нужные свойства из объекта в переменные
// ────────────────────────────────────────────────────────────

let user = { name: "Alex", age: 25, city: "London", role: "admin" };

// Старый способ
let name1 = user.name;
let age1  = user.age;

let { name, age, city } = user;
console.log(name); // Alex
console.log(age);  // 25
console.log(city); // London

// Переименование при деструктуризации
let { name: userName, role: userRole } = user;
console.log(userName); // Alex
console.log(userRole); // admin

// Значения по умолчанию (если свойства нет — берёт дефолт)
let { country = "UK", lang = "en" } = user;
console.log(countryI); // UK   (нет в объекте — дефолт)
console.log(lang);    // en   (нет в объекте — дефолт)


// ────────────────────────────────────────────────────────────
// 2. ДЕСТРУКТУРИЗАЦИЯ МАССИВОВ
// ────────────────────────────────────────────────────────────

let colors = ["red", "green", "blue"];

// Деструктуризация
let [first, second, third] = colors;
console.log(first);  // red
console.log(second); // green
console.log(third);  // blue

// Пропуск элементов через запятую
let [, , last] = colors;
console.log(last); // blue

// Своп двух переменных
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1


// ────────────────────────────────────────────────────────────
// 3. SPREAD ОПЕРАТОР (...)
//    Разворачивает массив или объект
// ────────────────────────────────────────────────────────────

// Объединение массивов
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Копирование массива (новый массив, не ссылка)
let original = [1, 2, 3];
let copy = [...original];
copy.push(4);
console.log(original); // [1, 2, 3] — оригинал не изменился!
console.log(copy);     // [1, 2, 3, 4]

// Объединение объектов (правый перезаписывает левый)
let defaults  = { theme: "light", lang: "en", fontSize: 14 };
let userPrefs = { theme: "dark", fontSize: 16 };
let settings  = { ...defaults, ...userPrefs };
console.log(settings); // { theme: "dark", lang: "en", fontSize: 16 }


// ────────────────────────────────────────────────────────────
// 4. REST ПАРАМЕТРЫ (...)
//    Собирает оставшиеся аргументы в массив
// ────────────────────────────────────────────────────────────

function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));        // 6
console.log(sum(10, 20, 30, 40)); // 100
console.log(sum(5));              // 5

function logUser(name, age, ...hobbies) {
    console.log(`${name}, ${age} years old`);
    console.log("Hobbies:", hobbies);
}
logUser("Kate", 22, "drawing", "music", "coding");
// Kate, 22 years old
// Hobbies: ["drawing", "music", "coding"]


// ────────────────────────────────────────────────────────────
// 5. ЗАМЫКАНИЯ (CLOSURES)
//    Функция "запоминает" переменные из родительской области
// ────────────────────────────────────────────────────────────

function createCounter() {
    let count = 0; // переменная живёт внутри, снаружи не видна

    return {
        increment() { count++; },
        decrement() { count--; },
        getCount()  { return count; }
    };
}
     
let counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(counter.getCount()); // 2

// Пример — генератор уникальных ID
function createIdGenerator(prefix = "id") {
    let lastId = 0;
    return () => `${prefix}_${++lastId}`;
}

let generateUserId  = createIdGenerator("user");
let generateOrderId = createIdGenerator("order");

console.log(generateUserId());  // user_1
console.log(generateUserId());  // user_2
console.log(generateOrderId()); // order_1
console.log(generateUserId());  // user_3


// ────────────────────────────────────────────────────────────
// 6. ФУНКЦИИ ВЫСШЕГО ПОРЯДКА (HIGHER-ORDER FUNCTIONS)
//    Функции, которые принимают или возвращают другие функции
// ────────────────────────────────────────────────────────────

let students = [
    { name: "Alex",  grade: 85, city: "London" },
    { name: "Sarah", grade: 92, city: "Berlin" },
    { name: "Tom",   grade: 67, city: "London" },
    { name: "Kate",  grade: 78, city: "Paris" },
    { name: "Dan",   grade: 95, city: "Berlin" },
];

// filter — только отличники (90+)
let excellent = students.filter(s => s.grade >= 90);
console.log(excellent.map(s => s.name)); // ["Sarah", "Dan"]

// map — массив имён
let names = students.map(s => s.name);
console.log(names); // ["Alex", "Sarah", "Tom", "Kate", "Dan"]

// reduce — средний балл
let average = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
console.log(`Average grade: ${average}`); // Average grade: 83.4

// sort — по баллу (по убыванию)
let sorted = [...students].sort((a, b) => b.grade - a.grade);
console.log(sorted.map(s => `${s.name}: ${s.grade}`));
// ["Dan: 95", "Sarah: 92", "Alex: 85", ...]

// Цепочка методов
let topFromLondon = students
    .filter(s => s.city === "London")
    .sort((a, b) => b.grade - a.grade)
    .map(s => s.name);
console.log(topFromLondon); // ["Alex", "Tom"]


// ────────────────────────────────────────────────────────────
// 7. ОБРАБОТКА ОШИБОК (try / catch / finally)
// ────────────────────────────────────────────────────────────

function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed!");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));  // 5
    console.log(divide(10, 0)); // бросает ошибку
} catch (error) {
    console.log("Error caught:", error.message); // Division by zero is not allowed!
} finally {
    console.log("This block always runs"); // выполняется всегда
}

// Безопасный JSON.parse
function safeParseJSON(str) {
    try {
        return JSON.parse(str);
    } catch {
        return null;
    }
}

console.log(safeParseJSON('{"name":"Alex"}')); // { name: "Alex" }
console.log(safeParseJSON("not_valid_json"));  // null


// ────────────────────────────────────────────────────────────
// 8. ОПЦИОНАЛЬНАЯ ЦЕПОЧКА ?. И ОПЕРАТОР ??
// ────────────────────────────────────────────────────────────

let userProfile = {
    name: "Alex",
    address: {
        city: "London",
        street: "Baker St"
    }
};

// ?. — безопасный доступ (не бросает ошибку если нет свойства)
console.log(userProfile.address?.city);    // London
console.log(userProfile.phone?.number);    // undefined (без ошибки!)
console.log(userProfile.hobbies?.[0]);     // undefined

// ?? — значение по умолчанию только для null / undefined
let username = null;
console.log(username ?? "Guest"); // Guest

let score = 0;
console.log(score ?? 100); // 0  ← правильно (0 — не null/undefined)
console.log(score || 100); // 100 ← неправильно (|| считает 0 за false)


// ────────────────────────────────────────────────────────────
// 9. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Деструктурируй объект продукта и выведи красивую строку.
//             let product = { title: "Laptop", price: 1500, inStock: true };
//             Результат: "Laptop — $1500 | In stock: yes"
//
//  Задание 2: Напиши функцию mergeSettings(defaults, overrides),
//             которая объединяет два объекта через spread.
//             Настройки из overrides должны перезаписывать defaults.
//
//  Задание 3: Есть массив заказов. Найди все заказы дороже $100,
//             отсортируй по цене (дороже вверху), верни только названия.
//             let orders = [
//                 { item: "Phone",  total: 850 },
//                 { item: "Book",   total: 30  },
//                 { item: "Tablet", total: 450 },
//                 { item: "Pen",    total: 5   },
//             ];
//
// ────────────────────────────────────────────────────────────

// Решения — раскомментируйте и проверьте:

// // Задание 1
// let product = { title: "Laptop", price: 1500, inStock: true };
// let { title, price, inStock } = product;
// let stockText = inStock ? "yes" : "no";
// console.log(`${title} — $${price} | In stock: ${stockText}`);

// // Задание 2
// function mergeSettings(defaults, overrides) {
//     return { ...defaults, ...overrides };
// }
// let result = mergeSettings(
//     { theme: "light", lang: "en", fontSize: 14 },
//     { theme: "dark" }
// );
// console.log(result); // { theme: "dark", lang: "en", fontSize: 14 }

// // Задание 3
// let orders = [
//     { item: "Phone",  total: 850 },
//     { item: "Book",   total: 30  },
//     { item: "Tablet", total: 450 },
//     { item: "Pen",    total: 5   },
// ];
// let result2 = orders
//     .filter(o => o.total > 100)
//     .sort((a, b) => b.total - a.total)
//     .map(o => o.item);
// console.log(result2); // ["Phone", "Tablet"]

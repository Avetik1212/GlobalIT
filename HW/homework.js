"use strict";

// =============================================================
// Homework solutions - JavaScript
// Topics: destructuring, spread/rest, closures, HOF, try/catch,
// optional chaining, and basic algorithms.
// =============================================================


// =============================================================
// Section 1. Object destructuring
// =============================================================

// Task 1.1
{
    const book = { title: "1984", author: "Orwell", year: 1949, pages: 328 };
    const { title, author } = book;

    console.log(`${title} - ${author}`);
}

// Task 1.2
{
    const book = { title: "1984", author: "Orwell", year: 1949, pages: 328 };
    const { year: publishedYear, pages = 100 } = book;

    console.log("Published year:", publishedYear);
    console.log("Pages:", pages);
}

// Task 1.3
function printUser({ name, age, city = "Unknown" }) {
    console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
}

printUser({ name: "Anna", age: 20, city: "Yerevan" });
printUser({ name: "Bob", age: 25 });


// =============================================================
// Section 2. Array destructuring
// =============================================================

// Task 2.1
{
    const nums = [10, 20, 30, 40, 50];
    const [first, ...rest] = nums;
    const last = rest[rest.length - 1];

    console.log("First:", first);
    console.log("Last:", last);
}

// Task 2.2
{
    let x = 5;
    let y = 10;

    [x, y] = [y, x];

    console.log("x:", x);
    console.log("y:", y);
}


// =============================================================
// Sections 3-4. Spread and rest operators
// =============================================================

// Task 3.1
{
    const a = [1, 2, 3];
    const b = [4, 5, 6];
    const combined = [0, ...a, ...b, 7];

    console.log("Combined:", combined);
}

// Task 3.2
{
    const user = { name: "Alex", age: 25 };
    const extra = { age: 30, city: "Yerevan" };
    const mergedUser = { ...user, ...extra };

    console.log("Merged user:", mergedUser);
    // age becomes 30, because extra is spread after user and overwrites age.
}

// Task 3.3
function max(...nums) {
    if (nums.length === 0) {
        return undefined;
    }

    return nums.reduce((largest, current) => {
        return current > largest ? current : largest;
    }, nums[0]);
}

console.log("Max:", max(10, 4, 25, 7));

// Task 3.4
function multiply(multiplier, ...numbers) {
    return numbers.map(number => number * multiplier);
}

console.log("Multiply:", multiply(2, 1, 2, 3));


// =============================================================
// Section 5. Closures
// =============================================================

// Task 5.1
function createMultiplier(n) {
    return function (number) {
        return number * n;
    };
}

const double = createMultiplier(2);
console.log("Double:", double(5));

// Task 5.2
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (amount <= 0) {
                console.log("Deposit amount must be positive");
                return balance;
            }

            balance += amount;
            return balance;
        },

        withdraw(amount) {
            if (amount <= 0) {
                console.log("Withdraw amount must be positive");
                return balance;
            }

            if (amount > balance) {
                console.log("Not enough money");
                return balance;
            }

            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(100);
account.deposit(50);
account.withdraw(30);
console.log("Balance:", account.getBalance());


// =============================================================
// Section 6. Higher-order functions: filter / map / reduce / sort
// =============================================================

const products = [
    { name: "Laptop", price: 1500, category: "tech" },
    { name: "Phone", price: 800, category: "tech" },
    { name: "Book", price: 20, category: "edu" },
    { name: "Pen", price: 5, category: "edu" },
    { name: "Tablet", price: 600, category: "tech" }
];

// Task 6.1
const expensiveProducts = products.filter(product => product.price > 100);
console.log("Expensive products:", expensiveProducts);

// Task 6.2
const productNames = products.map(product => product.name);
console.log("Product names:", productNames);

// Task 6.3
const totalProductPrice = products.reduce((sum, product) => {
    return sum + product.price;
}, 0);
console.log("Total price:", totalProductPrice);

// Task 6.4
const productsSortedByPriceAsc = [...products].sort((a, b) => a.price - b.price);
console.log("Sorted by price asc:", productsSortedByPriceAsc);

// Task 6.5
const techProductNamesByPriceDesc = products
    .filter(product => product.category === "tech")
    .sort((a, b) => b.price - a.price)
    .map(product => product.name);

console.log("Tech names by price desc:", techProductNamesByPriceDesc);


// =============================================================
// Section 7. try / catch / finally
// =============================================================

// Task 7.1
function parseAge(str) {
    try {
        const age = Number(str);

        if (Number.isNaN(age) || age < 0) {
            throw new Error("Invalid age");
        }

        return age;
    } catch (error) {
        console.log(error.message);
        return null;
    }
}

console.log("Age:", parseAge("25"));
console.log("Age:", parseAge("abc"));

// Task 7.2
function safeDivide(a, b) {
    try {
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }

        return a / b;
    } catch (error) {
        console.log(error.message);
        return null;
    } finally {
        console.log("Division attempted");
    }
}

console.log("Divide:", safeDivide(10, 2));
console.log("Divide:", safeDivide(10, 0));


// =============================================================
// Section 8. Optional chaining and nullish coalescing
// =============================================================

const user = {
    name: "Alex",
    settings: { theme: "dark" }
};

// Task 8.1
const emailNotifications = user.settings?.notifications?.email;
console.log("Email notifications:", emailNotifications);

// Task 8.2
{
    const count = 0;

    console.log("count ?? 10:", count ?? 10);
    console.log("count || 10:", count || 10);
    // ?? uses the default only for null or undefined.
    // || uses the default for all falsy values, including 0.
}

// Task 8.3
function getUserCity(userData) {
    return userData.address?.city ?? "Unknown";
}

console.log("City:", getUserCity({ address: { city: "Yerevan" } }));
console.log("City:", getUserCity({ name: "Alex" }));


// =============================================================
// Section 9. Practical task
// =============================================================

const employees = [
    { name: "Anna", salary: 1200, department: "IT", skills: ["JS", "React"] },
    { name: "Bob", salary: 900, department: "Sales", skills: ["Excel"] },
    { name: "Carol", salary: 1500, department: "IT", skills: ["Python", "SQL"] },
    { name: "David", salary: 800, department: "Sales" },
    { name: "Eva", salary: 2000, department: "IT", skills: ["JS", "Node"] }
];

// Task 9
function analyzeEmployees(employeeList) {
    const topPaidEmployee = employeeList.reduce((top, employee) => {
        return employee.salary > top.salary ? employee : top;
    }, employeeList[0]);

    const itEmployees = employeeList.filter(employee => employee.department === "IT");

    const itTotalSalary = itEmployees.reduce((sum, employee) => {
        return sum + employee.salary;
    }, 0);

    const itAverage = itEmployees.length === 0 ? 0 : itTotalSalary / itEmployees.length;

    const withSkills = employeeList
        .filter(employee => (employee.skills?.length ?? 0) > 0)
        .map(employee => employee.name);

    const total = employeeList.reduce((sum, employee) => {
        return sum + employee.salary;
    }, 0);

    const topPaid = topPaidEmployee?.name ?? "Unknown";

    return {
        topPaid,
        itAverage,
        withSkills,
        total,
        summary: `Top paid: ${topPaid}. IT average: ${itAverage}. Total salary: ${total}. With skills: ${withSkills.join(", ")}.`
    };
}

console.log("Employees analysis:", analyzeEmployees(employees));


// =============================================================
// Section 10. Basic algorithms
// =============================================================

// -------------------------------------------------------------
// 10.1. Factorial
// -------------------------------------------------------------

// Task 10.1.1
function factorial(n) {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log("factorial(5):", factorial(5));
console.log("factorial(0):", factorial(0));

// Task 10.1.2
function factorialIterative(n) {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }

    let result = 1;

    for (let i = 2; i <= n; i += 1) {
        result *= i;
    }

    return result;
}

console.log("factorialIterative(5):", factorialIterative(5));

// Task 10.1.3
function factorialsForArray(numbers) {
    return numbers.map(number => factorial(number));
}

console.log("Factorials:", factorialsForArray([1, 2, 3, 4, 5]));


// -------------------------------------------------------------
// 10.2. Bubble sort
// -------------------------------------------------------------

// Task 10.2.1
function bubbleSort(arr) {
    const result = [...arr];

    for (let i = 0; i < result.length - 1; i += 1) {
        for (let j = 0; j < result.length - 1 - i; j += 1) {
            if (result[j] > result[j + 1]) {
                [result[j], result[j + 1]] = [result[j + 1], result[j]];
            }
        }
    }

    return result;
}

console.log("Bubble sort:", bubbleSort([5, 3, 8, 1, 2]));

// Task 10.2.2
function bubbleSortDesc(arr) {
    const result = [...arr];

    for (let i = 0; i < result.length - 1; i += 1) {
        for (let j = 0; j < result.length - 1 - i; j += 1) {
            if (result[j] < result[j + 1]) {
                [result[j], result[j + 1]] = [result[j + 1], result[j]];
            }
        }
    }

    return result;
}

console.log("Bubble sort desc:", bubbleSortDesc([5, 3, 8, 1, 2]));

// Task 10.2.3
function bubbleSortOptimized(arr) {
    const result = [...arr];

    for (let i = 0; i < result.length - 1; i += 1) {
        let swapped = false;

        for (let j = 0; j < result.length - 1 - i; j += 1) {
            if (result[j] > result[j + 1]) {
                [result[j], result[j + 1]] = [result[j + 1], result[j]];
                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return result;
}

console.log("Bubble sort optimized:", bubbleSortOptimized([1, 2, 3, 4, 5]));


// -------------------------------------------------------------
// 10.3. Binary search
// -------------------------------------------------------------

// Task 10.3.1
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const middle = Math.floor((left + right) / 2);

        if (arr[middle] === target) {
            return middle;
        }

        if (arr[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return -1;
}

console.log("Binary search 7:", binarySearch([1, 3, 5, 7, 9, 11], 7));
console.log("Binary search 4:", binarySearch([1, 3, 5, 7, 9, 11], 4));

// Task 10.3.2
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) {
        return -1;
    }

    const middle = Math.floor((left + right) / 2);

    if (arr[middle] === target) {
        return middle;
    }

    if (arr[middle] < target) {
        return binarySearchRecursive(arr, target, middle + 1, right);
    }

    return binarySearchRecursive(arr, target, left, middle - 1);
}

console.log("Binary search recursive:", binarySearchRecursive([1, 3, 5, 7, 9, 11], 7));

// Task 10.3.3
function compareSearches(arr, target) {
    let linearSteps = 0;
    let linearIndex = -1;

    for (let i = 0; i < arr.length; i += 1) {
        linearSteps += 1;

        if (arr[i] === target) {
            linearIndex = i;
            break;
        }
    }

    let left = 0;
    let right = arr.length - 1;
    let binarySteps = 0;
    let binaryIndex = -1;

    while (left <= right) {
        binarySteps += 1;
        const middle = Math.floor((left + right) / 2);

        if (arr[middle] === target) {
            binaryIndex = middle;
            break;
        }

        if (arr[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return {
        linear: { index: linearIndex, steps: linearSteps },
        binary: { index: binaryIndex, steps: binarySteps }
    };
}

const bigSortedArray = Array.from({ length: 1000 }, (_, index) => index + 1);
console.log("Search comparison:", compareSearches(bigSortedArray, 777));


// -------------------------------------------------------------
// 10.4. Quick sort
// -------------------------------------------------------------

// Task 10.4.1
function quickSort(arr) {
    if (arr.length <= 1) {
        return [...arr];
    }

    const [pivot, ...rest] = arr;
    const smaller = rest.filter(number => number <= pivot);
    const bigger = rest.filter(number => number > pivot);

    return [...quickSort(smaller), pivot, ...quickSort(bigger)];
}

console.log("Quick sort:", quickSort([3, 6, 1, 8, 2, 9, 4]));

// Task 10.4.2
function quickSortBy(arr, key) {
    if (arr.length <= 1) {
        return [...arr];
    }

    const [pivot, ...rest] = arr;
    const smaller = rest.filter(item => item[key] <= pivot[key]);
    const bigger = rest.filter(item => item[key] > pivot[key]);

    return [...quickSortBy(smaller, key), pivot, ...quickSortBy(bigger, key)];
}

const usersForSort = [
    { name: "B", age: 30 },
    { name: "A", age: 25 }
];

console.log("Quick sort by age:", quickSortBy(usersForSort, "age"));


// -------------------------------------------------------------
// 10.5. Practical algorithms
// -------------------------------------------------------------

// Task 10.5.1
{
    const data = [42, 7, 19, 3, 88, 15, 56, 1];
    const sortedData = bubbleSort(data);
    const indexOf56 = binarySearch(sortedData, 56);

    console.log("Sorted data:", sortedData);
    console.log("Index of 56:", indexOf56);
}

// Task 10.5.2
function analyzeArray(arr) {
    const sortedAsc = quickSort(arr);
    const sortedDesc = bubbleSortDesc(arr);

    const factorials = arr.map(number => {
        if (number >= 0 && number <= 10) {
            return factorial(number);
        }

        return null;
    });

    return {
        sortedAsc,
        sortedDesc,
        factorials,
        hasNumber(number) {
            return binarySearch(sortedAsc, number) !== -1;
        }
    };
}

const arrayAnalysis = analyzeArray([42, 7, 19, 3, 88, 15, 56, 1]);
console.log("Array analysis:", arrayAnalysis);
console.log("Has 56:", arrayAnalysis.hasNumber(56));


// =============================================================
// Done
// =============================================================

// ============================================================
//  УРОК 5 — СОЗДАЕМ REACT ПРОЕКТ С НУЛЯ
//  GlobalIT | 2026
// ============================================================
//
//  Цель урока:
//  - создать первый React-проект;
//  - понять, где находится главный компонент;
//  - собрать первую страницу из отдельных компонентов.
//
//  Команды для старта:
//  1. npx create-react-app my-app
//  2. cd my-app
//  3. npm start
//  Браузер откроется на http://localhost:3000
//
//  Что объясняем по папкам:
//  my-app/
//    src/
//      App.js       — главный компонент страницы
//      index.js     — точка входа в приложение
//    public/
//      index.html   — один HTML-файл для всего React-приложения
// ============================================================


// ────────────────────────────────────────────────────────────
// 1. СОЗДАЕМ ПЕРВЫЙ REACT-ПРОЕКТ
//
//    Сначала показываем ученикам, что React-проект — это папка
//    с готовой структурой. Потом объясняем, что работать будем
//    в основном в src/App.js.
// ────────────────────────────────────────────────────────────

function App() {
    return (
        <>
            <h1>My First React App</h1>
            <p>We created the project and started the server.</p>
        </>
    );
}

export default App;


// ────────────────────────────────────────────────────────────
// 2. ЧТО ТАКОЕ КОМПОНЕНТ
//
//    Компонент — это функция, которая возвращает JSX.
//    JSX похож на HTML, но пишется внутри JavaScript.
// ────────────────────────────────────────────────────────────

function HelloCard() {
    return <h2>Hello from component</h2>;
}

function LessonPreview() {
    return (
        <div>
            <HelloCard />
            <p>One component = one small part of the page.</p>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 3. ПРАВИЛА JSX
//
//    Здесь важно показать только базу:
//    - JavaScript внутри {}
//    - className вместо class
//    - все теги закрываются
// ────────────────────────────────────────────────────────────

function JSXRules() {
    const title = "React Course";
    const isAdmin = true;

    return (
        <div>
            <h1>{title}</h1>
            <p>{2 + 2}</p>

            <div className="container">
                <p className="text">JSX uses className instead of class</p>
            </div>

            <img src="photo.jpg" alt="photo" />
            <input type="text" />

            {isAdmin ? <p>Welcome, admin!</p> : <p>Welcome, user!</p>}
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 4. PROPS — ПЕРЕДАЧА ДАННЫХ В КОМПОНЕНТ
//
//    Props передаем сверху вниз. Компонент их не меняет,
//    а только показывает на странице.
// ────────────────────────────────────────────────────────────

function UserCard({ name, age, city, isOnline = false }) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>Age: {age}</p>
            <p>City: {city}</p>
            <span style={{ color: isOnline ? "green" : "gray" }}>
                {isOnline ? "● Online" : "○ Offline"}
            </span>
        </div>
    );
}

function UserList() {
    return (
        <div>
            <UserCard name="Alex" age={25} city="London" isOnline={true} />
            <UserCard name="Sarah" age={22} city="Berlin" isOnline={false} />
            <UserCard name="Tom" age={30} city="Paris" isOnline={true} />
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 5. СПИСКИ ЧЕРЕЗ .map()
//
//    Когда элементов много, не пишем их руками.
//    Берем массив и рисуем каждый элемент через map.
// ────────────────────────────────────────────────────────────

function ProductList() {
    const products = [
        { id: 1, name: "Laptop", price: 999 },
        { id: 2, name: "Headphones", price: 149 },
        { id: 3, name: "Desk", price: 299 },
    ];

    return (
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name} - ${product.price}
                </li>
            ))}
        </ul>
    );
}


// ────────────────────────────────────────────────────────────
// 6. УСЛОВНЫЙ РЕНДЕРИНГ
//
//    Показываем блок только если условие true.
// ────────────────────────────────────────────────────────────

function StatusBadge({ isOnline }) {
    return <span style={{ color: isOnline ? "green" : "red" }}>{isOnline ? "Online" : "Offline"}</span>;
}

function Dashboard({ user }) {
    return (
        <div>
            <h1>Dashboard</h1>
            <StatusBadge isOnline={user.isOnline} />

            {user.isAdmin && (
                <div className="admin-panel">
                    <h2>Admin Controls</h2>
                    <button>Manage Users</button>
                </div>
            )}
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 7. CHILDREN — ВЛОЖЕННЫЙ КОНТЕНТ
//
//    children — это то, что ученик пишет между открывающим
//    и закрывающим тегом компонента.
// ────────────────────────────────────────────────────────────

function Card({ title, children }) {
    return (
        <div className="card" style={{ border: "1px solid #ddd", padding: "16px", margin: "8px" }}>
            <h3>{title}</h3>
            <div>{children}</div>
        </div>
    );
}

function Page() {
    return (
        <div>
            <Card title="User Info">
                <p>Name: Alex</p>
                <p>Email: alex@mail.com</p>
            </Card>
            <Card children={'This is the children content'} />

            <Card title="Settings">
                <input type="text" placeholder="Change name..." />
                <button>Save</button>
            </Card>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 8. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
//
//    Главное задание урока: дети создают свой React-проект
//    и собирают страницу из отдельных компонентов.
// ────────────────────────────────────────────────────────────
//
//  Шаг 1: Создай проект командой npx create-react-app my-app.
//  Шаг 2: Открой src/App.js и замени содержимое на свой первый компонент.
//  Шаг 3: Создай компонент ProductCard с props:
//          name, price, category, inStock (boolean).
//          Если inStock = true — покажи кнопку Buy Now.
//          Если inStock = false — покажи текст Out of Stock.
//  Шаг 4: Создай массив из 5 продуктов и отрисуй их через map.
//  Шаг 5: Используй id как key.
//
//  Дополнительное задание:
//  - создай ProfileCard с props name, avatar, bio, followers;
//  - если followers > 1000, показывай значок Popular.

// Решение можно показывать после самостоятельной попытки.
// Ниже оставлен пример для преподавателя:
//
// function ProductCard({ name, price, category, inStock }) {
//     return (
//         <div style={{ border: "1px solid #ddd", padding: "16px", margin: "8px", borderRadius: "8px" }}>
//             <span style={{ background: "#eee", padding: "2px 8px", borderRadius: "12px", fontSize: "12px" }}>
//                 {category}
//             </span>
//             <h3>{name}</h3>
//             <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>${price}</p>
//             {inStock
//                 ? <button style={{ background: "green", color: "white", padding: "8px 16px" }}>Buy Now</button>
//                 : <p style={{ color: "gray" }}>Out of Stock</p>
//             }
//         </div>
//     );
// }

// ============================================================
//  УРОК 6 — REACT STATE: useState
//  GlobalIT | 2026
// ============================================================
//
//  State (состояние) — это данные внутри компонента,
//  которые могут меняться. При изменении state компонент
//  автоматически ПЕРЕРИСОВЫВАЕТСЯ.
//
//  Props  — приходят снаружи → нельзя менять
//  State  — живёт внутри   → можно менять
// ============================================================

import { useState } from "react";


// ────────────────────────────────────────────────────────────
// 1. ХУК useState — СОЗДАНИЕ СОСТОЯНИЯ
//
//    const [value, setValue] = useState(initialValue);
//    value    — текущее значение
//    setValue — функция для изменения значения
//    При вызове setValue(newValue) — компонент перерисовывается
// ────────────────────────────────────────────────────────────

// Самый простой пример — счётчик
function Counter() {
    const [count, setCount] = useState(0); // начальное значение = 0

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 2. STATE С РАЗНЫМИ ТИПАМИ ДАННЫХ
// ────────────────────────────────────────────────────────────

function StateExamples() {
    const [name,    setName]    = useState("");        // строка
    const [age,     setAge]     = useState(18);        // число
    const [agreed,  setAgreed]  = useState(false);     // булево
    const [color,   setColor]   = useState("blue");    // строка из select

    return (
        <div>
            {/* Текстовое поле — value + onChange */}
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
            />
            <p>Hello, {name || "stranger"}!</p>

            {/* Число */}
            <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
            />
            <p>Age: {age}</p>

            {/* Чекбокс */}
            <label>
                <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                />
                I agree to terms
            </label>
            <p>Agreed: {agreed ? "Yes" : "No"}</p>

            {/* Select */}
            <select value={color} onChange={(e) => setColor(e.target.value)}>
                <option value="blue">Blue</option>
                <option value="red">Red</option>
                <option value="green">Green</option>
            </select>
            <div style={{ width: 50, height: 50, background: color }}></div>
        </div>
    );
}
////haselenq stex

// ────────────────────────────────────────────────────────────
// 3. STATE С ОБЪЕКТОМ
//    ВАЖНО: никогда не изменяй объект напрямую!
//    Всегда создавай новый объект через spread { ...obj }
// ────────────────────────────────────────────────────────────

function ProfileForm() {
    const [profile, setProfile] = useState({
        firstName: "",
        lastName: "",
        email: "",
        city: ""
    });

    // Обновляем одно поле, остальные сохраняем через spread
    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    return (
        <form>
            <input name="firstName" value={profile.firstName} onChange={handleChange} placeholder="First name" />
            <input name="lastName"  value={profile.lastName}  onChange={handleChange} placeholder="Last name" />
            <input name="email"     value={profile.email}     onChange={handleChange} placeholder="Email" />
            <input name="city"      value={profile.city}      onChange={handleChange} placeholder="City" />

            <div>
                <h3>Preview:</h3>
                <p>{profile.firstName} {profile.lastName}</p>
                <p>{profile.email}</p>
                <p>{profile.city}</p>
            </div>
        </form>
    );
}


// ────────────────────────────────────────────────────────────
// 4. STATE С МАССИВОМ
//    ВАЖНО: никогда не мутируй массив (push, pop и т.д.)!
//    Всегда создавай новый массив через spread [...arr] или методы
// ────────────────────────────────────────────────────────────

function TodoList() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Learn JavaScript", done: false },
        { id: 2, text: "Learn React",      done: false },
    ]);
    const [newTask, setNewTask] = useState("");

    // Добавить задачу
    const addTask = () => {
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]); // новый массив!
        setNewTask("");
    };

    // Переключить выполнение
    const toggleTask = (id) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
        ));
    };

    // Удалить задачу
    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const doneTasks = tasks.filter(t => t.done).length;

    return (
        <div>
            <h2>To-Do List ({doneTasks}/{tasks.length} done)</h2>

            <div>
                <input/>
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                    placeholder="New task..."
                
                <button onClick={addTask}>Add</button>
            </div>
        
            <ul>
                {tasks.map(task => (
                    <li key={task.id} style={{ display: "flex", gap: "8px", margin: "4px 0" }}>
                        <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => toggleTask(task.id)}
                        />
                        <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
                            {task.text}
                        </span>
                        <button onClick={() => deleteTask(task.id)}>✕</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 5. ПОДЪЁМ СОСТОЯНИЯ (LIFTING STATE UP)
//    Когда два компонента должны работать с одним state —
//    переносим state в их общего родителя
// ────────────────────────────────────────────────────────────

// Дочерний компонент — получает value и onChange как props
function TemperatureInput({ label, celsius, onCelsiusChange }) {
    const fahrenheit = Math.round(celsius * 9 / 5 + 32);

    return (
        <div>
            <label>{label}</label>
            <input
                type="number"
                value={celsius}
                onChange={(e) => onCelsiusChange(Number(e.target.value))}
            />
            <span>= {fahrenheit}°F</span>
        </div>
    );
}

// Родительский компонент — владеет state
function TemperatureConverter() {
    const [celsius, setCelsius] = useState(0);

    return (
        <div>
            <h2>Temperature Converter</h2>
            <TemperatureInput
                label="Celsius: "
                celsius={celsius}
                onCelsiusChange={setCelsius}
            />
            <p>
                {celsius}°C = {Math.round(celsius * 9 / 5 + 32)}°F = {Math.round(celsius + 273.15)}K
            </p>
        </div>
    );
}


// ────────────────────────────────────────────────────────────
// 6. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Задание 1: Создай компонент "Светофор" (TrafficLight).
//             Три кнопки: Red, Yellow, Green.
//             При нажатии — соответствующий круг "загорается"
//             (большой и яркий), остальные — тёмные.
//
//  Задание 2: Создай форму регистрации с полями:
//             username, email, password, confirmPassword.
//             State — один объект с 4 полями.
//             Кнопка Submit активна только если:
//             - все поля заполнены
//             - password === confirmPassword
//             - email содержит "@"
//             При успехе показывай "Welcome, {username}!"
//
//  Задание 3: Создай компонент "Shopping Cart".
//             Список товаров с кнопкой "Add to Cart".
//             Корзина показывает добавленные товары и общую цену.
//             Кнопка "Remove" убирает товар из корзины.
//
// ────────────────────────────────────────────────────────────

// Решение Задания 1 — раскомментируйте:

// function TrafficLight() {
//     const [active, setActive] = useState("red");
//
//     const lights = ["red", "yellow", "green"];
//
//     return (
//         <div>
//             <div style={{ background: "#222", width: 80, padding: 10, borderRadius: 8, display: "inline-block" }}>
//                 {lights.map(color => (
//                     <div
//                         key={color}
//                         style={{
//                             width: 60, height: 60,
//                             borderRadius: "50%",
//                             margin: "8px auto",
//                             background: active === color ? color : "#555",
//                             boxShadow: active === color ? `0 0 20px ${color}` : "none",
//                             transition: "all 0.3s"
//                         }}
//                     />
//                 ))}
//             </div>
//             <div style={{ marginTop: 10 }}>
//                 {lights.map(color => (
//                     <button key={color} onClick={() => setActive(color)} style={{ margin: 4 }}>
//                         {color.charAt(0).toUpperCase() + color.slice(1)}
//                     </button>
//                 ))}
//             </div>
//         </div>
//     );
// }

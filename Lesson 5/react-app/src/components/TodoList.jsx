// ── Урок 6: To-Do список — state с массивом ───────────────
// Показывает как добавлять / удалять / изменять элементы массива в state

import { useState } from 'react';

function TodoList() {
  const [tasks, setTasks]     = useState([
    { id: 1, text: 'Learn React',          done: false },
    { id: 2, text: 'Build a component',    done: false },
    { id: 3, text: 'Understand useState',  done: true  },
  ]);
  const [input, setInput] = useState('');

  // Добавить задачу
  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  // Переключить выполнение
  const toggle = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Удалить задачу
  const remove = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <div className="todo-box">
      <h2>To-Do List ({doneCount}/{tasks.length} done)</h2>

      <div className="todo-input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Add new task..."
        />
        <button className="btn btn-primary" onClick={addTask}>Add</button>
      </div>

      {tasks.map(task => (
        <div key={task.id} className={`todo-item ${task.done ? 'done' : ''}`}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => toggle(task.id)}
          />
          <span>{task.text}</span>
          <button onClick={() => remove(task.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;

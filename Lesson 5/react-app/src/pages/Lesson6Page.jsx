// ============================================================
//  Lesson 6 Page — State (useState)
//  Здесь практикуем: useState, формы, обновление массивов/объектов
// ============================================================

import { useState } from 'react';
import Counter  from '../components/Counter';
import TodoList from '../components/TodoList';

// Простая форма с одним объектом state
function ProfileForm() {
  const [form, setForm] = useState({ name: '', email: '', city: '' });
  const [saved, setSaved] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved({ ...form }); // сохраняем снимок формы
  };

  return (
    <div className="form-box">
      <h2>Profile Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input name="name"  value={form.name}  onChange={handleChange} placeholder="Your name"  required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} placeholder="Your email" type="email" required />
        </div>
        <div className="form-group">
          <label>City</label>
          <input name="city"  value={form.city}  onChange={handleChange} placeholder="Your city" />
        </div>
        <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
          Save Profile
        </button>
      </form>

      {saved && (
        <div style={{ marginTop: 20, padding: 16, background: '#f0fff4', borderRadius: 8, border: '1px solid #9ae6b4' }}>
          <p><strong>Saved!</strong></p>
          <p>Name: {saved.name}</p>
          <p>Email: {saved.email}</p>
          <p>City: {saved.city || '—'}</p>
        </div>
      )}
    </div>
  );
}

// Переключатель темы
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  return (
    <div style={{
      padding: 24,
      borderRadius: 12,
      background: dark ? '#1a202c' : '#fff',
      color: dark ? '#f7fafc' : '#1a202c',
      border: '1px solid #e2e8f0',
      textAlign: 'center',
      maxWidth: 240
    }}>
      <p style={{ marginBottom: 12 }}>Current theme: <strong>{dark ? 'Dark' : 'Light'}</strong></p>
      <button className="btn btn-primary" onClick={() => setDark(!dark)}>
        Switch to {dark ? 'Light' : 'Dark'}
      </button>
    </div>
  );
}

function Lesson6Page() {
  return (
    <div className="container">
      <h1 className="lesson-title">Lesson 6 — State (useState)</h1>
      <p className="lesson-subtitle">
        Practice: useState with numbers, strings, booleans, objects, arrays
      </p>

      {/* ── Счётчик ──────────────────────────────────────── */}
      <h2 style={{ marginBottom: 16 }}>Counter — useState with number</h2>
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 40 }}>
        <Counter />
        <ThemeToggle />
      </div>

      {/* ── To-Do ────────────────────────────────────────── */}
      <h2 style={{ marginBottom: 16 }}>To-Do List — useState with array</h2>
      <div style={{ marginBottom: 40 }}>
        <TodoList />
      </div>

      {/* ── Форма ────────────────────────────────────────── */}
      <h2 style={{ marginBottom: 16 }}>Profile Form — useState with object</h2>
      <ProfileForm />

      {/* ── Задание ──────────────────────────────────────── */}
      <div style={{ background: '#fffbea', border: '1px solid #f6e05e', borderRadius: 12, padding: 20, marginTop: 32 }}>
        <h3 style={{ marginBottom: 8 }}>📝 Your Task</h3>
        <p>1. Add "Step" input to Counter — change the increment/decrement amount</p>
        <p>2. Add "Edit" button to To-Do items (click to edit text inline)</p>
        <p>3. Add password field to the form with "show/hide" toggle</p>
      </div>
    </div>
  );
}

export default Lesson6Page;

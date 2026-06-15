// ============================================================
//  App.js — Главный компонент
//  Здесь подключаем роутер и страницы
//
//  УРОК 5  → раскомментируй <Lesson5Page />
//  УРОК 6  → раскомментируй <Lesson6Page />
//  УРОК 7  → раскомментируй <Lesson7Page />
//  УРОК 8  → раскомментируй весь роутер
// ============================================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';

// Страницы уроков
import Lesson5Page from './pages/Lesson5Page';
import Lesson6Page from './pages/Lesson6Page';
import Lesson7Page from './pages/Lesson7Page';
import Lesson8Page from './pages/Lesson8Page';
import Home    from './pages/Home';
import About   from './pages/About';
import Users   from './pages/Users';
import UserDetail from './pages/UserDetail';
import NotFound from './pages/NotFound';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>

        {/* ── УРОК 5: Компоненты и Props ───────────────── */}
        {/* Поменяй path="/" на нужную страницу          */}

        <Route path="/"         element={<Lesson5Page />} />
        <Route path="/lesson6"  element={<Lesson6Page />} />
        <Route path="/lesson7"  element={<Lesson7Page />} />
        <Route path="/lesson8"  element={<Lesson8Page />} />

        {/* ── УРОК 8: Многостраничный сайт ─────────────── */}
        <Route path="/home"          element={<Home />}       />
        <Route path="/about"         element={<About />}      />
        <Route path="/users"         element={<Users />}      />
        <Route path="/users/:id"     element={<UserDetail />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

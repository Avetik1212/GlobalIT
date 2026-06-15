// Компонент шапки сайта с навигацией
// Используется на всех страницах (Урок 8)

import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">GlobalIT React</NavLink>
      <nav>
        <NavLink to="/"        end>Lesson 5</NavLink>
        <NavLink to="/lesson6">Lesson 6</NavLink>
        <NavLink to="/lesson7">Lesson 7</NavLink>
        <NavLink to="/lesson8">Lesson 8</NavLink>
        <NavLink to="/home">  Home</NavLink>
        <NavLink to="/users"> Users</NavLink>
        <NavLink to="/about"> About</NavLink>
      </nav>
    </header>
  );
}

export default Header;

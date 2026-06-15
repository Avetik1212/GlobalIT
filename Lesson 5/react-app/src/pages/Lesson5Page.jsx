// ============================================================
//  Lesson 5 Page — Компоненты и Props
//  Здесь практикуем: JSX, компоненты, props, списки, условия
// ============================================================

import UserCard from '../components/UserCard';
import BookCard from '../components/BookCard';

// Данные для компонентов
const users = [
  { id: 1, name: 'Alex Johnson',  age: 25, city: 'London',  email: 'alex@mail.com',  isOnline: true  },
  { id: 2, name: 'Sarah Williams',age: 22, city: 'Berlin',  email: 'sarah@mail.com', isOnline: false },
  { id: 3, name: 'Tom Brown',     age: 30, city: 'Paris',   email: 'tom@mail.com',   isOnline: true  },
  { id: 4, name: 'Kate Davis',    age: 28, city: 'Madrid',  email: 'kate@mail.com',  isOnline: false },
];

const books = [
  { id: 1, title: 'Clean Code',              author: 'Robert C. Martin', year: 2008, pages: 464 },
  { id: 2, title: 'The Pragmatic Programmer',author: 'Hunt & Thomas',    year: 1999, pages: 352 },
  { id: 3, title: 'You Don\'t Know JS',      author: 'Kyle Simpson',     year: 2015, pages: 278 },
];

function Lesson5Page() {
  const onlineUsers  = users.filter(u => u.isOnline);
  const offlineUsers = users.filter(u => !u.isOnline);

  return (
    <div className="container">
      <h1 className="lesson-title">Lesson 5 — Components & Props</h1>
      <p className="lesson-subtitle">
        Practice: JSX, functional components, props, conditional rendering, lists
      </p>

      {/* ── Секция 1: Все пользователи ───────────────────── */}
      <h2 style={{ marginBottom: 16 }}>All Users ({users.length})</h2>
      <div className="cards-grid">
        {users.map(user => (
          <UserCard
            key={user.id}
            name={user.name}
            age={user.age}
            city={user.city}
            email={user.email}
            isOnline={user.isOnline}
          />
        ))}
      </div>

      {/* ── Секция 2: Только онлайн ──────────────────────── */}
      <h2 style={{ margin: '32px 0 16px' }}>
        Online Now ({onlineUsers.length})
      </h2>
      <div className="cards-grid">
        {onlineUsers.length === 0
          ? <p style={{ color: '#718096' }}>No users online</p>
          : onlineUsers.map(user => (
              <UserCard key={user.id} {...user} />  // spread props
            ))
        }
      </div>

      {/* ── Секция 3: Книги ──────────────────────────────── */}
      <h2 style={{ margin: '32px 0 16px' }}>Book List ({books.length})</h2>
      <div className="cards-grid">
        {books.map(book => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            year={book.year}
            pages={book.pages}
          />
        ))}
      </div>

      {/* ── Задание ──────────────────────────────────────── */}
      <div style={{ background: '#fffbea', border: '1px solid #f6e05e', borderRadius: 12, padding: 20, marginTop: 32 }}>
        <h3 style={{ marginBottom: 8 }}>📝 Your Task</h3>
        <p>1. Add 2 more users to the <code>users</code> array above</p>
        <p>2. Create a new component <code>ProductCard</code> (name, price, inStock)</p>
        <p>3. Show "Buy Now" button if inStock = true, "Out of Stock" if false</p>
      </div>
    </div>
  );
}

export default Lesson5Page;

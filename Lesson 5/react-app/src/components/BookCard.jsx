// ── Урок 5: Компонент карточки книги ─────────────────────
// Принимает props: title, author, year, pages

function BookCard({ title, author, year, pages }) {
  return (
    <div className="book-card">
      <h3>{title}</h3>
      <p className="author">by {author}</p>
      <p className="year">{year} · {pages} pages</p>
    </div>
  );
}

export default BookCard;

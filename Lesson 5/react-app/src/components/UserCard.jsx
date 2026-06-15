// ── Урок 5: Компонент карточки пользователя ──────────────
// Принимает props: name, age, city, email, isOnline

function UserCard({ name, age, city, email, isOnline = false }) {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>City: {city}</p>
      <p>Email: {email}</p>
      <span className={`badge ${isOnline ? 'badge-online' : 'badge-offline'}`}>
        {isOnline ? '● Online' : '○ Offline'}
      </span>
    </div>
  );
}

export default UserCard;

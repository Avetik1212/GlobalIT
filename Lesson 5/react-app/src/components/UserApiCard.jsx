// ── Урок 7: Карточка пользователя загруженного с API ──────
// Принимает объект user из JSONPlaceholder API

function UserApiCard({ user, onClick }) {
  return (
    <div className="user-card" style={{ cursor: 'pointer' }} onClick={() => onClick && onClick(user.id)}>
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📍 {user.address?.city}</p>
      <p>🏢 {user.company?.name}</p>
    </div>
  );
}

export default UserApiCard;

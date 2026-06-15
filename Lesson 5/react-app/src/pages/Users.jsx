// ── Урок 8: Страница со списком пользователей ─────────────
// useNavigate — переход к профилю при клике

import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import UserApiCard from '../components/UserApiCard';

function Users() {
  const navigate = useNavigate();
  const { data: users, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users'
  );

  if (loading) return <p className="loading-text">Loading users...</p>;
  if (error)   return <p className="error-text">Error: {error}</p>;

  return (
    <div className="container">
      <h1 className="lesson-title">Users</h1>
      <p className="lesson-subtitle">Click on a card to see user details</p>
      <div className="cards-grid">
        {users?.map(user => (
          <UserApiCard
            key={user.id}
            user={user}
            onClick={(id) => navigate(`/users/${id}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default Users;

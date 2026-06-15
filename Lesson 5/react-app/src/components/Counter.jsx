// ── Урок 6: Счётчик с useState ───────────────────────────
// Показывает как state меняет интерфейс

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-box">
      <p style={{ color: '#718096', fontSize: '0.9rem' }}>Current count</p>
      <div className="count">{count}</div>
      <div className="btn-group">
        <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>−</button>
        <button className="btn btn-primary"   onClick={() => setCount(count + 1)}>+</button>
      </div>
      <button
        className="btn btn-danger"
        style={{ marginTop: 12, width: '100%' }}
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;

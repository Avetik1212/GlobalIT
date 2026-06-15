// ── Урок 8: Страница "О курсе" ───────────────────────────

function About() {
  const lessons = [
    { num: 5, title: 'Components & Props',     done: true  },
    { num: 6, title: 'State (useState)',        done: true  },
    { num: 7, title: 'useEffect & Fetch API',  done: true  },
    { num: 8, title: 'React Router',            done: true  },
  ];

  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <h1 className="lesson-title">About This Project</h1>
      <p className="lesson-subtitle">React lessons 5–8 | GlobalIT Course</p>

      <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginBottom: 20 }}>React Lessons Covered:</h3>
        {lessons.map(l => (
          <div key={l.num} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #f0f4f8' }}>
            <span style={{ color: l.done ? '#48bb78' : '#cbd5e0', fontSize: '1.2rem' }}>
              {l.done ? '✅' : '⬜'}
            </span>
            <span style={{ color: '#718096', minWidth: 60 }}>Lesson {l.num}</span>
            <span style={{ fontWeight: 600 }}>{l.title}</span>
          </div>
        ))}
      </div>

      <div style={{ background: '#ebf8ff', borderRadius: 12, padding: 20, marginTop: 24, border: '1px solid #bee3f8' }}>
        <p><strong>Stack:</strong> React 18 + React Router v6</p>
        <p><strong>API:</strong> jsonplaceholder.typicode.com</p>
        <p><strong>Run:</strong> <code>npm install</code> → <code>npm start</code></p>
      </div>
    </div>
  );
}

export default About;

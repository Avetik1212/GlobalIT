// ── Урок 7: Кастомный хук для загрузки данных ─────────────
// Использование:
//   const { data, loading, error } = useFetch("https://...")

import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!url) return;

    let cancelled = false; // защита от race condition

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res  = await fetch(url);
        if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    // Очистка — если url изменился до завершения загрузки
    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

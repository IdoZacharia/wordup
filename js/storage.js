// Tiny JSON storage wrapper. The backend is injected so it can be tested / swapped
// (localStorage in the browser, an in-memory Map when localStorage is unavailable).

export function createStorage(backend) {
  const mem = new Map();
  return {
    getJSON(key, fallback = null) {
      try {
        const raw = backend ? backend.getItem(key) : mem.get(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    setJSON(key, value) {
      const raw = JSON.stringify(value);
      try {
        if (backend) backend.setItem(key, raw); else mem.set(key, raw);
        return true;
      } catch {
        mem.set(key, raw); // quota / private mode: keep in memory for this session
        return false;
      }
    },
    remove(key) {
      try { if (backend) backend.removeItem(key); } catch { /* ignore */ }
      mem.delete(key);
    },
  };
}

/** Storage backed by window.localStorage when it works, otherwise memory. */
export function browserStorage() {
  try {
    const ls = globalThis.localStorage;
    if (ls) {
      ls.setItem('__wordup_probe', '1');
      ls.removeItem('__wordup_probe');
      return createStorage(ls);
    }
  } catch { /* fall through */ }
  return createStorage(null);
}

// Runs before game startup in both review frames. Fail closed on storage isolation.
(() => {
  const memory = new Map();
  Object.defineProperty(window, 'localStorage', { value: {
    getItem: key => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: key => memory.delete(key),
    clear: () => memory.clear()
  }});
})();
OrbitReview.isolated = true;

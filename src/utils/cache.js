const memoryCache = new Map();

export const getCache = (key) => {
  const cached = memoryCache.get(key);
  if (cached) return cached;

  const raw = localStorage.getItem(`watchhub-cache:${key}`);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    memoryCache.set(key, parsed);
    return parsed;
  } catch {
    return null;
  }
};

export const setCache = (key, data) => {
  const entry = { data, timestamp: Date.now() };
  memoryCache.set(key, entry);
  localStorage.setItem(`watchhub-cache:${key}`, JSON.stringify(entry));
};

export const isCacheFresh = (entry, ttl) => {
  if (!entry) return false;
  return Date.now() - entry.timestamp < ttl;
};

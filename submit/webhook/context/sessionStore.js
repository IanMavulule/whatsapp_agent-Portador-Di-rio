const TLL = 30 * 60 * 1000;
const sessions = new Map();

export function getSession(from) {
  const s = sessions.get(from);

  if(!s) return null;

  if (Date.now() - s.updatedAt > TLL) {
    sessions.delete(from);
    return null;
  }
  s.updatedAt = Date.now();
  return s;
}

export function setSession(from, data) {
  const existing = sessions.get(from) ?? {};
  sessions.set(from, { ...existing, ...data, updatedAt: Date.now() })
}

export function clearSession(from){
  sessions.delete(from)
}
// Tiny helpers to read/write localStorage safely (no backend in this project)
export function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
export function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
export const todayStr = () => new Date().toISOString().slice(0, 10);

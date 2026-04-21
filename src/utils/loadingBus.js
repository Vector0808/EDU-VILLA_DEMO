let pending = 0;
const listeners = new Set();

export function incPending() {
  pending += 1;
  listeners.forEach((fn) => fn(pending));
}
export function decPending() {
  pending = Math.max(0, pending - 1);
  listeners.forEach((fn) => fn(pending));
}
export function onPendingChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export function getPending() {
  return pending;
}

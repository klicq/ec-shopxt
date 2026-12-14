export const PREFIX = 'casa-velora:v1:';
export function readStored(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key) ?? 'null');
  } catch {
    return null;
  }
}
export function writeStored(key: string, value: unknown) {
  try {
    if (
      (Array.isArray(value) && !value.length) ||
      (key === 'language' && value === 'it')
    )
      localStorage.removeItem(PREFIX + key);
    else localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* Private browsing and quota failures must not block the demo. */
  }
}
export function resetStored() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('casa-velora:'))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* Continue with in-memory state. */
  }
}

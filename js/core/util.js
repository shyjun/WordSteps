/**
 * Small, dependency-free helpers shared across the app.
 */

/** Generate an RFC 4122 version 4 UUID. */
export function newId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  // Fallback for older browsers without crypto.randomUUID.
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * Normalise a word or pattern name for comparisons.
 * "  Ice   Cream " and "ice cream" are the same entry.
 */
export function normalizeText(text) {
  return String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/** Trim and collapse internal whitespace, preserving case: "ice   cream" -> "ice cream". */
export function tidyText(text) {
  return String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Uppercase the first character, leaving the rest alone. */
export function capitalize(text) {
  const value = String(text ?? '');
  if (!value) return value;
  return value[0].toUpperCase() + value.slice(1);
}

/** ISO timestamp for record bookkeeping. */
export function nowIso() {
  return new Date().toISOString();
}

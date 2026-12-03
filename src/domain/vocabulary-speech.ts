const MAX_CHARS = 120;
const MAX_WORDS = 8;

/** Text accepted by `/api/audio/vocab`. Null when the clip must not be requested. */
export function vocabSpeechText(text: string): string | null {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > MAX_CHARS || /[\u0000-\u001f]/.test(clean)) return null;
  if (clean.split(" ").length > MAX_WORDS) return null;
  return clean;
}

/** Same-origin URL of one vocabulary clip. Generates the clip on a cache miss. */
export function vocabSpeechUrl(text: string): string | null {
  const clean = vocabSpeechText(text);
  if (!clean) return null;
  return `/api/audio/vocab?text=${encodeURIComponent(clean)}`;
}

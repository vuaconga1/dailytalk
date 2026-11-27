import type { WeWinVocabItem } from "./types";

/** Find vocabulary phrases that appear verbatim in `text` (case-insensitive). */
export function boldPhrases(text: string, vocabulary: WeWinVocabItem[]): string[] {
  const lower = text.toLowerCase();
  const hits: { start: number; end: number; surface: string }[] = [];

  for (const { en } of vocabulary) {
    const needle = en.trim();
    if (!needle) continue;
    const needleLower = needle.toLowerCase();
    let from = 0;
    while (from <= lower.length - needleLower.length) {
      const at = lower.indexOf(needleLower, from);
      if (at < 0) break;
      const end = at + needleLower.length;
      // Prefer longer matches: skip if fully covered by an existing hit
      const covered = hits.some((h) => at >= h.start && end <= h.end);
      if (!covered) {
        // Drop shorter hits fully inside this one
        for (let i = hits.length - 1; i >= 0; i--) {
          if (hits[i].start >= at && hits[i].end <= end) hits.splice(i, 1);
        }
        hits.push({ start: at, end, surface: text.slice(at, end) });
      }
      from = at + 1;
    }
  }

  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  return hits.map((h) => h.surface);
}

/** Split `text` into plain / bold segments for rendering. */
export function boldSegments(text: string, bold: string[]): { text: string; bold: boolean }[] {
  if (!bold.length) return [{ text, bold: false }];
  const lower = text.toLowerCase();
  const ranges: { start: number; end: number }[] = [];
  for (const phrase of bold) {
    const needle = phrase.toLowerCase();
    let from = 0;
    while (from <= lower.length - needle.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      ranges.push({ start: at, end: at + needle.length });
      from = at + needle.length;
    }
  }
  ranges.sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: { start: number; end: number }[] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r.start <= last.end) last.end = Math.max(last.end, r.end);
    else merged.push({ ...r });
  }
  const out: { text: string; bold: boolean }[] = [];
  let cursor = 0;
  for (const r of merged) {
    if (r.start > cursor) out.push({ text: text.slice(cursor, r.start), bold: false });
    out.push({ text: text.slice(r.start, r.end), bold: true });
    cursor = r.end;
  }
  if (cursor < text.length) out.push({ text: text.slice(cursor), bold: false });
  return out;
}

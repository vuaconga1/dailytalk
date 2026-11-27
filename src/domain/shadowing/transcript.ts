/** Sentence splitting and word tokenization shared by the learner page, scoring and cue alignment; must stay deterministic. */
import type { ShadowingLanguage } from "./types";

export type TranscriptLine = { speaker: string | null; text: string };

export const HAS_HAN = /\p{Script=Han}/u;

const SPEAKER = /^([A-Z][A-Za-z.'’]*(?: [A-Z][A-Za-z.'’]*){0,2}):\s+/;
const SENTENCE = /[^.!?。！？；…]+(?:[.!?。！？；…]+["'”’」』》）】]?|$)/g;
const ABBREVIATION = /(?:^|\s)(?:mr|mrs|ms|dr|prof|sr|jr|vs|etc|e\.g|i\.e)\.$/i;
/** "e.g." / "i.e." are cut after their first letter by SENTENCE. */
const PARTIAL_ABBREVIATION = /(?:^|\s)(?:e|i)\.$/;
const OPEN_PUNCT = /^[“‘「『《【（(\[{]+$/;

let zhSegmenter: Intl.Segmenter | null | undefined;
function getZhSegmenter(): Intl.Segmenter | null {
  if (zhSegmenter !== undefined) return zhSegmenter;
  zhSegmenter = typeof Intl !== "undefined" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
  return zhSegmenter;
}

function splitZhFallback(text: string): string[] {
  const tokens: string[] = [];
  let buf = "";
  const flush = () => {
    if (buf) tokens.push(buf);
    buf = "";
  };
  for (const ch of text) {
    if (/\s/.test(ch)) {
      flush();
    } else if (HAS_HAN.test(ch) || /[\p{P}\p{S}]/u.test(ch)) {
      flush();
      tokens.push(ch);
    } else {
      buf += ch;
    }
  }
  flush();
  return tokens;
}

/** Splits a sentence into display/karaoke units; uses Chinese word segmentation when Han characters are present. */
export function displayWords(text: string): string[] {
  if (!HAS_HAN.test(text)) return text.split(/\s+/).filter(Boolean);
  const seg = getZhSegmenter();
  const rawSegments: { text: string; isWordLike: boolean }[] = seg
    ? Array.from(seg.segment(text), (s) => ({ text: s.segment, isWordLike: Boolean(s.isWordLike) }))
    : splitZhFallback(text).map((s) => ({ text: s, isWordLike: /[\p{L}\p{N}]/u.test(s) }));

  const out: string[] = [];
  let pendingPrefix = "";
  for (const part of rawSegments) {
    if (/^\s+$/.test(part.text)) continue;
    if (!part.isWordLike) {
      if (OPEN_PUNCT.test(part.text) || out.length === 0) pendingPrefix += part.text;
      else out[out.length - 1] += part.text;
      continue;
    }
    out.push(pendingPrefix + part.text);
    pendingPrefix = "";
  }
  if (pendingPrefix) {
    if (out.length > 0) out[out.length - 1] += pendingPrefix;
    else out.push(pendingPrefix);
  }
  return out;
}

export function transcriptLines(transcript: string): TranscriptLine[] {
  const out: TranscriptLine[] = [];
  for (const raw of transcript.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const match = SPEAKER.exec(line);
    const speaker = match ? match[1] : null;
    const body = match ? line.slice(match[0].length) : line;
    const spans: { start: number; end: number }[] = [];
    for (const m of body.matchAll(SENTENCE)) {
      const text = m[0].trim();
      if (!text) continue;
      const span = { start: m.index, end: m.index + m[0].length };
      const prev = spans[spans.length - 1];
      const prevText = prev && body.slice(prev.start, prev.end).trim();
      const joins =
        prevText !== undefined &&
        (ABBREVIATION.test(prevText) || PARTIAL_ABBREVIATION.test(prevText) || (/\d\.$/.test(prevText) && /^\d/.test(text)));
      if (joins) prev.end = span.end;
      else spans.push(span);
    }
    spans.forEach((s, i) => out.push({ speaker: i === 0 ? speaker : null, text: body.slice(s.start, s.end).trim() }));
  }
  return out;
}

/** What the learner actually says: sentences without speaker labels. */
export function spokenText(transcript: string): string {
  return transcriptLines(transcript)
    .map((l) => l.text)
    .join(" ");
}

/** Case/punctuation-insensitive key, so small edits elsewhere keep a sentence's annotation. */
export function lineKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}']+/gu, " ")
    .trim();
}

export function wordCount(text: string, language?: ShadowingLanguage): number {
  if (language === "zh" || HAS_HAN.test(text)) {
    return displayWords(text).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  }
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

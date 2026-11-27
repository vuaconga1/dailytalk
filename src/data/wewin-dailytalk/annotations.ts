import type { WeWinShadowingLesson, WeWinTurn, WeWinVocabItem } from "./types";

export type WeWinLineAnnotation = {
  ipa: string | null;
  /** Full-sentence Vietnamese when available; otherwise a vocab gloss. */
  translation: string | null;
};

/** Vietnamese gloss from vocabulary phrases that appear in the line. */
export function vocabGloss(turn: WeWinTurn, vocabulary: WeWinVocabItem[]): string | null {
  const lower = turn.text.toLowerCase();
  const parts: string[] = [];
  const seen = new Set<string>();
  for (const v of vocabulary) {
    const key = v.en.toLowerCase();
    if (!key || seen.has(key)) continue;
    if (!lower.includes(key)) continue;
    seen.add(key);
    parts.push(`${v.en}: ${v.vi}`);
  }
  return parts.length ? parts.join(" · ") : null;
}

/** Client-safe annotation without IPA (IPA is CMU server-only). */
export function clientLineTranslation(turn: WeWinTurn, vocabulary: WeWinVocabItem[]): string | null {
  return turn.translation?.trim() || vocabGloss(turn, vocabulary);
}

export function annotateLesson(
  lesson: WeWinShadowingLesson,
  sentenceIpa: (text: string) => string,
): WeWinLineAnnotation[] {
  return lesson.dialogue.map((turn) => ({
    ipa: sentenceIpa(turn.text) || null,
    translation: clientLineTranslation(turn, lesson.vocabulary),
  }));
}

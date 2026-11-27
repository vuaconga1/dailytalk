/** One speaker in a WeWIN DailyTalk shadowing dialogue. */
export type WeWinSpeaker = {
  id: string;
  /** Vietnamese role label, e.g. "Giáo viên". */
  roleVi: string;
  /** English role label, e.g. "Teacher". */
  roleEn: string;
  /** TTS gender for this character (Kokoro: af_* / am_*). */
  voice: "female" | "male";
  /** Optional Kokoro voice id override. */
  ttsVoice?: string;
};

/** One turn of the shadowing dialogue. */
export type WeWinTurn = {
  speakerId: string;
  /** Plain English line (same wording as the PDF). */
  text: string;
  /**
   * Substrings to bold in the UI — exact case-insensitive matches of a
   * vocabulary `en` entry that appear verbatim in `text` (no near-matches).
   */
  bold: string[];
  /** Optional full-sentence Vietnamese gloss for the line. */
  translation?: string;
};

/** Key sentence pattern from the PDF (EN with [slots] + VI gloss). */
export type WeWinPattern = {
  /** English pattern, e.g. "Where should I put [my backpack]?" */
  en: string;
  /** Vietnamese gloss. */
  vi: string;
};

export type WeWinVocabItem = {
  /** English word or chunk (from PDF vocabulary). */
  en: string;
  /** Vietnamese gloss. */
  vi: string;
};

/** One WeWIN DailyTalk lesson shadowing pack (mirrors one PDF page). */
export type WeWinShadowingLesson = {
  /** Stable id, e.g. "school-01". */
  id: string;
  moduleId: string;
  moduleEn: string;
  moduleVi: string;
  /** 1-based lesson number within the module. */
  number: number;
  titleEn: string;
  titleVi: string;
  speakers: WeWinSpeaker[];
  dialogue: WeWinTurn[];
  /** Exactly 3 key sentence patterns from the PDF. */
  patterns: WeWinPattern[];
  vocabulary: WeWinVocabItem[];
};

export type WeWinModule = {
  id: string;
  en: string;
  vi: string;
  lessons: WeWinShadowingLesson[];
};

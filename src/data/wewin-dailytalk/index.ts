import lessonsJson from "./lessons.json";
import { WEWIN_MODULE_META } from "./constants";
import type { WeWinModule, WeWinShadowingLesson } from "./types";

export type {
  WeWinModule,
  WeWinPattern,
  WeWinShadowingLesson,
  WeWinSpeaker,
  WeWinTurn,
  WeWinVocabItem,
} from "./types";

export { boldPhrases, boldSegments } from "./bold";
export { WEWIN_MODULE_META, WEWIN_VOICES } from "./constants";
export { annotateLesson, clientLineTranslation, vocabGloss } from "./annotations";
export type { WeWinLineAnnotation } from "./annotations";


export const wewinLessons: WeWinShadowingLesson[] = lessonsJson as WeWinShadowingLesson[];

const MODULE_ORDER = [
  "school",
  "healthcare",
  "sales",
  "business",
  "logistics",
  "legal",
  "spa",
  "dental",
] as const;

export const wewinModules: WeWinModule[] = MODULE_ORDER.map((id) => {
  const meta = WEWIN_MODULE_META[id];
  return {
    id,
    en: meta.en,
    vi: meta.vi,
    lessons: wewinLessons.filter((l) => l.moduleId === id).sort((a, b) => a.number - b.number),
  };
});

export function getWeWinLesson(id: string): WeWinShadowingLesson | undefined {
  return wewinLessons.find((l) => l.id === id);
}

export function getWeWinSpeaker(lesson: WeWinShadowingLesson, speakerId: string) {
  return lesson.speakers.find((s) => s.id === speakerId);
}

/** Lean catalog row for list pages (no dialogue payload). */
export type WeWinCatalogItem = {
  id: string;
  moduleId: string;
  moduleEn: string;
  moduleVi: string;
  number: number;
  titleEn: string;
  titleVi: string;
};

export function wewinCatalog(): WeWinCatalogItem[] {
  return wewinLessons.map(({ id, moduleId, moduleEn, moduleVi, number, titleEn, titleVi }) => ({
    id,
    moduleId,
    moduleEn,
    moduleVi,
    number,
    titleEn,
    titleVi,
  }));
}

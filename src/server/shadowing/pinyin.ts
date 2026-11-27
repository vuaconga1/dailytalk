import "server-only";
import { pinyin } from "pinyin-pro";

const SPACE_BEFORE_PUNCT = /\s+([。！？，、；：”’」）》】.!?,;:)\]])/g;
const SPACE_AFTER_OPEN = /([“‘「『《【(\[])\s+/g;

/** Mandarin Pinyin with tone marks for Chinese shadowing lines; keeps Latin/numbers intact. */
export function sentencePinyin(sentence: string): string {
  const trimmed = sentence.trim();
  if (!trimmed) return "";
  const raw = pinyin(trimmed, { toneType: "symbol", nonZh: "consecutive" });
  return raw.replace(SPACE_BEFORE_PUNCT, "$1").replace(SPACE_AFTER_OPEN, "$1").replace(/\s+/g, " ").trim();
}

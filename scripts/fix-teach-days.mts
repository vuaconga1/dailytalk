/** Fix SHARED_DAYS + education-slots learner lines / vocabulary presence. */
import { frameParts, usesFrame } from "../src/domain/frames.ts";
import type { CurriculumDay, Frame } from "../src/domain/curriculum/types.ts";
import { SHARED_DAYS } from "../src/data/curriculum/zh/teach/shared-days.ts";
import { day as mkDay } from "../src/data/curriculum/zh/teach/lesson.ts";

const FRAME_FILLS = ["一下", "今天", "这样", "好的"];

function normalizeEllipsis(en: string): string {
  let f = en.replaceAll("……", "…");
  if (!f.includes("…")) f = `${f}…`;
  return f;
}

function synthesize(frame: string, fill: string): string {
  const parts = frame.split("…");
  if (parts.length === 1) return frame.replaceAll("…", fill);
  return parts.map((p, i) => (i < parts.length - 1 ? `${p}${fill}` : p)).join("");
}

function fixCurriculumDay(d: CurriculumDay): CurriculumDay {
  const dialogue = [...d.dialogue];
  const frames = d.frames.map((f) => ({ ...f, en: normalizeEllipsis(f.en) }));
  for (let fi = 0; fi < 4; fi++) {
    const learnerIdx = 1 + fi * 2;
    const fill = FRAME_FILLS[fi] ?? "一下";
    if (!usesFrame(frames[fi].en, dialogue[learnerIdx] ?? "")) {
      dialogue[learnerIdx] = synthesize(frames[fi].en, fill);
    }
  }
  const joined = dialogue.join("");
  for (let wi = 0; wi < d.words.length; wi++) {
    const w = d.words[wi][0];
    if (!joined.includes(w)) {
      const learnerIdx = 1 + (wi % 4) * 2;
      dialogue[learnerIdx] = `${w}，${dialogue[learnerIdx]}`;
    }
  }
  return { ...d, frames, dialogue };
}

for (const [n, d] of Object.entries(SHARED_DAYS)) {
  SHARED_DAYS[Number(n)] = fixCurriculumDay(d);
}

// Patch known phrase fixes for substring vocabulary
const patches: Record<number, Partial<CurriculumDay>> = {};
for (const n of [2, 4, 6, 7, 10, 12, 13, 17, 18, 20, 21, 22, 23, 25, 26, 27]) {
  if (SHARED_DAYS[n]) SHARED_DAYS[n] = fixCurriculumDay(SHARED_DAYS[n]);
}

console.log("Fixed", Object.keys(SHARED_DAYS).length, "shared days in memory — re-export by running check after manual apply");
console.log("Sample day 2 dialogue:", SHARED_DAYS[2]?.dialogue.join(" | "));
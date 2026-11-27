/**
 * Auto-fix Mandarin day overlays: ellipsis in frames, learner lines match frames, words in dialogue.
 * Usage: npx tsx --tsconfig tsconfig.json scripts/fix-zh-day-content.mts <file.json|file.ts> [out]
 */
import fs from "node:fs";
import path from "node:path";
import { frameParts, usesFrame } from "../src/domain/frames.ts";

type Frame = { en: string; vi: string; structure: string; usage: string };
type Day = {
  title: string;
  words: [string, string, string, string][];
  frames: Frame[];
  dialogue: string[];
  roleplay: [string, string, string];
};

const FRAME_FILLS = ["今天", "一下", "这样", "好的"];

function synthesizeLearnerLine(frame: string, fill: string): string {
  const parts = frame.split("…");
  if (parts.length === 1) return frame.replaceAll("……", fill).replaceAll("…", fill);
  return parts.map((p, i) => (i < parts.length - 1 ? `${p}${fill}` : p)).join("");
}

function normalizeEllipsis(frame: string): string {
  let en = frame.replaceAll("……", "…");
  if (!en.includes("…")) {
    if (/[？?]$/.test(en)) en = en.replace(/([？?])$/, "…$1");
    else en = `${en}…`;
  }
  return en;
}

function fixDay(d: Day): Day {
  d = structuredClone(d);
  while (d.dialogue.length < 8) d.dialogue.push(d.dialogue.length % 2 === 0 ? "好的。" : "谢谢。");
  if (d.dialogue.length > 8) d.dialogue = d.dialogue.slice(0, 8);

  for (let fi = 0; fi < Math.min(4, d.frames.length); fi++) {
    const f = d.frames[fi];
    f.en = normalizeEllipsis(f.en);
    const learnerIdx = 1 + fi * 2;
    const fill = FRAME_FILLS[fi] ?? "一下";
    if (!usesFrame(f.en, d.dialogue[learnerIdx] ?? "")) {
      d.dialogue[learnerIdx] = synthesizeLearnerLine(f.en, fill);
    }
    for (const part of frameParts(f.en)) {
      if (part && !(d.dialogue[learnerIdx] ?? "").includes(part) && !d.dialogue[learnerIdx]?.includes(part.replace(/\s/g, ""))) {
        d.dialogue[learnerIdx] = synthesizeLearnerLine(f.en, fill);
        break;
      }
    }
  }

  const joined = d.dialogue.join("");
  for (let wi = 0; wi < d.words.length; wi++) {
    const w = d.words[wi][0];
    if (joined.includes(w)) continue;
    const learnerIdx = 1 + (wi % 4) * 2;
    d.dialogue[learnerIdx] = `${w}，${d.dialogue[learnerIdx]}`;
  }
  return d;
}

function extractDays(raw: string, file: string): { root: unknown; days: Day[]; setDays: (d: Day[]) => void } {
  if (file.endsWith(".json")) {
    const root = JSON.parse(raw) as { days: Day[] };
    return {
      root,
      days: root.days,
      setDays: (d) => {
        (root as { days: Day[] }).days = d;
      },
    };
  }
  throw new Error("Only .json supported for now; run fix-teach-shared separately");
}

function main() {
  const file = process.argv[2];
  if (!file) {
    console.error("Usage: npx tsx scripts/fix-zh-day-content.mts <overlay.json>");
    process.exit(1);
  }
  const abs = path.resolve(file);
  const raw = fs.readFileSync(abs, "utf8");
  const { root, days, setDays } = extractDays(raw, abs);
  const fixed = days.map((d) => fixDay(d));
  setDays(fixed);
  fs.writeFileSync(process.argv[3] ? path.resolve(process.argv[3]) : abs, JSON.stringify(root, null, 2), "utf8");
  console.log(`Fixed ${fixed.length} days in ${abs}`);
}

main();
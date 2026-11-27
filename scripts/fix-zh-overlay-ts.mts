/** Load scripts/*-zh-overlays.ts, auto-fix frames/words, rewrite file. */
import fs from "node:fs";
import path from "node:path";
import { frameParts, usesFrame } from "../src/domain/frames.ts";

const FRAME_FILLS = ["今天", "一下", "这样", "好的"];

type Overlay = {
  title: string;
  words: [string, string, string, string][];
  frames: { en: string; vi: string; structure: string; usage: string }[];
  dialogue: string[];
  roleplay: [string, string, string];
};

function normalizeEllipsis(en: string): string {
  let f = en.replaceAll("……", "…");
  if (!f.includes("…")) {
    if (/[？?]$/.test(f)) f = f.replace(/([？?])$/, "…$1");
    else f = `${f}…`;
  }
  return f;
}

function synthesize(frame: string, fill: string): string {
  const parts = frame.split("…");
  return parts.map((p, i) => (i < parts.length - 1 ? `${p}${fill}` : p)).join("");
}

function fixDay(d: Overlay): Overlay {
  d = structuredClone(d);
  while (d.dialogue.length < 8) d.dialogue.push(d.dialogue.length % 2 === 0 ? "好的。" : "谢谢。");
  if (d.dialogue.length > 8) d.dialogue = d.dialogue.slice(0, 8);
  for (let fi = 0; fi < 4; fi++) {
    d.frames[fi].en = normalizeEllipsis(d.frames[fi].en);
    const learnerIdx = 1 + fi * 2;
    const fill = FRAME_FILLS[fi] ?? "一下";
    if (!usesFrame(d.frames[fi].en, d.dialogue[learnerIdx] ?? "")) {
      d.dialogue[learnerIdx] = synthesize(d.frames[fi].en, fill);
    }
  }
  const joined = () => d.dialogue.join("");
  for (let wi = 0; wi < d.words.length; wi++) {
    const w = d.words[wi][0];
    if (!joined().includes(w)) {
      const learnerIdx = 1 + (wi % 4) * 2;
      d.dialogue[learnerIdx] = `${w}，${d.dialogue[learnerIdx]}`;
    }
  }
  return d;
}

function serialize(clusterId: string, overlays: Overlay[]): string {
  return `/** Mandarin learnable content for cluster (30 days). Metadata from English ${clusterId}.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = ${JSON.stringify(overlays, null, 2)};
`;
}

const ids = process.argv.slice(2).length ? process.argv.slice(2) : ["healthcare", "research", "operations", "household"];

for (const id of ids) {
  const mod = await import(`./${id}-zh-overlays.ts`);
  const fixed = (mod.overlays as Overlay[]).map(fixDay);
  const out = path.join("scripts", `${id}-zh-overlays.ts`);
  fs.writeFileSync(out, serialize(id, fixed), "utf8");
  console.log(`Fixed ${id}: ${fixed.length} days → ${out}`);
}
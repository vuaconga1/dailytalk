/**
 * Re-synthesizes learner lines with cluster-aware frame fills (not "具体情况").
 * Run: npx tsx scripts/repair-zh-overlays.ts healthcare [research operations household]
 */
import { writeFileSync } from "fs";
import { join } from "path";
import { usesFrame } from "../src/domain/frames";
import type { Cluster, CurriculumDay } from "../src/domain/curriculum/types";
import { healthcare } from "../src/data/curriculum/healthcare";
import { research } from "../src/data/curriculum/research";
import { operations } from "../src/data/curriculum/operations";
import { household } from "../src/data/curriculum/household";
import { overlays as healthcareOverlays } from "./healthcare-zh-overlays";
import { overlays as researchOverlays } from "./research-zh-overlays";
import { overlays as operationsOverlays } from "./operations-zh-overlays";
import { overlays as householdOverlays } from "./household-zh-overlays";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

const EN: Record<string, Cluster> = { healthcare, research, operations, household };
const OVER: Record<string, Overlay[]> = {
  healthcare: healthcareOverlays,
  research: researchOverlays,
  operations: operationsOverlays,
  household: householdOverlays,
};

const FILLS: Record<string, [string, string, string, string]> = {
  healthcare: ["{place}", "哪一天", "您的姓", "候诊区"],
  research: ["{project}", "早上", "这一点", "图表"],
  operations: ["{unit}", "八点", "这个情况", "对讲机"],
  household: ["{home}", "今天", "这一点", "客厅"],
};

function synthesizeLearnerLine(frame: string, fill: string): string {
  const parts = frame.split("…");
  if (parts.length === 1) return frame.replace("…", fill);
  return parts.map((p, i) => (i < parts.length - 1 ? `${p}${fill}` : p)).join("");
}

function repairOne(clusterId: string, day: Overlay, fills: [string, string, string, string]) {
  for (let fi = 0; fi < 4; fi++) {
    const frame = day.frames[fi]?.en;
    if (!frame?.includes("…")) continue;
    const idx = 1 + fi * 2;
    const line = synthesizeLearnerLine(frame, fills[fi]);
    day.dialogue[idx] = line;
    if (!usesFrame(frame, line)) {
      console.warn(`${clusterId}: frame ${fi + 1} still not matched: ${frame} -> ${line}`);
    }
  }
  for (const [word] of day.words) {
    if (!day.dialogue.join("").includes(word)) {
      day.dialogue[3] = `${word}。${day.dialogue[3]}`;
    }
  }
}

function serializeOverlays(clusterId: string, overlays: Overlay[]): string {
  return [
    `/** Mandarin learnable content for ${clusterId} (30 days). */`,
    `import type { CurriculumDay } from "@/domain/curriculum/types";`,
    "",
    `type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;`,
    "",
    `export const overlays: Overlay[] = `,
    JSON.stringify(overlays, null, 2),
    ";",
    "",
  ].join("\n");
}

const ids = process.argv.slice(2);
const clusters = ids.length ? ids : Object.keys(EN);

for (const id of clusters) {
  const overlays = structuredClone(OVER[id]);
  const fills = FILLS[id];
  overlays.forEach((day) => repairOne(id, day, fills));
  const path = join(process.cwd(), `scripts/${id}-zh-overlays.ts`);
  writeFileSync(path, serializeOverlays(id, overlays), "utf8");
  console.log(`Repaired ${path}`);
}
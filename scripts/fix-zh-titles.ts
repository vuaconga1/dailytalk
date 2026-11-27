/**
 * Sets overlay titles from English day titles (Mandarin, placeholders preserved).
 * npx tsx scripts/fix-zh-titles.ts healthcare research operations household
 */
import "dotenv/config";
import OpenAI from "openai";
import { writeFileSync } from "fs";
import { join } from "path";
import { healthcare } from "../src/data/curriculum/healthcare";
import { research } from "../src/data/curriculum/research";
import { operations } from "../src/data/curriculum/operations";
import { household } from "../src/data/curriculum/household";
import { overlays as healthcareOverlays } from "./healthcare-zh-overlays";
import { overlays as researchOverlays } from "./research-zh-overlays";
import { overlays as operationsOverlays } from "./operations-zh-overlays";
import { overlays as householdOverlays } from "./household-zh-overlays";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const model = process.env.OPENAI_TEXT_MODEL?.trim() || "gpt-4o";

const EN = { healthcare, research, operations, household };
const OV = {
  healthcare: healthcareOverlays,
  research: researchOverlays,
  operations: operationsOverlays,
  household: householdOverlays,
};

async function fixTitles(id: string) {
  const en = EN[id as keyof typeof EN];
  const overlays = structuredClone(OV[id as keyof typeof OV]);
  const enTitles = en.days.map((d, i) => `${i + 1}. ${d.title}`).join("\n");

  const res = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content:
          "Return JSON { titles: string[30] }. Each title is short Mandarin. Keep placeholders exactly: {person},{person_vi},{a_person},{Person_vi},{place},{project},{unit},{home},{job}. No English.",
      },
      {
        role: "user",
        content: `Cluster: ${id}\nTranslate these 30 lesson titles to Mandarin (one string per line order):\n${enTitles}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });

  const { titles } = JSON.parse(res.choices[0]?.message?.content ?? "{}") as { titles: string[] };
  if (!titles || titles.length !== 30) throw new Error(`${id}: expected 30 titles, got ${titles?.length}`);

  for (let i = 0; i < 30; i++) overlays[i].title = titles[i].trim();

  const body = [
    `/** Mandarin learnable content for ${id} (30 days). */`,
    `import type { CurriculumDay } from "@/domain/curriculum/types";`,
    "",
    `type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;`,
    "",
    `export const overlays: Overlay[] = `,
    JSON.stringify(overlays, null, 2),
    ";",
    "",
  ].join("\n");

  writeFileSync(join(process.cwd(), `scripts/${id}-zh-overlays.ts`), body, "utf8");
  console.log(`Fixed titles: ${id}`);
}

async function main() {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(EN);
  for (const id of ids) await fixTitles(id);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
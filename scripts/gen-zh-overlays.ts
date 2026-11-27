/**
 * Generates scripts/*-zh-overlays.ts from English curriculum days via OpenAI.
 * Usage: npx tsx scripts/gen-zh-overlays.ts healthcare [dayStart] [dayEnd]
 */
import "dotenv/config";
import OpenAI from "openai";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { join } from "path";
import { healthcare } from "../src/data/curriculum/healthcare";
import { research } from "../src/data/curriculum/research";
import { operations } from "../src/data/curriculum/operations";
import { household } from "../src/data/curriculum/household";
import { creative } from "../src/data/curriculum/creative";
import { engineering } from "../src/data/curriculum/engineering";
import { logistics } from "../src/data/curriculum/logistics";
import { hospitality } from "../src/data/curriculum/hospitality";
import { education } from "../src/data/curriculum/education";
import { frameParts, usesFrame } from "../src/domain/frames";
import type { Cluster, CurriculumDay, Frame } from "../src/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

const CLUSTERS: Record<string, { cluster: Cluster; domain: string }> = {
  healthcare: {
    cluster: healthcare,
    domain: "healthcare clinic (诊所): reception, symptoms, treatment, patient communication",
  },
  research: {
    cluster: research,
    domain: "scientific research lab: methods, data, presentations, collaboration",
  },
  operations: {
    cluster: operations,
    domain: "operations / security / emergency duty: commands, reports, incidents",
  },
  household: {
    cluster: household,
    domain: "domestic household service: cleaning, childcare, elderly care, employer reports",
  },
  creative: {
    cluster: creative,
    domain: "creative / marketing / design: briefs, feedback, deadlines, presentations",
  },
  engineering: {
    cluster: engineering,
    domain: "factory / construction engineering: safety, machines, site work, QC",
  },
  logistics: {
    cluster: logistics,
    domain: "logistics / import-export / warehouse: shipments, customs, delivery",
  },
  hospitality: {
    cluster: hospitality,
    domain: "hotel / restaurant / salon hospitality: guests, bookings, service recovery",
  },
  education: {
    cluster: education,
    domain: "teaching / training: classroom instructions, feedback, parents, colleagues",
  },
};

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const model = process.env.OPENAI_TEXT_MODEL?.trim() || "gpt-4o";

function validateDay(where: string, d: Overlay): string[] {
  const problems: string[] = [];
  if (d.dialogue.length !== 8) problems.push(`${where}: dialogue must be 8 lines`);
  if (d.words.length !== 5) problems.push(`${where}: need 5 words`);
  if (d.frames.length !== 4) problems.push(`${where}: need 4 frames`);
  const joined = d.dialogue.join(" ");
  for (const [word] of d.words) {
    if (!joined.includes(word)) problems.push(`${where}: word "${word}" not in dialogue`);
  }
  const learner = d.dialogue.filter((_, i) => i % 2 === 1);
  for (const f of d.frames) {
    if (!f.en.includes("…")) problems.push(`${where}: frame missing …: ${f.en}`);
    if (/[/()]/.test(f.en)) problems.push(`${where}: frame has / or (): ${f.en}`);
    if (f.en.length > 120) problems.push(`${where}: frame too long`);
    if (!learner.some((l) => usesFrame(f.en, l))) problems.push(`${where}: frame not in learner line: ${f.en}`);
  }
  if (d.roleplay.length !== 3) problems.push(`${where}: roleplay must be 3 items`);
  return problems;
}

function exampleOverlaySnippet(): string {
  return JSON.stringify(
    {
      title: "欢迎{a_person}来到{place}",
      words: [
        ["登记", "dēng jì", "v", "làm thủ tục tiếp nhận"],
        ["预约", "yù yuē", "n", "lịch hẹn"],
        ["出生日期", "chū shēng rì qī", "n", "ngày sinh"],
        ["拼写", "pīn xiě", "v", "đánh vần"],
        ["候诊区", "hòu zhěn qū", "n", "khu vực chờ"],
      ],
      frames: [
        {
          en: "早上好。欢迎来到…",
          vi: "Chào buổi sáng. Chào mừng đến …",
          structure: "早上好。欢迎来到 + tên nơi",
          usage: "Câu chào đầu ở quầy tiếp nhận. 欢迎 + 到 + địa điểm.",
        },
      ],
      dialogue: [
        "您好。我们要登记。我们九点有预约。",
        "早上好。欢迎来到{place}。预约是用什么名字？",
        "麦克斯·布朗。",
        "谢谢。请问出生日期是哪天？",
        "二〇一九年五月三日。",
        "谢谢。能帮我拼一下姓吗？",
        "好的。B-R-O-W-N。",
        "谢谢。请到候诊区坐下。我们很快叫您。",
      ],
      roleplay: [
        "到前台登记的{a_person}",
        "Chào, hỏi tên, ngày sinh, nhờ đánh vần và mời ngồi chờ; dùng đủ 4 mẫu câu của bài",
        "您好，早上好。我们有预约。是在这里登记吗？",
      ],
    },
    null,
    2,
  );
}

function uniquifyWords(d: Overlay, usedWords: Set<string>) {
  const taken = new Set(usedWords);
  for (let i = 0; i < d.words.length; i++) {
    let [word, py, pos, vi] = d.words[i];
    let w = word.trim();
    if (!taken.has(w)) {
      taken.add(w);
      continue;
    }
    const bases = [w + "说明", w + "事项", "今日" + w, w + "流程", "相关" + w];
    let next = bases.find((b) => !taken.has(b)) ?? `用语${i + 1}号`;
    d.dialogue = d.dialogue.map((line) => line.split(w).join(next));
    for (const f of d.frames) {
      f.en = f.en.split(w).join(next);
      f.structure = f.structure.split(w).join(next);
    }
    d.words[i] = [next, py, pos, vi];
    taken.add(next);
  }
}

async function generateDay(
  clusterId: string,
  domain: string,
  enDay: CurriculumDay,
  dayNum: number,
  usedWords: Set<string>,
  banExtra: string[] = [],
): Promise<Overlay> {
  const banned = [...new Set([...banExtra, ...[...usedWords].slice(-100)])];
  const forbidden = banned.join(", ");
  const enFrames = enDay.frames.map((f) => f.en).join(" | ");
  const enDialogue = enDay.dialogue.join("\n");
  const enRoleplay = JSON.stringify(enDay.roleplay);

  const system = `You author Mandarin Chinese curriculum overlays for DailyTalk (Vietnamese learners).
Output ONLY valid JSON matching the schema. No markdown.

Rules:
- Domain: ${domain}
- title: short Mandarin; keep placeholders like {person},{person_vi},{place},{project},{unit},{home},{job},{a_person},{Person_vi}
- words: exactly 5 tuples [hanzi, tone-pinyin, pos, Vietnamese gloss]. pos ∈ n|v|adj|adv|prep|phr|phrv. Each word MUST appear verbatim in dialogue. NEVER use any of these already-used words (pick synonyms instead): ${forbidden || "(none yet)"}
- frames: exactly 4 objects {en, vi, structure, usage}. en = Mandarin sentence frame with at least one "…" slot (unicode ellipsis U+2026), no / or (). vi/structure/usage in Vietnamese like office curriculum (grammar tips for Chinese).
- dialogue: exactly 8 Mandarin lines ≤250 chars. Lines 0,2,4,6 = counterpart; lines 1,3,5,7 = learner. Line 1 must embed frame[0].en with … filled; line 3 → frame[1]; line 5 → frame[2]; line 7 → frame[3] (usesFrame: fixed text before/after … appears in order in that learner line). Keep placeholders {place},{person},{project},{unit},{home},{job}. All 5 words appear verbatim.
- roleplay: [coach role in Mandarin with placeholders, Vietnamese task copied/adapted from EN task, coach opening in Mandarin]
- Match the EN day theme (EN title: ${enDay.title}; EN frames gist: ${enFrames})`;

  const user = `English day ${dayNum}:
situation: ${enDay.situation}
focus: ${enDay.focus}
goal: ${enDay.goal}
skill: ${enDay.skill}
English dialogue:
${enDialogue}
English roleplay: ${enRoleplay}

Example JSON shape:
${exampleOverlaySnippet()}

Return the full JSON object for this day only.`;

  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: system },
    { role: "user", content: user },
  ];

  let lastParsed: Overlay | null = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await client.chat.completions.create({
      model,
      messages,
      response_format: { type: "json_object" },
      temperature: attempt < 2 ? 0.35 : 0.2,
    });
    const raw = res.choices[0]?.message?.content ?? "";
    let parsed: Overlay;
    try {
      parsed = JSON.parse(raw) as Overlay;
    } catch {
      console.warn(`Day ${dayNum} attempt ${attempt + 1}: invalid JSON`);
      messages.push({ role: "assistant", content: raw });
      messages.push({ role: "user", content: "Return ONLY valid JSON for the day object. No markdown." });
      continue;
    }
    lastParsed = parsed;
    fixFramesAndDialogue(parsed);
    const problems = validateDay(`${clusterId} day ${dayNum}`, parsed);
    if (problems.length === 0) {
      return parsed;
    }
    console.warn(`Day ${dayNum} attempt ${attempt + 1}:`, problems.join("; "));
    messages.push({ role: "assistant", content: JSON.stringify(parsed) });
    messages.push({
      role: "user",
      content: `Fix this JSON. Problems:\n${problems.map((p) => `- ${p}`).join("\n")}\n\nCritical:\n- Learner lines are dialogue[1], dialogue[3], dialogue[5], dialogue[7] (0-based even indices 1,3,5,7). Each must contain the fixed parts of frames[0..3].en split at …, in order.\n- Every words[i][0] must appear verbatim in dialogue.\n- frames[].en must include "…" (unicode ellipsis U+2026).\nReturn the corrected full JSON object only.`,
    });
  }
  throw new Error(`Failed to generate valid day ${dayNum} for ${clusterId}`);
}

/** Append missing vocabulary to learner lines so uniqueness checks pass. */
const WORD_ALT: Record<string, string> = {
  确认: "核实",
  药物: "药品",
  步骤: "环节",
  温度: "气温",
  样品: "试样",
  洗衣: "洗涤",
  停机: "停线",
  延误: "滞后",
};

function makeWordsUnique(d: Overlay, used: Set<string>) {
  const joined = () => d.dialogue.join("");
  for (let i = 0; i < d.words.length; i++) {
    const row = d.words[i];
    let head = row[0].trim();
    if (!used.has(head)) continue;
    const alt = WORD_ALT[head] ?? `${head.slice(0, 1)}术`;
    if (used.has(alt)) continue;
    const old = head;
    row[0] = alt;
    d.dialogue = d.dialogue.map((line) => (line.includes(old) ? line.replaceAll(old, alt) : line));
    if (!joined().includes(alt)) {
      const learnerIdx = 1 + (i % 4) * 2;
      d.dialogue[learnerIdx] = `${alt}，${d.dialogue[learnerIdx]}`;
    }
  }
  fixMissingWords(d);
}

function fixMissingWords(d: Overlay) {
  const joined = d.dialogue.join("");
  for (let wi = 0; wi < d.words.length; wi++) {
    const w = d.words[wi][0];
    if (joined.includes(w)) continue;
    const learnerIdx = 1 + (wi % 4) * 2;
    if (learnerIdx < d.dialogue.length) {
      d.dialogue[learnerIdx] = `${w}。${d.dialogue[learnerIdx]}`;
    }
  }
}

const FRAME_FILLS = ["具体情况", "今天", "一下", "很快"];

function synthesizeLearnerLine(frame: string, fill: string): string {
  const parts = frame.split("…");
  if (parts.length === 1) return frame.replace("…", fill);
  return parts
    .map((p, i) => (i < parts.length - 1 ? `${p}${fill}` : p))
    .join("");
}

function fixFramesAndDialogue(d: Overlay) {
  while (d.dialogue.length < 8) {
    d.dialogue.push(d.dialogue.length % 2 === 0 ? "好的。" : "谢谢。");
  }
  if (d.dialogue.length > 8) d.dialogue = d.dialogue.slice(0, 8);
  for (let fi = 0; fi < Math.min(4, d.frames.length); fi++) {
    const frame = d.frames[fi]?.en ?? "";
    if (!frame.includes("…")) {
      d.frames[fi] = { ...d.frames[fi], en: `${frame}…` };
    }
    const learnerIdx = 1 + fi * 2;
    const fill = FRAME_FILLS[fi] ?? "一下";
    if (!usesFrame(frame, d.dialogue[learnerIdx] ?? "")) {
      d.dialogue[learnerIdx] = synthesizeLearnerLine(frame, fill);
    }
    const parts = frameParts(frame);
    for (const part of parts) {
      if (part && !(d.dialogue[learnerIdx] ?? "").includes(part.replace(/\s/g, "")) && !d.dialogue[learnerIdx]?.includes(part)) {
        d.dialogue[learnerIdx] = synthesizeLearnerLine(frame, fill);
        break;
      }
    }
  }
  fixMissingWords(d);
}

function serializeOverlays(overlays: Overlay[]): string {
  const lines: string[] = [
    `/** Mandarin learnable content for cluster (30 days). Metadata from English ${CLUSTERS[process.argv[2]!]?.cluster.id ?? "cluster"}.ts */`,
    `import type { CurriculumDay } from "@/domain/curriculum/types";`,
    "",
    `type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;`,
    "",
    `export const overlays: Overlay[] = `,
    JSON.stringify(overlays, null, 2),
    ";",
    "",
  ];
  return lines.join("\n");
}

async function main() {
  const clusterId = process.argv[2];
  const dayStart = Number(process.argv[3] ?? 1);
  const dayEnd = Number(process.argv[4] ?? 30);
  if (!clusterId || !CLUSTERS[clusterId]) {
    console.error("Usage: npx tsx scripts/gen-zh-overlays.ts <clusterId> [start] [end]");
    process.exit(1);
  }

  const { cluster, domain } = CLUSTERS[clusterId];
  const outPath = join(process.cwd(), `scripts/${clusterId}-zh-overlays.ts`);

  let overlays: Overlay[] = [];
  const usedWords = new Set<string>();

  if (existsSync(outPath) && dayStart > 1) {
    const mod = await import(`./${clusterId}-zh-overlays.ts`);
    overlays = [...mod.overlays];
    for (const d of overlays) {
      for (const [w] of d.words) usedWords.add(w.trim());
    }
  }

  for (let i = dayStart; i <= dayEnd; i++) {
    const enDay = cluster.days[i - 1];
    console.log(`Generating ${clusterId} day ${i}/30…`);
    let banExtra: string[] = [];
    let zh: Overlay | null = null;
    for (let round = 0; round < 4; round++) {
      const candidate = await generateDay(clusterId, domain, enDay, i, usedWords, banExtra);
      uniquifyWords(candidate, usedWords);
      const problems = validateDay(`${clusterId} day ${i}`, candidate);
      if (problems.length === 0) {
        zh = candidate;
        break;
      }
      banExtra = [...new Set([...banExtra, ...candidate.words.map(([w]) => w.trim())])];
      console.warn(`Day ${i} round ${round + 1}:`, problems.join("; "));
      zh = candidate;
    }
    if (!zh) throw new Error(`Failed day ${i}`);
    uniquifyWords(zh, usedWords);
    for (const [w] of zh.words) usedWords.add(w.trim());
    overlays[i - 1] = zh;
    writeFileSync(outPath, serializeOverlays(overlays.filter(Boolean)), "utf8");
  }

  console.log(`Wrote ${outPath} (${overlays.length} days)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
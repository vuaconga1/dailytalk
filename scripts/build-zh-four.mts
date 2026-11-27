/**
 * Builds zh/creative|engineering|logistics|hospitality.ts from EN clusters + overlay JSON.
 * Run: npx tsx scripts/build-zh-four.mts
 */
import fs from "node:fs";
import path from "node:path";
import { creative } from "../src/data/curriculum/creative.ts";
import { engineering } from "../src/data/curriculum/engineering.ts";
import { logistics } from "../src/data/curriculum/logistics.ts";
import { hospitality } from "../src/data/curriculum/hospitality.ts";
import type { Cluster, CurriculumDay, Frame } from "../src/domain/curriculum/types";

type OverlayDay = {
  title: string;
  words: CurriculumDay["words"];
  frames: Frame[];
  dialogue: string[];
  roleplay: CurriculumDay["roleplay"];
};

type OverlayFile = {
  exportName: string;
  people: Cluster["people"];
  vars: Cluster["vars"];
  days: OverlayDay[];
};

const CLUSTER_SRC: Record<string, Cluster> = {
  creative,
  engineering,
  logistics,
  hospitality,
};

const HEADERS: Record<string, { exportName: string; people: Cluster["people"]; vars: Cluster["vars"] }> = {
  creative: {
    exportName: "creativeZh",
    people: {
      customers: ["客户", "khách hàng"],
      partners: ["合作伙伴", "đối tác"],
      managers: ["经理", "quản lý"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { work: "设计" },
  },
  engineering: {
    exportName: "engineeringZh",
    people: {
      customers: ["客户", "khách hàng"],
      partners: ["合作伙伴", "nhà cung cấp"],
      managers: ["经理", "cấp trên"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { site: "工厂", equipment: "机器" },
  },
  logistics: {
    exportName: "logisticsZh",
    people: {
      customers: ["客户", "khách hàng"],
      partners: ["合作伙伴", "đại lý vận chuyển"],
      managers: ["经理", "quản lý"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { cargo: "货物" },
  },
  hospitality: {
    exportName: "hospitalityZh",
    people: {
      customers: ["客户", "khách"],
      partners: ["合作伙伴", "đối tác"],
      managers: ["经理", "quản lý"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { place: "酒店", service: "房间" },
  },
};

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function formatWords(words: OverlayDay["words"]): string {
  return words.map((w) => `        ["${esc(w[0])}", "${esc(w[1])}", "${w[2]}", "${esc(w[3])}"]`).join(",\n");
}

function formatFrames(frames: Frame[]): string {
  return frames
    .map(
      (f) => `        {
          en: "${esc(f.en)}",
          vi: "${esc(f.vi)}",
          structure: "${esc(f.structure)}",
          usage: "${esc(f.usage)}",
        }`,
    )
    .join(",\n");
}

function formatLines(lines: string[], key: string): string {
  return lines.map((l) => `        ${key}: "${esc(l)}",`).join("\n").replace(/,$/, "");
}

function buildCluster(id: string, overlay: OverlayFile): string {
  const en = CLUSTER_SRC[id];
  const header = HEADERS[id];
  if (overlay.days.length !== 30) throw new Error(`${id}: overlay has ${overlay.days.length} days, need 30`);
  const dayBlocks = en.days.map((enDay, i) => {
    const zh = overlay.days[i];
    return `    {
      title: "${esc(zh.title)}",
      situation: "${esc(enDay.situation)}",
      skill: "${enDay.skill}",
      focus: "${esc(enDay.focus)}",
      goal: "${esc(enDay.goal)}",
      with: ${JSON.stringify(enDay.with)},
      words: [
${formatWords(zh.words)}
      ],
      frames: [
${formatFrames(zh.frames)}
      ],
      dialogue: [
${zh.dialogue.map((l) => `        "${esc(l)}",`).join("\n")}
      ],
      roleplay: [
        "${esc(zh.roleplay[0])}",
        "${esc(zh.roleplay[1])}",
        "${esc(zh.roleplay[2])}",
      ],
    }`;
  });

  return `import type { Cluster } from "@/domain/curriculum/types";

export const ${header.exportName}: Cluster = {
  id: "${id}",
  label: "${esc(en.label)}",
  summary: "${esc(en.summary)}",
  people: {
    customers: ["${esc(header.people.customers![0])}", "${esc(header.people.customers![1])}"],
    partners: ["${esc(header.people.partners![0])}", "${esc(header.people.partners![1])}"],
    managers: ["${esc(header.people.managers![0])}", "${esc(header.people.managers![1])}"],
    colleagues: ["${esc(header.people.colleagues![0])}", "${esc(header.people.colleagues![1])}"],
  },
  vars: ${JSON.stringify(header.vars)},
  days: [
${dayBlocks.join(",\n")}
  ],
};
`;
}

function main() {
  const dir = path.join("scripts", "zh-overlay");
  for (const id of ["creative", "engineering", "logistics", "hospitality"]) {
    const overlayPath = path.join(dir, `${id}.json`);
    const overlay = JSON.parse(fs.readFileSync(overlayPath, "utf8")) as OverlayFile;
    const out = buildCluster(id, overlay);
    const outPath = path.join("src", "data", "curriculum", "zh", `${id}.ts`);
    fs.writeFileSync(outPath, out, "utf8");
    console.log(`Wrote ${outPath} (${overlay.days.length} days)`);
  }
}

main();
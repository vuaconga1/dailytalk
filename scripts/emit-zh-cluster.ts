/**
 * Assembles src/data/curriculum/zh/{id}.ts from English cluster + Mandarin overlays.
 * Usage: npx tsx scripts/emit-zh-cluster.ts healthcare
 */
import { writeFileSync } from "fs";
import { join } from "path";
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

const CONFIG: Record<
  string,
  {
    en: Cluster;
    overlays: Overlay[];
    exportName: string;
    people: Cluster["people"];
    vars: Cluster["vars"];
  }
> = {
  healthcare: {
    en: healthcare,
    overlays: healthcareOverlays,
    exportName: "healthcareZh",
    people: {
      customers: ["病人", "bệnh nhân"],
      partners: ["家属", "người nhà bệnh nhân"],
      managers: ["科主任", "trưởng khoa"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { place: "诊所" },
  },
  research: {
    en: research,
    overlays: researchOverlays,
    exportName: "researchZh",
    people: {
      customers: ["客户", "khách hàng"],
      partners: ["研究伙伴", "đối tác nghiên cứu"],
      managers: ["课题组长", "trưởng nhóm nghiên cứu"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { project: "研究" },
  },
  operations: {
    en: operations,
    overlays: operationsOverlays,
    exportName: "operationsZh",
    people: {
      customers: ["群众", "người dân"],
      partners: ["配合单位", "đơn vị phối hợp"],
      managers: ["主管", "cấp trên"],
      colleagues: ["队友", "đồng đội"],
    },
    vars: { unit: "团队" },
  },
  household: {
    en: household,
    overlays: householdOverlays,
    exportName: "householdZh",
    people: {
      customers: ["雇主", "chủ nhà"],
      partners: ["家人", "người trong gia đình"],
      managers: ["公司经理", "quản lý công ty dịch vụ"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { home: "房子" },
  },
};

const id = process.argv[2];
if (!id || !CONFIG[id]) {
  console.error("Usage: npx tsx scripts/emit-zh-cluster.ts <healthcare|research|operations|household>");
  process.exit(1);
}

const { en, overlays, exportName, people, vars } = CONFIG[id];
if (overlays.length !== 30) {
  throw new Error(`${id}: expected 30 overlays, got ${overlays.length}`);
}
if (en.days.length !== 30) {
  throw new Error(`${id}: English cluster has ${en.days.length} days`);
}

const days = en.days.map((enDay, i) => {
  const zh = overlays[i];
  return {
    title: zh.title,
    situation: enDay.situation,
    skill: enDay.skill,
    focus: enDay.focus,
    goal: enDay.goal,
    with: enDay.with,
    words: zh.words,
    frames: zh.frames,
    dialogue: zh.dialogue,
    roleplay: zh.roleplay,
  };
});

const cluster = {
  id: en.id,
  label: en.label,
  summary: en.summary,
  people,
  vars,
  days,
};

const body = JSON.stringify(cluster, null, 2)
  .replace(/"([^"]+)":/g, "$1:")
  .replace(/"/g, '"');

const out = `import type { Cluster } from "@/domain/curriculum/types";

export const ${exportName}: Cluster = ${body};
`;

const path = join(process.cwd(), `src/data/curriculum/zh/${id}.ts`);
writeFileSync(path, out, "utf8");
console.log(`Wrote ${path} (${days.length} days)`);
/**
 * Assembles src/data/curriculum/zh/{id}.ts from English cluster + Mandarin overlays.
 * Usage: npx tsx scripts/emit-zh-generic.ts healthcare
 */
import { writeFileSync, existsSync } from "fs";
import { join } from "path";
import type { Cluster, CurriculumDay } from "../src/domain/curriculum/types";
import { healthcare } from "../src/data/curriculum/healthcare";
import { research } from "../src/data/curriculum/research";
import { operations } from "../src/data/curriculum/operations";
import { household } from "../src/data/curriculum/household";
import { creative } from "../src/data/curriculum/creative";
import { engineering } from "../src/data/curriculum/engineering";
import { logistics } from "../src/data/curriculum/logistics";
import { hospitality } from "../src/data/curriculum/hospitality";
import { education } from "../src/data/curriculum/education";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

const HEADERS: Record<
  string,
  {
    en: Cluster;
    exportName: string;
    people: Cluster["people"];
    vars: Cluster["vars"];
    studentSlots?: boolean;
  }
> = {
  healthcare: {
    en: healthcare,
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
    exportName: "householdZh",
    people: {
      customers: ["雇主", "chủ nhà"],
      partners: ["家人", "người trong gia đình"],
      managers: ["公司经理", "quản lý công ty dịch vụ"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { home: "房子" },
  },
  creative: {
    en: creative,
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
    en: engineering,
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
    en: logistics,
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
    en: hospitality,
    exportName: "hospitalityZh",
    people: {
      customers: ["客户", "khách"],
      partners: ["合作伙伴", "đối tác"],
      managers: ["经理", "quản lý"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { place: "酒店", service: "房间" },
  },
  education: {
    en: education,
    exportName: "educationZh",
    people: {
      customers: ["学员", "học viên"],
      partners: ["家长", "phụ huynh"],
      managers: ["教学主管", "quản lý học thuật"],
      colleagues: ["同事", "đồng nghiệp"],
    },
    vars: { class: "课" },
    studentSlots: true,
  },
};

function printDay(d: CurriculumDay, indent: string): string {
  const w = (s: string) => JSON.stringify(s);
  const lines: string[] = [];
  lines.push(`${indent}{`);
  lines.push(`${indent}  title: ${w(d.title)},`);
  lines.push(`${indent}  situation: ${w(d.situation)},`);
  lines.push(`${indent}  skill: ${w(d.skill)},`);
  lines.push(`${indent}  focus: ${w(d.focus)},`);
  lines.push(`${indent}  goal: ${w(d.goal)},`);
  lines.push(`${indent}  with: ${JSON.stringify(d.with)},`);
  lines.push(`${indent}  words: [`);
  for (const row of d.words) lines.push(`${indent}    [${row.map(w).join(", ")}],`);
  lines.push(`${indent}  ],`);
  lines.push(`${indent}  frames: [`);
  for (const f of d.frames) {
    lines.push(`${indent}    {`);
    lines.push(`${indent}      en: ${w(f.en)},`);
    lines.push(`${indent}      vi: ${w(f.vi)},`);
    lines.push(`${indent}      structure: ${w(f.structure)},`);
    lines.push(`${indent}      usage: ${w(f.usage)},`);
    lines.push(`${indent}    },`);
  }
  lines.push(`${indent}  ],`);
  lines.push(`${indent}  dialogue: [`);
  for (const line of d.dialogue) lines.push(`${indent}    ${w(line)},`);
  lines.push(`${indent}  ],`);
  lines.push(`${indent}  roleplay: [${d.roleplay.map(w).join(", ")}],`);
  lines.push(`${indent}},`);
  return lines.join("\n");
}

async function main() {
  const id = process.argv[2];
  if (!id || !HEADERS[id]) {
    console.error("Usage: npx tsx scripts/emit-zh-generic.ts <" + Object.keys(HEADERS).join("|") + ">");
    process.exit(1);
  }
  const cfg = HEADERS[id];
  const overlayPath = join(process.cwd(), `scripts/${id}-zh-overlays.ts`);
  if (!existsSync(overlayPath)) throw new Error(`Missing ${overlayPath}`);
  const mod = await import(`./${id}-zh-overlays.ts`);
  const overlays = mod.overlays as Overlay[];
  if (overlays.length !== 30) throw new Error(`${id}: expected 30 overlays, got ${overlays.length}`);

  const days = cfg.en.days.map((enDay, i) => ({
    title: overlays[i].title,
    situation: enDay.situation,
    skill: enDay.skill,
    focus: enDay.focus,
    goal: enDay.goal,
    with: enDay.with,
    words: overlays[i].words,
    frames: overlays[i].frames,
    dialogue: overlays[i].dialogue,
    roleplay: overlays[i].roleplay,
  }));

  const imports = [`import type { Cluster } from "@/domain/curriculum/types";`];
  let slotsBlock = "";
  if (cfg.studentSlots) {
    imports.push(`import { educationStudentSlots } from "./teach/education-slots";`);
    slotsBlock = `\n  studentSlots: educationStudentSlots,`;
  }

  const out = `${imports.join("\n")}

export const ${cfg.exportName}: Cluster = {
  id: ${JSON.stringify(cfg.en.id)},
  label: ${JSON.stringify(cfg.en.label)},
  summary: ${JSON.stringify(cfg.en.summary)},
  people: {
    customers: ${JSON.stringify(cfg.people.customers)},
    partners: ${JSON.stringify(cfg.people.partners)},
    managers: ${JSON.stringify(cfg.people.managers)},
    colleagues: ${JSON.stringify(cfg.people.colleagues)},
  },
  vars: ${JSON.stringify(cfg.vars)},
  days: [
${days.map((d) => printDay(d, "    ")).join("\n")}${slotsBlock}
  ],
};
`;

  const path = join(process.cwd(), `src/data/curriculum/zh/${id}.ts`);
  writeFileSync(path, out.replace(",\n  ],\n  studentSlots", ",\n  ],\n  studentSlots").replace(/days: \[([\s\S]*),\n  studentSlots/, (m) => m), "utf8");
  // Fix studentSlots placement if needed
  if (cfg.studentSlots) {
    const fixed = out
      .replace(/days: \[/, "days: [")
      .replace(/\n  \],\n};\n$/, ",\n  ],\n  studentSlots: educationStudentSlots,\n};\n")
      .replace(",\n  ],\n  studentSlots: educationStudentSlots,\n  studentSlots: educationStudentSlots,\n};", ",\n  ],\n  studentSlots: educationStudentSlots,\n};");
    // cleaner rewrite:
    const clean = `${imports.join("\n")}

export const ${cfg.exportName}: Cluster = {
  id: ${JSON.stringify(cfg.en.id)},
  label: ${JSON.stringify(cfg.en.label)},
  summary: ${JSON.stringify(cfg.en.summary)},
  people: {
    customers: ${JSON.stringify(cfg.people.customers)},
    partners: ${JSON.stringify(cfg.people.partners)},
    managers: ${JSON.stringify(cfg.people.managers)},
    colleagues: ${JSON.stringify(cfg.people.colleagues)},
  },
  vars: ${JSON.stringify(cfg.vars)},
  days: [
${days.map((d) => printDay(d, "    ")).join("\n")}
  ],
  studentSlots: educationStudentSlots,
};
`;
    writeFileSync(path, clean, "utf8");
  } else {
    const clean = `${imports.join("\n")}

export const ${cfg.exportName}: Cluster = {
  id: ${JSON.stringify(cfg.en.id)},
  label: ${JSON.stringify(cfg.en.label)},
  summary: ${JSON.stringify(cfg.en.summary)},
  people: {
    customers: ${JSON.stringify(cfg.people.customers)},
    partners: ${JSON.stringify(cfg.people.partners)},
    managers: ${JSON.stringify(cfg.people.managers)},
    colleagues: ${JSON.stringify(cfg.people.colleagues)},
  },
  vars: ${JSON.stringify(cfg.vars)},
  days: [
${days.map((d) => printDay(d, "    ")).join("\n")}
  ],
};
`;
    writeFileSync(path, clean, "utf8");
  }
  console.log(`Wrote ${path} (${days.length} days)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

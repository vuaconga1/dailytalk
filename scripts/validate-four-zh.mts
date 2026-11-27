import { usesFrame } from "../src/domain/frames.ts";
import { creativeZh } from "../src/data/curriculum/zh/creative.ts";
import { engineeringZh } from "../src/data/curriculum/zh/engineering.ts";
import { logisticsZh } from "../src/data/curriculum/zh/logistics.ts";
import { hospitalityZh } from "../src/data/curriculum/zh/hospitality.ts";

const clusters = [
  ["creative", creativeZh],
  ["engineering", engineeringZh],
  ["logistics", logisticsZh],
  ["hospitality", hospitalityZh],
] as const;

let total = 0;
for (const [id, c] of clusters) {
  const probs: string[] = [];
  if (c.days.length !== 30) probs.push(`days ${c.days.length}`);
  const seen = new Map<string, number>();
  c.days.forEach((d, i) => {
    const learner = d.dialogue.filter((_, j) => j % 2 === 1);
    for (const f of d.frames) {
      if (!f.en.includes("…") || /[/()]/.test(f.en)) probs.push(`d${i + 1} frame: ${f.en}`);
      if (!learner.some((l) => usesFrame(f.en, l))) probs.push(`d${i + 1} unused: ${f.en}`);
    }
    const j = d.dialogue.join("");
    for (const [w] of d.words) {
      if (!j.includes(w)) probs.push(`d${i + 1} missing word: ${w}`);
      const k = w.toLowerCase();
      if (seen.has(k)) probs.push(`dup ${w} on d${seen.get(k)} and d${i + 1}`);
      else seen.set(k, i + 1);
    }
  });
  total += probs.length;
  console.log(`${id}: ${c.days.length} days, ${probs.length} problem(s)`);
  for (const p of probs.slice(0, 15)) console.log(`  ${p}`);
}
process.exit(total ? 1 : 0);
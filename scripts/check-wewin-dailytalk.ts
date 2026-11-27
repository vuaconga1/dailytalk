/**
 * Validates WeWIN DailyTalk lesson pack (120 lessons).
 *   npx tsx scripts/check-wewin-dailytalk.ts
 */
import { wewinLessons, wewinModules } from "../src/data/wewin-dailytalk";

const issues: string[] = [];

if (wewinLessons.length !== 120) issues.push(`expected 120 lessons, got ${wewinLessons.length}`);
if (wewinModules.length !== 8) issues.push(`expected 8 modules, got ${wewinModules.length}`);

for (const mod of wewinModules) {
  if (mod.lessons.length !== 15) issues.push(`${mod.id}: expected 15 lessons, got ${mod.lessons.length}`);
}

for (const les of wewinLessons) {
  if (les.patterns.length !== 3) issues.push(`${les.id}: patterns=${les.patterns.length}`);
  if (les.vocabulary.length !== 8) issues.push(`${les.id}: vocabulary=${les.vocabulary.length}`);
  if (les.dialogue.length < 4) issues.push(`${les.id}: dialogue=${les.dialogue.length}`);
  if (les.speakers.length < 2) issues.push(`${les.id}: speakers=${les.speakers.length}`);

  const vocabLower = new Set(les.vocabulary.map((v) => v.en.toLowerCase()));
  for (const turn of les.dialogue) {
    if (!les.speakers.some((s) => s.id === turn.speakerId)) {
      issues.push(`${les.id}: unknown speaker ${turn.speakerId}`);
    }
    for (const b of turn.bold) {
      if (!vocabLower.has(b.toLowerCase())) {
        issues.push(`${les.id}: bold ${JSON.stringify(b)} not in vocabulary`);
      }
      if (!turn.text.toLowerCase().includes(b.toLowerCase())) {
        issues.push(`${les.id}: bold ${JSON.stringify(b)} missing from line`);
      }
    }
  }
}

if (issues.length) {
  console.error(`${issues.length} issues:`);
  for (const x of issues.slice(0, 50)) console.error(" -", x);
  process.exit(1);
}

console.log(`OK: ${wewinLessons.length} lessons across ${wewinModules.length} modules.`);

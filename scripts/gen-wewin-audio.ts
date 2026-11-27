/**
 * Pre-generates shared WeWIN DailyTalk dialogue audio (OpenAI TTS or Kokoro).
 * Clips are stored in AudioClip (+ R2 when configured) and reused by every learner.
 * Already-cached keys are skipped — safe to re-run.
 *
 *   npm run audio:gen:wewin
 *   npm run audio:gen:wewin -- --module=school
 *   npm run audio:gen:wewin -- --dry-run
 *   npm run audio:gen:wewin -- --limit=12
 */
import "dotenv/config";
import { wewinLessons } from "../src/data/wewin-dailytalk";
import { canGenerateSpeech, ttsConfig } from "../src/server/ai/config";
import { prisma } from "../src/server/db";
import { cachedSpeech, wewinLineAudio } from "../src/server/learning/audio";

function argValue(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.slice(name.length + 3);
}

async function main() {
  if (!canGenerateSpeech) {
    throw new Error(
      "Chưa bật TTS. Đặt OPENAI_TTS_MODEL=tts-1 (OpenAI) hoặc TTS_BASE_URL + TTS_MODEL (Kokoro).",
    );
  }

  const staff = await prisma.user.findFirst({ where: { role: "ADMIN" }, select: { id: true } });
  if (!staff) throw new Error("Chưa có tài khoản admin (npm run seed:admin).");

  const moduleFilter = argValue("module");
  const limit = Number(argValue("limit") || "0") || 0;
  const dryRun = process.argv.includes("--dry-run");

  let lessons = wewinLessons;
  if (moduleFilter) {
    lessons = lessons.filter((l) => l.moduleId === moduleFilter);
    if (!lessons.length) throw new Error(`Không có bài nào trong module "${moduleFilter}".`);
  }

  type Clip = { key: string; text: string; voice: string; sample: string };
  const clips = new Map<string, Clip>();
  for (const lesson of lessons) {
    for (let i = 0; i < lesson.dialogue.length; i++) {
      const { key, text, voice } = wewinLineAudio(lesson, i);
      if (!text) continue;
      if (!clips.has(key)) {
        clips.set(key, { key, text, voice, sample: `${lesson.id}#${i}` });
      }
    }
  }

  const keys = [...clips.keys()];
  const have = new Set(
    (await prisma.audioClip.findMany({ where: { key: { in: keys } }, select: { key: true } })).map((c) => c.key),
  );
  let todo = [...clips.values()].filter((c) => !have.has(c.key));
  if (limit > 0) todo = todo.slice(0, limit);

  const chars = todo.reduce((n, c) => n + c.text.length, 0);
  const estUsd = (chars / 1_000_000) * 15;
  console.log(
    `${ttsConfig.model}: ${lessons.length} bài, ${clips.size} clip unique, đã có ${have.size}, cần tạo ${todo.length}` +
      (todo.length ? ` (~${chars} ký tự, ước ~$${estUsd.toFixed(2)} nếu OpenAI tts-1)` : "") +
      (dryRun ? " [dry-run]" : ""),
  );

  if (dryRun || todo.length === 0) {
    if (!dryRun) console.log("Không còn clip nào cần tạo.");
    process.exitCode = 0;
    return;
  }

  console.log(`Bắt đầu tạo ${todo.length} clip (đừng tắt terminal)…`);
  let done = 0;
  let failed = 0;
  for (const clip of todo) {
    const n = done + failed + 1;
    process.stdout.write(`\r[${n}/${todo.length}] ${clip.sample} (${clip.voice})…          `);
    try {
      await cachedSpeech({
        key: clip.key,
        text: clip.text,
        voice: clip.voice,
        userId: staff.id,
        kind: "shared_audio",
        shared: true,
        reserve: false,
      });
      done++;
    } catch (error) {
      failed++;
      process.stdout.write("\n");
      console.error(`✗ [${clip.sample}] "${clip.text.slice(0, 50)}": ${(error as Error).message}`);
    }
    if (n % 20 === 0 || n === todo.length) {
      process.stdout.write("\n");
      console.log(`${n}/${todo.length} (ok ${done}, fail ${failed})`);
    }
  }
  console.log(`Xong: ${done} clip mới, ${failed} lỗi. Học viên sau này nghe lại từ cache — không gọi TTS nữa.`);
  process.exitCode = failed ? 1 : 0;
}


main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

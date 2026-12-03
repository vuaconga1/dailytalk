/**
 * Verification tests for Chinese & English Shadowing domain logic (transcript, cues, scoring, pinyin).
 *
 *   npx tsx --conditions=react-server scripts/test-shadowing-zh.ts
 */
import "dotenv/config";
import assert from "node:assert/strict";
import { buildCues, displayWords, estimateWords, validateCues } from "../src/domain/shadowing/cues";
import { gradeShadowing, gradeText, pickClosestAlternatives, tokenize } from "../src/domain/shadowing/scoring";
import { transcriptLines, wordCount } from "../src/domain/shadowing/transcript";
import { matchAnnotations, normalizeShadowingLanguage } from "../src/domain/shadowing/types";
import { prisma } from "../src/server/db";
import { sentencePinyin } from "../src/server/shadowing/pinyin";
import { getPublishedExercise, listCatalog, toPublicExercise } from "../src/server/shadowing/store";
import { captionTranscript, subtitleWords } from "../src/server/shadowing/youtube";

let failed = 0;
async function check(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    console.log(`✓ ${name}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${name}`);
    console.error(err);
  }
}

async function main() {

await check("normalizeShadowingLanguage defaults safely to en", () => {
  assert.equal(normalizeShadowingLanguage("zh"), "zh");
  assert.equal(normalizeShadowingLanguage("en"), "en");
  assert.equal(normalizeShadowingLanguage("fr"), "en");
  assert.equal(normalizeShadowingLanguage(undefined), "en");
});

await check("transcriptLines splits Chinese punctuation while keeping EN abbreviations intact", () => {
  const zh = transcriptLines("又要涨工资？我今天必须死是吗！真的吗……\n谢谢。");
  assert.deepEqual(
    zh.map((l) => l.text),
    ["又要涨工资？", "我今天必须死是吗！", "真的吗……", "谢谢。"],
  );
  const en = transcriptLines("Dr. Smith said e.g. hello! How are you?");
  assert.deepEqual(
    en.map((l) => l.text),
    ["Dr. Smith said e.g. hello!", "How are you?"],
  );
});

await check("displayWords and wordCount handle Chinese without standalone punctuation tokens", () => {
  const words = displayWords("又要涨工资？我今天500年！");
  assert.ok(words.length >= 5);
  assert.ok(!words.some((w) => /^[？！，。]$/.test(w)), `Unexpected standalone punct in ${JSON.stringify(words)}`);
  assert.equal(words[words.length - 1].endsWith("！"), true);
  assert.equal(wordCount("又要涨工资？我今天500年！", "zh"), words.length);
  assert.equal(wordCount("Hello Dr. Smith!", "en"), 3);
});

await check("sentencePinyin generates tone-marked pinyin with consecutive non-Zh tokens", () => {
  const py = sentencePinyin("又要涨工资？我今天500年rap！");
  assert.ok(py.includes("zhǎng"));
  assert.ok(py.includes("500"));
  assert.ok(py.includes("rap！"));
  assert.ok(!py.includes("5 0 0"));
  assert.ok(!py.includes("r a p"));
});

await check("buildCues aligns Chinese transcript against character-level Whisper words and validates", () => {
  const transcript = "吹呀吹 我的椒\n哎呦 有条蛇";
  const captionWords = [
    { w: "吹", s: 0, e: 0.6 },
    { w: "呀", s: 0.6, e: 0.8 },
    { w: "吹", s: 0.8, e: 0.92 },
    { w: "我", s: 0.92, e: 1.18 },
    { w: "的", s: 1.18, e: 1.42 },
    { w: "椒", s: 1.42, e: 1.5 },
    { w: "哎", s: 1.82, e: 2.18, sp: 1 as const },
    { w: "呦", s: 2.18, e: 2.54 },
    { w: "有", s: 2.6, e: 2.96 },
    { w: "条", s: 2.96, e: 3.12 },
    { w: "蛇", s: 3.12, e: 3.4 },
  ];
  const cues = buildCues(transcript, captionWords, "pqNnH9YvQ5s", "whisper");
  assert.ok(cues);
  assert.equal(cues.aligner, "whisper");
  assert.equal(cues.lines.length, 2);
  assert.ok(cues.lines[0].start < cues.lines[0].end);
  assert.ok(cues.lines[1].start >= cues.lines[0].end - 0.01);
  const validated = validateCues(cues, transcript, "pqNnH9YvQ5s");
  assert.ok(validated);
  assert.equal(validated.length, 2);
});

await check("buildCues also works for segment-level CJK SRT captions", () => {
  const srt = "1\n00:00:00,000 --> 00:00:02,000\n又要涨工资？\n\n2\n00:00:02,500 --> 00:00:04,500\n我今天必须死是吗！\n";
  const words = subtitleWords(srt, "zh");
  const transcript = captionTranscript(words, "zh");
  assert.equal(transcript, "又要涨工资？\n我今天必须死是吗！");
  const cues = buildCues(transcript, words, "test-srt", "youtube-captions");
  assert.ok(cues);
  assert.equal(cues.lines.length, 2);
});

await check("scoring zh disables EN spellOutNumbers/homophones and grades accurately", () => {
  const tokens = tokenize("500年以后！", "zh");
  assert.equal(tokens[0].norm, "500");
  const perfect = gradeText("又要涨工资？", "又要涨工资", "zh");
  assert.equal(perfect.score, 100);
  const mismatch = gradeShadowing("我们要去公司", "我们要去工资", "zh");
  assert.ok(mismatch.score < 100 && mismatch.substitutionCount === 1);
  assert.equal(mismatch.errorSummary.incorrect[0]?.expected, "公司");
  assert.equal(mismatch.errorSummary.incorrect[0]?.actual, "工资");

  const picked = pickClosestAlternatives("又要涨工资", [["有要张工资", "又要涨工资"]], "zh");
  assert.equal(picked, "又要涨工资");
});

await check("EN regression checks (homophones, numbers, annotations)", () => {
  const en = gradeShadowing("We need two apples at 12.", "We need to apples at twelve.", "en");
  assert.equal(en.score, 100);
  const ann = matchAnnotations({ version: 1, lines: [{ text: "又要涨工资？", ipa: "yòu yào zhǎng gōng zī？" }] }, "又要涨工资？");
  assert.equal(ann?.[0]?.ipa, "yòu yào zhǎng gōng zī？");
  const est = estimateWords("你好，世界！", 0, 2);
  assert.ok(est.length >= 2);
});

await check("DB: 30 Chinese + EN catalog items validate cleanly with cues and Pinyin/IPA", async () => {
  const [en, zh] = await Promise.all([listCatalog("en"), listCatalog("zh")]);
  assert.ok(en.length >= 1, "Expected published EN catalog items");
  assert.equal(zh.length, 30, "Expected exactly 30 published ZH catalog items");
  assert.ok(en.every((i) => i.language === "en"));
  assert.ok(zh.every((i) => i.language === "zh"));

  const expectedIds = [
    "sQ_fCWeQ83s", "mrysNO4O8yE", "0Ocex8SeUME", "PSr4gJdCZzE", "TABECQY_nG0",
    "pqNnH9YvQ5s", "9acGburb3bY", "8FHEyv-xFQk", "bhmXafjbmHs", "MrSACk1QbsQ",
    "0eOpuco1z6E", "kaEHfaqOITc", "d5w-EGkJQAM",
    "TdbQNH34u3c", "YgMbcpshil8", "YZAr3Kt_qgI", "3Cw3DdBXqSM", "44Qs40RWw2U",
    "sUp8U7Vfggo", "5F_GjMFkM5Q", "N5pLsLup0mM", "JexJ3_Yazyg", "8xk2ciiyjPs",
    "rNB0A2SytkI", "sby6j7INhzY", "k539gYe8PNQ", "d88m-ouauJY", "a5v9pjuX15w",
    "Qgiw8X-w6ck", "5dy6g9mXdl8",
  ];
  assert.deepEqual(zh.map((i) => i.youtubeId), expectedIds);

  for (const item of zh) {
    assert.ok(item.slug.length <= 80, `Slug too long: ${item.slug}`);
    const row = await getPublishedExercise(item.slug);
    assert.ok(row, `getPublishedExercise failed for ${item.slug}`);
    const pub = toPublicExercise(row);
    assert.equal(pub.language, "zh");
    assert.ok(pub.cues && pub.cues.length > 0, `Missing cues for ${item.youtubeId}`);
    assert.ok(pub.annotations && pub.annotations.length === pub.cues.length, `Annotations mismatch for ${item.youtubeId}`);
    assert.ok(pub.annotations.some((a) => Boolean(a.ipa)), `Missing pinyin for ${item.youtubeId}`);
    const firstLine = pub.transcript.split("\n")[0];
    console.log(`  [${item.youtubeId}] lines=${pub.cues.length} | "${firstLine}" -> "${pub.annotations[0]?.ipa}"`);
    const selfGrade = gradeShadowing(pub.transcript, pub.transcript, "zh");
    assert.equal(selfGrade.score, 100);
  }
});

if (failed) {
  console.error(`\nFAILED: ${failed} check(s)`);
  process.exitCode = 1;
} else {
  console.log("\nOK: all Chinese & English shadowing checks passed");
}
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

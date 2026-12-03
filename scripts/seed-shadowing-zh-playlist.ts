/**
 * Seeds the 30 Chinese shadowing exercises from YouTube playlist PL9LGi3bITWAZq57-7-vDO_1CTNqJjZ5M6.
 *
 * Requirements for fresh transcription:
 *   - Node 20+, yt-dlp on PATH (audio download without ffmpeg via `ba[ext=m4a]/ba`)
 *   - OPENAI_API_KEY + DATABASE_URL in .env
 *
 * Usage:
 *   npx tsx --conditions=react-server scripts/seed-shadowing-zh-playlist.ts
 *   npx tsx --conditions=react-server scripts/seed-shadowing-zh-playlist.ts --offline   # reuse scripts/shadowing-zh-seed-bundle.json
 *   npx tsx --conditions=react-server scripts/seed-shadowing-zh-playlist.ts --refresh   # re-run Whisper even if cached in bundle
 */
import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { validateCues, type CaptionWord, type StoredCues } from "../src/domain/shadowing/cues";
import { transcriptLines } from "../src/domain/shadowing/transcript";
import { RECORD_SECONDS } from "../src/domain/shadowing/types";
import type { Prisma } from "../src/generated/prisma/client";
import { prisma } from "../src/server/db";
import { deriveContent, uniqueSlug } from "../src/server/shadowing/store";
import { captionTranscript, fetchYoutubeVideo } from "../src/server/shadowing/youtube";
import { transcribeYoutubeAudio } from "../src/server/shadowing/youtube-whisper";

const PLAYLIST_IDS = [
  "sQ_fCWeQ83s",
  "mrysNO4O8yE",
  "0Ocex8SeUME",
  "PSr4gJdCZzE",
  "TABECQY_nG0",
  "pqNnH9YvQ5s",
  "9acGburb3bY",
  "8FHEyv-xFQk",
  "bhmXafjbmHs",
  "MrSACk1QbsQ",
  "0eOpuco1z6E",
  "kaEHfaqOITc",
  "d5w-EGkJQAM",
  "TdbQNH34u3c",
  "YgMbcpshil8",
  "YZAr3Kt_qgI",
  "3Cw3DdBXqSM",
  "44Qs40RWw2U",
  "sUp8U7Vfggo",
  "5F_GjMFkM5Q",
  "N5pLsLup0mM",
  "JexJ3_Yazyg",
  "8xk2ciiyjPs",
  "rNB0A2SytkI",
  "sby6j7INhzY",
  "k539gYe8PNQ",
  "d88m-ouauJY",
  "a5v9pjuX15w",
  "Qgiw8X-w6ck",
  "5dy6g9mXdl8",
] as const;

const BUNDLE_PATH = path.join(process.cwd(), "scripts", "shadowing-zh-seed-bundle.json");

interface ZhBundleItem {
  order: number;
  youtubeId: string;
  title: string;
  level: string | null;
  durationSec: number | null;
  transcript: string;
  captionWords: CaptionWord[];
  captionSource: string;
  maxRecordSeconds: number;
  cues: ReturnType<typeof deriveContent>["cues"];
  annotations: ReturnType<typeof deriveContent>["annotations"];
  linesCount: number;
}

function clampSeconds(value: number): number {
  return Math.min(RECORD_SECONDS.max, Math.max(RECORD_SECONDS.min, Math.round(value)));
}

async function readExistingBundle(): Promise<Map<string, ZhBundleItem>> {
  try {
    const raw = JSON.parse(await fs.readFile(BUNDLE_PATH, "utf8")) as ZhBundleItem[];
    return new Map(raw.map((item) => [item.youtubeId, item]));
  } catch {
    return new Map();
  }
}

async function processVideo(youtubeId: string, index: number, cached?: ZhBundleItem): Promise<ZhBundleItem> {
  let title: string;
  let durationSec: number | null;
  let captionWords: CaptionWord[];
  let captionSource: string;
  let transcript: string;

  if (cached) {
    ({ title, durationSec, captionWords, captionSource, transcript } = cached);
  } else {
    let video;
    try {
      video = await fetchYoutubeVideo(youtubeId, "zh");
    } catch {
      video = await transcribeYoutubeAudio(youtubeId);
    }
    title = video.title.slice(0, 200);
    durationSec = video.durationSec;
    captionWords = video.words;
    captionSource = video.source;
    transcript = video.transcript ?? captionTranscript(video.words, "zh");
  }

  const aligner = captionSource.startsWith("whisper:") ? "whisper" : "youtube-captions";
  const derived = deriveContent(transcript, captionWords, youtubeId, "zh", aligner);
  const cues = derived.cues as unknown as StoredCues | null;
  if (!cues) throw new Error(`Failed to build cues for ${youtubeId}`);

  const validated = validateCues(cues, transcript, youtubeId);
  if (!validated) throw new Error(`Cues validation failed for ${youtubeId}`);

  for (let i = 0; i < cues.lines.length; i++) {
    const line = cues.lines[i];
    if (line.start >= line.end) {
      throw new Error(`Line ${i} of ${youtubeId} has start (${line.start}) >= end (${line.end}): "${line.text}"`);
    }
  }

  const linesCount = transcriptLines(transcript).length;
  if (!linesCount) throw new Error(`Empty transcript lines for ${youtubeId}`);

  return {
    order: 1001 + index,
    youtubeId,
    title,
    level: null,
    durationSec,
    transcript,
    captionWords,
    captionSource,
    maxRecordSeconds: clampSeconds(durationSec ? durationSec * 1.3 + 10 : RECORD_SECONDS.default),
    cues: derived.cues,
    annotations: derived.annotations,
    linesCount,
  };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const offline = args.has("--offline");
  const refresh = args.has("--refresh");

  console.log(`=== SEEDING CHINESE SHADOWING PLAYLIST (${PLAYLIST_IDS.length} VIDEOS) ===`);
  const existingBundle = refresh ? new Map<string, ZhBundleItem>() : await readExistingBundle();
  const items: ZhBundleItem[] = [];

  for (let i = 0; i < PLAYLIST_IDS.length; i++) {
    const youtubeId = PLAYLIST_IDS[i];
    const cached = existingBundle.get(youtubeId);
    if (offline && !cached) {
      throw new Error(`Missing ${youtubeId} in ${BUNDLE_PATH} for --offline mode`);
    }
    console.log(`[${i + 1}/${PLAYLIST_IDS.length}] Processing ${youtubeId}${cached ? " (from bundle cache)" : " (YouTube + Whisper)"}...`);
    const item = await processVideo(youtubeId, i, cached);
    items.push(item);
    // Persist bundle after every video so partial progress survives interruptions without re-billing Whisper.
    await fs.writeFile(BUNDLE_PATH, JSON.stringify(items, null, 2), "utf8");
    console.log(`  [OK] ${item.title} | ${item.linesCount} lines | ${item.durationSec ?? "?"}s | src=${item.captionSource}`);
  }

  console.log(`\nSaved seed bundle to: ${BUNDLE_PATH}`);

  const dbUrl = process.env.DATABASE_URL || "";
  if (!dbUrl || dbUrl.includes("ep-xxx")) {
    console.log("[INFO] DATABASE_URL not configured; skipping DB upsert.");
    return;
  }

  console.log("\nUpserting into ShadowingExercise (language=zh, status=PUBLISHED)...");
  for (const item of items) {
    const existing = await prisma.shadowingExercise.findFirst({
      where: { youtubeId: item.youtubeId, language: "zh" },
    });
    if (existing) {
      await prisma.shadowingExercise.update({
        where: { id: existing.id },
        data: {
          title: item.title,
          level: item.level,
          language: "zh",
          durationSec: item.durationSec,
          transcript: item.transcript,
          captionWords: item.captionWords as unknown as Prisma.InputJsonValue,
          captionSource: item.captionSource,
          maxRecordSeconds: item.maxRecordSeconds,
          order: item.order,
          status: "PUBLISHED",
          cues: item.cues,
          annotations: item.annotations,
          lineCount: item.linesCount,
        },
      });
      console.log(`  Updated: ${item.youtubeId} -> /shadowing/${existing.slug}?lang=zh (order=${item.order})`);
    } else {
      const slug = await uniqueSlug(item.title);
      const created = await prisma.shadowingExercise.create({
        data: {
          slug,
          title: item.title,
          level: item.level,
          language: "zh",
          youtubeId: item.youtubeId,
          durationSec: item.durationSec,
          transcript: item.transcript,
          captionWords: item.captionWords as unknown as Prisma.InputJsonValue,
          captionSource: item.captionSource,
          maxRecordSeconds: item.maxRecordSeconds,
          order: item.order,
          status: "PUBLISHED",
          cues: item.cues,
          annotations: item.annotations,
          lineCount: item.linesCount,
        },
      });
      console.log(`  Created: ${item.youtubeId} -> /shadowing/${created.slug}?lang=zh (order=${item.order})`);
    }
  }
}

main()
  .catch((err) => {
    console.error("Error:", err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

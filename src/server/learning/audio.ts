import "server-only";
import { WEWIN_VOICES } from "@/data/wewin-dailytalk/constants";
import type { WeWinShadowingLesson } from "@/data/wewin-dailytalk/types";
import type { Lesson } from "@/domain/types";
import { vocabSpeechText, vocabSpeechUrl } from "@/domain/vocabulary-speech";
import { Problem } from "@/lib/errors";
import { canGenerateSpeech, ttsConfig } from "@/server/ai/config";
import { speech } from "@/server/ai/speech";
import { prisma } from "@/server/db";
import { publicUrl, putObject } from "@/server/integrations/r2";
import { logUsage, reserveProviderCall, sha256 } from "./usage";

/** Fixed female/male voice ids for the active TTS backend (Kokoro or OpenAI). */
export function resolveWeWinVoice(gender: "female" | "male"): string {
  const pack = ttsConfig.baseUrl ? WEWIN_VOICES.kokoro : WEWIN_VOICES.openai;
  return pack[gender];
}

export type SpeechResult = { url: string } | { audio: Buffer };

type SpeechRequest = {
  key: string;
  text: string;
  userId: string;
  kind: string;
  /** Shared lesson audio goes to R2 (when configured); per-session replies stay in the DB. */
  shared?: boolean;
  /** Staff pre-generation is not limited by the learner's daily AI quota. */
  reserve?: boolean;
  /** Override TTS voice (Kokoro / OpenAI voice id). */
  voice?: string;
};

/** TTS audio generated once per key and reused by every learner. */
export async function cachedSpeech({ key, text, userId, kind, shared = false, reserve = true, voice }: SpeechRequest): Promise<SpeechResult> {
  const hit = await prisma.audioClip.findUnique({ where: { key } });
  const hitUrl = hit?.r2Key ? publicUrl(hit.r2Key) : null;
  if (hitUrl) return { url: hitUrl };
  if (hit?.data) return { audio: Buffer.from(hit.data) };

  if (!canGenerateSpeech) throw new Problem("Bài này chưa có audio.", 404);
  if (reserve) await reserveProviderCall(userId, kind);
  const lang = /[\u3400-\u9fff]/.test(text) ? "zh" : "en";
  const audio = await speech(text, { learning_language: lang }, voice ? { voice } : undefined);
  const r2Key = shared ? `daily-speaking/audio/${key}.mp3` : null;
  const uploaded = r2Key !== null && (await putObject(r2Key, audio, "audio/mpeg"));
  const data = uploaded ? { r2Key, data: null } : { r2Key: null, data: new Uint8Array(audio) };
  if (hit) {
    // Row points at R2 but R2 is no longer configured.
    await prisma.audioClip.update({
      where: { key },
      data: { ...data, bytes: audio.length },
    });
  } else {
    await prisma.audioClip.createMany({
      data: [{ key, bytes: audio.length, ...data }],
      skipDuplicates: true,
    });
  }
  await logUsage(userId, kind, { characters: text.length }, ttsConfig.model);
  const url = uploaded ? publicUrl(r2Key) : null;
  return url ? { url } : { audio };
}

/** Shared clips are keyed by voice + text, so the same sentence is generated once for every lesson. */
export function clipKey(text: string, voice = ttsConfig.voice): string {
  return sha256(JSON.stringify([ttsConfig.model, voice, text]));
}

/** Key of one shared shadowing clip: `line` is a dialogue index or "all". */
export function lessonAudio(lesson: Lesson, line: number | "all") {
  const text = line === "all" ? lesson.dialogue.join(" ") : lesson.dialogue[line];
  return { text, key: clipKey(text ?? "") };
}

/** Key of the pronunciation clip of one lesson word. */
export function wordAudio(lesson: Lesson, index: number) {
  const text = lesson.vocabulary[index]?.word;
  return { text, key: clipKey(text ?? "") };
}

/** Every clip the lesson player uses: each dialogue line, then each word. */
export function lessonClips(lesson: Lesson) {
  return [...lesson.dialogue.map((_, i) => lessonAudio(lesson, i)), ...lesson.vocabulary.map((_, i) => wordAudio(lesson, i))];
}

export type LessonAudioStatus = {
  lines: boolean;
  words: boolean;
  /** Public R2 URL per dialogue line / word; null when the clip is missing or stored in the DB. */
  lineUrls: (string | null)[];
  wordUrls: (string | null)[];
};

/** Whether every line / every word of a lesson already has a cached clip, plus direct R2 URLs. */
export async function lessonAudioStatus(lesson: Lesson): Promise<LessonAudioStatus> {
  const lines = lesson.dialogue.map((_, i) => lessonAudio(lesson, i).key);
  const words = lesson.vocabulary.map((_, i) => wordAudio(lesson, i).key);
  if (!lines.length && !words.length) return { lines: false, words: false, lineUrls: [], wordUrls: [] };
  const stored = await prisma.audioClip.findMany({ where: { key: { in: [...lines, ...words] } }, select: { key: true, r2Key: true } });
  const byKey = new Map(stored.map((c) => [c.key, c.r2Key ? publicUrl(c.r2Key) : null]));
  const urlOf = (k: string) => byKey.get(k) ?? null;
  return {
    lines: lines.length > 0 && lines.every((k) => byKey.has(k)),
    words: words.length > 0 && words.every((k) => byKey.has(k)),
    lineUrls: lines.map(urlOf),
    wordUrls: words.map(urlOf),
  };
}

export function speechResponse(result: SpeechResult): Response {
  if ("url" in result) return Response.redirect(result.url, 302);
  return new Response(new Uint8Array(result.audio), {
    headers: {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "private, max-age=86400",
    },
  });
}

/** Resolve fixed TTS voice id for a WeWIN dialogue turn (ignores browser voices). */
export function wewinLineVoice(lesson: WeWinShadowingLesson, line: number): string {
  const turn = lesson.dialogue[line];
  const speaker = lesson.speakers.find((s) => s.id === turn?.speakerId);
  const gender = speaker?.voice === "male" ? "male" : "female";
  return resolveWeWinVoice(gender);
}

/** Key + text for one WeWIN dialogue line (voice-aware cache). */
export function wewinLineAudio(lesson: WeWinShadowingLesson, line: number) {
  const text = lesson.dialogue[line]?.text ?? "";
  const voice = wewinLineVoice(lesson, line);
  return { text, voice, key: clipKey(text, voice) };
}

const CLIP_LOOKUP_CHUNK = 100;

/**
 * Public playback URL for each vocabulary text that already has a clip.
 * Direct R2 URL when the object is public; otherwise the same-origin audio route.
 * Missing clips are omitted — this does not generate TTS.
 */
export async function vocabPlaybackUrls(texts: string[]): Promise<Record<string, string>> {
  const voice = resolveWeWinVoice("male");
  const items: { text: string; key: string }[] = [];
  const seen = new Set<string>();
  for (const raw of texts) {
    const text = vocabSpeechText(raw);
    if (!text || seen.has(text)) continue;
    seen.add(text);
    items.push({ text, key: clipKey(text, voice) });
  }
  const urls: Record<string, string> = {};
  for (let i = 0; i < items.length; i += CLIP_LOOKUP_CHUNK) {
    const slice = items.slice(i, i + CLIP_LOOKUP_CHUNK);
    const stored = await prisma.audioClip.findMany({
      where: { key: { in: slice.map((item) => item.key) } },
      select: { key: true, r2Key: true },
    });
    const byKey = new Map(stored.map((row) => [row.key, row.r2Key]));
    for (const item of slice) {
      if (!byKey.has(item.key)) continue;
      const r2Key = byKey.get(item.key);
      const direct = r2Key ? publicUrl(r2Key) : null;
      const url = direct ?? vocabSpeechUrl(item.text);
      if (url) urls[item.text] = url;
    }
  }
  return urls;
}

/** Whether each WeWIN dialogue line already has a cached clip (+ public URLs). */
export async function wewinAudioStatus(lesson: WeWinShadowingLesson) {
  const clips = lesson.dialogue.map((_, i) => wewinLineAudio(lesson, i));
  if (!clips.length) return { ready: false, lineUrls: [] as (string | null)[] };
  const stored = await prisma.audioClip.findMany({
    where: { key: { in: clips.map((c) => c.key) } },
    select: { key: true, r2Key: true },
  });
  const byKey = new Map(stored.map((c) => [c.key, c.r2Key ? publicUrl(c.r2Key) : null]));
  return {
    ready: clips.every((c) => byKey.has(c.key)),
    lineUrls: clips.map((c) => byKey.get(c.key) ?? null),
  };
}

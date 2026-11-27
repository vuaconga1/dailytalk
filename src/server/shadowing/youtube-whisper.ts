import "server-only";
import { execFile } from "node:child_process";
import fsSync from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { CaptionWord } from "@/domain/shadowing/cues";
import { Problem } from "@/lib/errors";
import { openai } from "@/server/ai/config";
import { fetchYoutubeMeta, piecesToWords, type YoutubeMeta, type YoutubeVideo } from "./youtube";

const execFileAsync = promisify(execFile);
const MAX_WHISPER_BYTES = 25 * 1024 * 1024;
const ZH_PROMPT = "以下是普通话的句子，请使用简体中文和标点符号。";

type WhisperWord = { word: string; start: number; end: number };
type WhisperSegment = { start: number; end: number; text: string };
type WhisperVerbose = {
  duration?: number;
  text?: string;
  words?: WhisperWord[];
  segments?: WhisperSegment[];
};

/**
 * Downloads audio via yt-dlp (`ba[ext=m4a]/ba`, no ffmpeg required) and fetches metadata.
 * Only works where `yt-dlp` is installed on PATH (local seed / non-serverless host).
 */
async function downloadYoutubeAudio(videoId: string, dir: string): Promise<{ audioPath: string; meta: YoutubeMeta | null }> {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  const template = path.join(dir, "audio.%(ext)s");
  try {
    await execFileAsync("yt-dlp", ["-f", "ba[ext=m4a]/ba", "--no-playlist", "--write-info-json", "-o", template, url], {
      timeout: 180_000,
      maxBuffer: 10 * 1024 * 1024,
    });
  } catch (err) {
    const e = err as NodeJS.ErrnoException & { stderr?: string };
    if (e.code === "ENOENT") {
      throw new Problem("Máy chủ thiếu yt-dlp để tải audio từ YouTube. Hãy chạy script seed local hoặc dán phụ đề .srt/.vtt.", 422);
    }
    throw new Problem(`yt-dlp không tải được audio của video ${videoId}: ${e.stderr?.slice(0, 200) || e.message}`, 422);
  }
  const files = await fs.readdir(dir);
  const audioName = files.find((f) => f.startsWith("audio.") && !f.endsWith(".json") && !f.endsWith(".part") && !f.endsWith(".ytdl"));
  if (!audioName) throw new Problem(`Không tìm thấy file audio sau khi tải video ${videoId}.`, 422);
  const audioPath = path.join(dir, audioName);
  const stat = await fs.stat(audioPath);
  if (stat.size > MAX_WHISPER_BYTES) {
    throw new Problem(`File audio quá lớn cho Whisper (${Math.round(stat.size / 1024 / 1024)} MB > 25 MB).`, 422);
  }
  let meta: YoutubeMeta | null = null;
  const infoName = files.find((f) => f.endsWith(".info.json"));
  if (infoName) {
    try {
      const info = JSON.parse(await fs.readFile(path.join(dir, infoName), "utf8")) as { title?: string; duration?: number };
      const title = info.title?.trim();
      const durationSec = typeof info.duration === "number" && Number.isFinite(info.duration) ? Math.round(info.duration) : null;
      if (title) meta = { title, durationSec };
    } catch {
      meta = null;
    }
  }
  meta ??= await fetchYoutubeMeta(videoId).catch(() => null);
  return { audioPath, meta };
}

function mergeSegments(raw: WhisperSegment[]): WhisperSegment[] {
  const clean = raw
    .map((s) => ({
      start: Math.max(0, Number(s.start) || 0),
      end: Math.max(Number(s.start) || 0, Number(s.end) || 0),
      text: (s.text ?? "").replace(/\s+/g, " ").trim(),
    }))
    .filter((s) => /[\p{L}\p{N}]/u.test(s.text));

  const merged: WhisperSegment[] = [];
  for (const seg of clean) {
    const prev = merged[merged.length - 1];
    const gap = prev ? seg.start - prev.end : Infinity;
    const prevLen = prev ? prev.text.replace(/\s+/g, "").length : 0;
    const segLen = seg.text.replace(/\s+/g, "").length;
    if (prev && gap < 0.25 && prevLen + segLen <= 14 && !/[.!?。！？；…]$/.test(prev.text)) {
      prev.end = Math.max(prev.end, seg.end);
      prev.text = `${prev.text} ${seg.text}`.trim();
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}

function whisperWordsToCaptions(rawWords: WhisperWord[], segments: WhisperSegment[]): CaptionWord[] {
  const words: CaptionWord[] = [];
  let segIdx = 0;
  for (const w of rawWords) {
    const text = (w.word ?? "").trim();
    if (!text) continue;
    const s = Math.round(Math.max(0, Number(w.start) || 0) * 1000) / 1000;
    const e = Math.round(Math.max(s, Number(w.end) || s) * 1000) / 1000;
    let sp = false;
    while (segIdx + 1 < segments.length && s >= segments[segIdx + 1].start - 0.08) {
      segIdx++;
      sp = true;
    }
    words.push({ w: text, s, e, ...(sp ? { sp: 1 as const } : {}) });
  }
  return words;
}

/**
 * Downloads YouTube audio once via yt-dlp and transcribes Mandarin with OpenAI Whisper.
 * Uses `whisper-1` (the model supporting `verbose_json` word/segment timestamps).
 */
export async function transcribeYoutubeAudio(videoId: string): Promise<YoutubeVideo> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "wewin-yt-whisper-"));
  try {
    const { audioPath, meta } = await downloadYoutubeAudio(videoId, tmpDir);
    const client = await openai();
    const model = process.env.OPENAI_WHISPER_MODEL?.trim() || "whisper-1";

    let raw: WhisperVerbose;
    try {
      raw = (await client.audio.transcriptions.create({
        file: fsSync.createReadStream(audioPath),
        model,
        language: "zh",
        prompt: ZH_PROMPT,
        response_format: "verbose_json",
        timestamp_granularities: ["word", "segment"],
      })) as unknown as WhisperVerbose;
    } catch {
      raw = (await client.audio.transcriptions.create({
        file: fsSync.createReadStream(audioPath),
        model,
        language: "zh",
        prompt: ZH_PROMPT,
        response_format: "verbose_json",
      })) as unknown as WhisperVerbose;
    }

    const segments = mergeSegments(raw.segments ?? []);
    const hasWords = Array.isArray(raw.words) && raw.words.length > 0;
    const words = hasWords
      ? whisperWordsToCaptions(raw.words!, segments)
      : segments.length
        ? piecesToWords(
            segments.map((s) => ({ text: s.text, start: s.start, end: s.end })),
            "zh",
          )
        : [];
    if (!words.length) throw new Problem("Whisper không nhận dạng được lời thoại trong video.", 422);

    const transcript = segments.length ? segments.map((s) => s.text).join("\n") : (raw.text ?? "").trim();
    const duration =
      meta?.durationSec ?? (typeof raw.duration === "number" && Number.isFinite(raw.duration) ? Math.round(raw.duration) : null);

    return {
      title: meta?.title || videoId,
      durationSec: duration,
      words,
      transcript,
      source: hasWords ? "whisper:zh:word" : "whisper:zh:segment",
    };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => undefined);
  }
}

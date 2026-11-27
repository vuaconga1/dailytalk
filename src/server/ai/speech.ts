import "server-only";
import { toFile } from "openai";
import { learningLanguageOf } from "@/domain/profile";
import type { LearnerProfile, Lesson } from "@/domain/types";
import { AIError } from "@/lib/errors";
import { aiConfig, call, canGenerateSpeech, isDemo, openai, ttsClient, ttsConfig } from "./config";
import { transcribePrompt, voiceStyle } from "./prompts";

/** `lesson` gives the model today's words so they are spelled right (the learner's errors are kept). */
export async function transcribe(
  audio: Buffer,
  mime: string,
  lesson?: Lesson,
  profile?: Pick<LearnerProfile, "learning_language"> | null,
): Promise<string> {
  if (isDemo) throw new AIError("Ghi âm để AI nhận dạng cần cấu hình API; demo hỗ trợ nhập câu.");
  const lang = learningLanguageOf(profile);
  const ext = mime.includes("mp4") ? "mp4" : mime.includes("webm") ? "webm" : mime.includes("ogg") ? "ogg" : "wav";
  const file = await toFile(audio, `recording.${ext}`, { type: mime });
  const result = await call(async () =>
    (await openai()).audio.transcriptions.create({
      file,
      model: aiConfig.stt,
      language: lang === "zh" ? "zh" : "en",
      ...(lesson ? { prompt: transcribePrompt(lesson, lang) } : {}),
    }),
  );
  return result.text.trim();
}

export async function speech(
  input: string,
  profile?: Pick<LearnerProfile, "learning_language"> | null,
  opts?: { voice?: string },
): Promise<Buffer> {
  if (!canGenerateSpeech) throw new AIError("Chưa cấu hình dịch vụ giọng đọc (TTS).");
  const lang = learningLanguageOf(profile);
  const voice = opts?.voice?.trim() || ttsConfig.voice;
  const res = await call(async () =>
    (await ttsClient()).audio.speech.create({
      model: ttsConfig.model,
      voice,
      input,
      // Only the gpt-4o TTS family accepts style instructions; older models reject the field.
      ...(ttsConfig.model.startsWith("gpt-4o") ? { instructions: voiceStyle(lang) } : {}),
      response_format: "mp3",
    }),
  );
  return Buffer.from(await res.arrayBuffer());
}

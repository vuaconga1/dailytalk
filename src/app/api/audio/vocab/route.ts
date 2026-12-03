import { vocabSpeechText } from "@/domain/vocabulary-speech";
import { Problem } from "@/lib/errors";
import { authedRoute } from "@/server/http/api";
import { cachedSpeech, clipKey, resolveWeWinVoice, speechResponse } from "@/server/learning/audio";

/** Male WeWIN voice for one vocabulary item. Same TTS backend as DailyTalk, never the browser voice. */
export const GET = authedRoute(async (req, user) => {
  if (!user.hasPlan) throw new Problem("Cần lộ trình học để nghe từ vựng.", 403);
  const text = vocabSpeechText(req.nextUrl.searchParams.get("text") ?? "");
  if (!text) throw new Problem("Từ không hợp lệ.");
  const voice = resolveWeWinVoice("male");
  return speechResponse(
    await cachedSpeech({
      key: clipKey(text, voice),
      text,
      voice,
      userId: user.id,
      kind: "vocab_audio",
      shared: true,
    }),
  );
});

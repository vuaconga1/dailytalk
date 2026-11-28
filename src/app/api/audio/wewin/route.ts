import { getWeWinLesson } from "@/data/wewin-dailytalk";
import { canUsePracticeRooms } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { authedRoute } from "@/server/http/api";
import { cachedSpeech, speechResponse, wewinLineAudio } from "@/server/learning/audio";

/** Shared TTS clip for one WeWIN DailyTalk dialogue line (voice follows the speaker). */
export const GET = authedRoute(async (req, user) => {
  if (!canUsePracticeRooms(user)) throw new Problem("DailyTalk tạm khóa với tài khoản này.", 403);
  const id = req.nextUrl.searchParams.get("lesson") ?? "";
  const lineRaw = req.nextUrl.searchParams.get("line") ?? "";
  if (!id || id.length > 80) throw new Problem("Không tìm thấy bài.", 404);
  if (!/^\d+$/.test(lineRaw)) throw new Problem("Câu không hợp lệ.");
  const lesson = getWeWinLesson(id);
  if (!lesson) throw new Problem("Không tìm thấy bài.", 404);
  const line = Number(lineRaw);
  if (line < 0 || line >= lesson.dialogue.length) throw new Problem("Câu không hợp lệ.");
  const { text, key, voice } = wewinLineAudio(lesson, line);
  if (!text) throw new Problem("Câu không hợp lệ.");
  return speechResponse(await cachedSpeech({ key, text, voice, userId: user.id, kind: "shared_audio", shared: true }));
});

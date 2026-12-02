import { notFound } from "next/navigation";
import { WeWinLessonView } from "@/components/dailytalk/wewin-lesson-view";
import { annotateLesson } from "@/data/wewin-dailytalk/annotations";
import { getWeWinLesson } from "@/data/wewin-dailytalk";
import { canUsePracticeRooms, isVip, PAYMENT_ENABLED } from "@/domain/access";
import { canGenerateSpeech } from "@/server/ai/config";
import { requireUser } from "@/server/http/page-guards";
import { wewinAudioStatus } from "@/server/learning/audio";
import { sentenceIpa } from "@/server/shadowing/ipa";
import { DailyTalkLocked } from "../locked";

type Props = { params: Promise<{ lessonId: string }> };

export default async function DailyTalkLessonPage({ params }: Props) {
  const user = await requireUser();
  if (!canUsePracticeRooms(user)) return <DailyTalkLocked offerPayment={PAYMENT_ENABLED && !isVip(user.role)} />;
  const { lessonId } = await params;
  const lesson = getWeWinLesson(lessonId);
  if (!lesson) notFound();
  const audio = await wewinAudioStatus(lesson);
  const annotations = annotateLesson(lesson, sentenceIpa);
  return (
    <WeWinLessonView
      lesson={lesson}
      serverAudio={audio.ready || canGenerateSpeech}
      lineUrls={audio.lineUrls}
      annotations={annotations}
    />
  );
}

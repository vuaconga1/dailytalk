"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { WeWinLineAnnotation } from "@/data/wewin-dailytalk/annotations";
import type { WeWinShadowingLesson } from "@/data/wewin-dailytalk";
import { KaraokeLine } from "@/components/lesson/karaoke-line";
import { useKaraoke } from "@/components/lesson/use-karaoke";
import { useMedia } from "@/components/lesson/use-media";
import { useWeWinAudioPrefetch } from "./use-wewin-audio-prefetch";

const IPA_KEY = "wewin_dailytalk_show_ipa";
const VI_KEY = "wewin_dailytalk_show_vi";

type Props = {
  lesson: WeWinShadowingLesson;
  serverAudio: boolean;
  lineUrls: (string | null)[];
  annotations: WeWinLineAnnotation[];
};

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-9 rounded-lg border-[1.5px] px-3 text-xs font-bold transition ${
        on ? "border-navy bg-navy text-white" : "border-black bg-white text-navy hover:bg-navy-soft/60"
      }`}
    >
      {label}
    </button>
  );
}

export function WeWinLessonView({ lesson, serverAudio, lineUrls, annotations }: Props) {
  const media = useMedia();
  const [rate, setRate] = useState(1);
  const [status, setStatus] = useState("");
  const [showIpa, setShowIpa] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const lines = useMemo(() => lesson.dialogue.map((t) => t.text), [lesson.dialogue]);
  const prefetch = useWeWinAudioPrefetch(lesson.id, lesson.dialogue.length, lineUrls);
  const lineAudioUrl = useMemo(
    () => (i: number) => `/api/audio/wewin?lesson=${encodeURIComponent(lesson.id)}&line=${i}`,
    [lesson.id],
  );
  const lineGender = useMemo(() => {
    const byId = new Map(lesson.speakers.map((s) => [s.id, s.voice] as const));
    return (i: number) => byId.get(lesson.dialogue[i]?.speakerId ?? "") ?? undefined;
  }, [lesson.dialogue, lesson.speakers]);

  const k = useKaraoke({
    lessonId: lesson.id,
    lines,
    // Prefetch warms same-origin / R2 URLs via Audio (no fetch/CORS); null falls back to lineAudioUrl.
    serverAudio: serverAudio || prefetch.progress > 0 || prefetch.urls.some(Boolean),
    lineUrls: prefetch.urls,
    lineAudioUrl,
    lineGender,
    // DailyTalk always uses server MP3 (nova/onyx or Kokoro) — never browser voices.
    allowBrowserTts: false,
    rate,
    media,
    onError: setStatus,
  });

  useEffect(() => {
    const ipa = localStorage.getItem(IPA_KEY);
    const vi = localStorage.getItem(VI_KEY);
    if (ipa !== null) setShowIpa(ipa === "1");
    if (vi !== null) setShowVi(vi === "1");
  }, []);

  useEffect(() => {
    if (k.lineIndex >= 0 && k.lineIndex < lesson.dialogue.length) {
      cardRefs.current[k.lineIndex]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [k.lineIndex, lesson.dialogue.length]);

  const speakerOf = (speakerId: string) => lesson.speakers.find((s) => s.id === speakerId);

  return (
    <div className="grid gap-6">
      <header className="rounded-2xl border-2 border-black bg-white p-5 shadow-(--ww-frame-shadow) md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wider text-gold uppercase">
              {lesson.moduleVi} / Bài {String(lesson.number).padStart(2, "0")}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-navy md:text-3xl">{lesson.titleEn}</h1>
            <p className="mt-1 text-ink-secondary">{lesson.titleVi}</p>
          </div>
          <Link href="/dailytalk" className="btn btn-outline shrink-0">
            ← Tất cả bài
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-ink-secondary">
          {lesson.speakers.map((s) => (
            <span key={s.id} className="inline-flex items-center gap-1.5 rounded-lg border border-black bg-navy-soft/50 px-2.5 py-1">
              <span className={`size-2 rounded-full ${s.voice === "female" ? "bg-rose-400" : "bg-sky-500"}`} />
              {s.roleVi} · giọng {s.voice === "female" ? "nữ" : "nam"}
            </span>
          ))}
        </div>
      </header>

      <section className="rounded-2xl border-2 border-black bg-white p-4 shadow-(--ww-frame-shadow) sm:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b-2 border-black pb-3">
          <div>
            <h2 className="text-lg font-extrabold text-navy">Hội thoại · Listen & Speak</h2>
            <p className="text-sm text-ink-secondary">Karaoke theo chữ · chạm vào chữ để nghe từ đó.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Toggle
              label="IPA"
              on={showIpa}
              onClick={() => {
                localStorage.setItem(IPA_KEY, showIpa ? "0" : "1");
                setShowIpa(!showIpa);
              }}
            />
            <Toggle
              label="Nghĩa"
              on={showVi}
              onClick={() => {
                localStorage.setItem(VI_KEY, showVi ? "0" : "1");
                setShowVi(!showVi);
              }}
            />
            <button
              type="button"
              className="btn"
              disabled={!prefetch.ready && prefetch.progress === 0}
              onClick={() => (k.playing ? k.stop() : void k.playAll())}
            >
              {k.playing ? "■ Dừng" : "▶ Nghe cả đoạn"}
            </button>
            <div className="inline-flex items-center rounded-lg border-[1.5px] border-black bg-white p-0.5">
              <button
                type="button"
                className="min-h-9 rounded-md px-2.5 text-xs font-semibold text-navy hover:bg-navy-soft disabled:opacity-40"
                disabled={k.lineIndex <= 0}
                onClick={k.prev}
                title="Câu trước"
              >
                ◀
              </button>
              <button
                type="button"
                className="min-h-9 rounded-md px-2.5 text-xs font-semibold text-navy hover:bg-navy-soft"
                onClick={k.replay}
                title="Nghe lại"
              >
                ↺
              </button>
              <button
                type="button"
                className="min-h-9 rounded-md px-2.5 text-xs font-semibold text-navy hover:bg-navy-soft disabled:opacity-40"
                disabled={k.lineIndex >= lesson.dialogue.length - 1}
                onClick={k.next}
                title="Câu sau"
              >
                ▶
              </button>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-navy">
              Tốc độ
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="min-h-9 rounded-lg border-[1.5px] border-black bg-white px-2 text-sm"
              >
                <option value={0.8}>0.8×</option>
                <option value={1}>1×</option>
              </select>
            </label>
          </div>
        </div>
        <p className="mb-3 text-xs text-muted">
          {!prefetch.ready
            ? `Đang tải audio ${prefetch.progress}/${prefetch.total}… (lần đầu có thể chậm nếu chưa gen cache)`
            : "Phím tắt: Space phát/dừng · ← / → chuyển câu · R nghe lại"}
        </p>

        <div className="grid gap-2.5">
          {lesson.dialogue.map((turn, i) => {
            const speaker = speakerOf(turn.speakerId);
            const active = i === k.lineIndex;
            const learner = lesson.speakers.findIndex((s) => s.id === turn.speakerId) % 2 === 1;
            const note = annotations[i];
            const ipa = showIpa ? note?.ipa : null;
            const vi = showVi ? note?.translation : null;
            return (
              <div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`flex items-start gap-2.5 rounded-xl border-[1.5px] p-3 transition-all md:gap-3 md:p-4 ${
                  active
                    ? "border-gold bg-gold-soft/40 ring-2 ring-gold/40"
                    : learner
                      ? "border-black bg-navy-soft/40"
                      : "border-black bg-white"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                    speaker?.voice === "female" ? "bg-rose-100 text-rose-700" : "bg-sky-100 text-sky-800"
                  }`}
                  title={speaker?.voice === "female" ? "Giọng nữ" : "Giọng nam"}
                >
                  {speaker?.voice === "female" ? "♀" : "♂"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="mb-0.5 text-[11px] font-bold tracking-wide text-navy uppercase">{speaker?.roleVi}</p>
                  <KaraokeLine
                    text={turn.text}
                    activeWord={active ? k.wordIndex : -1}
                    boldPhrases={turn.bold}
                    onWordClick={(w) => void k.playFromWord(i, w)}
                  />
                  {ipa && <p className="mt-1.5 font-mono text-xs break-words text-muted sm:text-sm">{ipa}</p>}
                  {vi && <p className="mt-1 text-sm leading-snug text-ink-secondary">{vi}</p>}
                </div>
                <button
                  type="button"
                  className={`grid size-10 shrink-0 place-items-center rounded-full border text-sm ${
                    active && k.playing ? "border-navy bg-navy text-white" : "border-black bg-white text-navy hover:bg-gold-soft"
                  }`}
                  aria-label={`Nghe câu ${i + 1}`}
                  onClick={() => (k.playing && active ? k.stop() : void k.playLine(i))}
                >
                  {k.playing && active ? "■" : "▶"}
                </button>
              </div>
            );
          })}
        </div>
        {status && <p className="legal mt-3">{status}</p>}
      </section>

      <section className="rounded-2xl border-2 border-black bg-white p-4 shadow-(--ww-frame-shadow) sm:p-6">
        <h2 className="mb-1 border-b-2 border-black pb-3 text-lg font-extrabold text-navy">Cấu trúc câu cần nhớ</h2>
        <p className="mb-4 text-sm text-ink-secondary">Key sentence patterns</p>
        <ol className="grid gap-3">
          {lesson.patterns.map((p, i) => (
            <li key={i} className="rounded-xl border-[1.5px] border-black bg-navy-soft/30 p-3.5">
              <div className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-navy">{p.en}</p>
                  <p className="mt-1 text-sm text-ink-secondary">{p.vi}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border-2 border-black bg-white p-4 shadow-(--ww-frame-shadow) sm:p-6">
        <h2 className="mb-1 border-b-2 border-black pb-3 text-lg font-extrabold text-navy">Từ vựng & cụm từ</h2>
        <p className="mb-4 text-sm text-ink-secondary">Vocabulary</p>
        <ol className="grid gap-2 sm:grid-cols-2">
          {lesson.vocabulary.map((v, i) => (
            <li key={v.en} className="flex gap-3 rounded-xl border-[1.5px] border-black bg-white p-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-bold text-navy">{v.en}</p>
                <p className="text-sm text-ink-secondary">{v.vi}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

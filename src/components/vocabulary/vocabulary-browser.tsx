"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { VocabGroup, VocabWord } from "@/domain/vocabulary-catalog";
import { vocabSpeechText } from "@/domain/vocabulary-speech";
import { prefetchVocabAudio, vocabClip, vocabClipReady } from "@/components/vocabulary/vocab-audio";

type PositionLink = { id: string; label: string; count: number };
type IndustryLink = { id: string; label: string; positions: PositionLink[] };

type Props = {
  industries: IndustryLink[];
  industryId: string;
  positionId: string;
  groups: VocabGroup[];
  /** Playback URL keyed by normalized word. Missing keys are generated on demand. */
  audioUrls: Record<string, string>;
};

let activeSpeak: (() => void) | null = null;

function SpeakButton({ text, src }: { text: string; src?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const [error, setError] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);

  function onClick() {
    if (stopRef.current) {
      stopRef.current();
      return;
    }
    setError(null);
    const audio = vocabClip(text, src);
    if (!audio) {
      setError("Không phát được từ này.");
      return;
    }
    const ready = vocabClipReady(audio);
    setState(ready ? "playing" : "loading");
    let stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      audio.pause();
      try {
        if (audio.currentTime !== 0) audio.currentTime = 0;
      } catch {
        // Not seekable until metadata arrives. The element stays cached.
      }
      audio.onended = null;
      audio.onerror = null;
      if (activeSpeak === stop) activeSpeak = null;
      stopRef.current = null;
      setState("idle");
    };
    activeSpeak?.();
    activeSpeak = stop;
    stopRef.current = stop;
    audio.onended = () => stop();
    audio.onerror = () => {
      if (stopped) return;
      setError("Không phát được từ này.");
      stop();
    };
    // play() stays inside the click turn so a preloaded clip starts without a new fetch.
    void audio.play().then(() => {
      if (!stopped) setState("playing");
    }).catch((err: unknown) => {
      if (stopped || (err instanceof DOMException && err.name === "AbortError")) return;
      setError("Không phát được từ này.");
      stop();
    });
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button
        type="button"
        onClick={() => void onClick()}
        aria-label={state === "playing" ? `Dừng phát âm ${text}` : `Nghe phát âm ${text}, giọng nam`}
        aria-busy={state === "loading"}
        title="Nghe giọng nam"
        className={`grid size-11 place-items-center rounded-full border-[1.5px] border-black text-navy transition ${
          state === "playing" ? "bg-navy text-white" : "bg-white hover:bg-gold-soft"
        }`}
      >
        {state === "loading" ? (
          <span className="size-4 animate-spin rounded-full border-2 border-navy/20 border-t-navy" />
        ) : state === "playing" ? (
          <span className="flex gap-0.5" aria-hidden>
            <span className="h-3.5 w-1 rounded-sm bg-current" />
            <span className="h-3.5 w-1 rounded-sm bg-current" />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
            <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z" />
            <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10" />
          </svg>
        )}
      </button>
      {error && <p className="max-w-28 text-right text-[11px] leading-snug text-red-700">{error}</p>}
    </div>
  );
}

function WordCard({ word, src }: { word: VocabWord; src?: string }) {
  return (
    <article className="min-w-0 max-w-full rounded-xl border-[1.5px] border-black bg-white p-4">
      <div className="flex min-w-0 items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-lg font-extrabold leading-snug text-navy">{word.word}</h3>
          <p className="mt-1 break-words text-sm font-medium text-ink-secondary">{word.meaning}</p>
        </div>
        <SpeakButton text={word.word} src={src} />
      </div>
      {(word.ipa || word.posLabel) && (
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          {word.ipa && <code className="rounded-md bg-navy px-2 py-1 font-mono text-[13px] text-white">/{word.ipa}/</code>}
          {word.posLabel && <span className="rounded-full bg-gold-soft px-2 py-1 text-navy">{word.posLabel}</span>}
        </p>
      )}
      {word.example && (
        <p className="mt-3 break-words border-t border-black/10 pt-3 text-sm leading-relaxed text-ink">
          <span className="mr-1.5 text-[11px] font-bold tracking-wider text-ink-secondary">ex</span>
          <span className="italic">{word.example}</span>
        </p>
      )}
    </article>
  );
}

function IndustryDropdown({ industries, industryId }: { industries: IndustryLink[]; industryId: string }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const industry = industries.find((item) => item.id === industryId);
  const needle = filter.trim().toLowerCase();
  const matches = useMemo(
    () => (needle ? industries.filter((item) => item.label.toLowerCase().includes(needle)) : industries),
    [industries, needle],
  );

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setFilter("");
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-black">Nhóm ngành</p>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-2 rounded-xl border-[1.5px] border-black bg-white px-3 py-2.5 text-left text-sm font-semibold text-navy transition hover:bg-navy-soft"
      >
        <span className="min-w-0 truncate">{industry?.label ?? "Chọn nhóm ngành"}</span>
        <svg
          className={`size-4 shrink-0 text-navy transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label="Nhóm ngành"
          className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-xl border-[1.5px] border-black bg-white shadow-(--ww-frame-shadow)"
        >
          <div className="border-b border-black/10 p-2">
            <label className="relative block">
              <span className="sr-only">Tìm nhóm ngành</span>
              <svg
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-navy"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={searchRef}
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                placeholder="Tìm nhóm ngành…"
                className="w-full rounded-lg border-[1.5px] border-black bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-secondary focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </label>
          </div>
          <ul className="max-h-64 overflow-y-auto p-1">
            {matches.map((item) => {
              const first = item.positions[0];
              const href = first ? `/vocabulary?industry=${item.id}&position=${first.id}` : "/vocabulary";
              const active = item.id === industryId;
              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                      active ? "bg-navy text-white" : "text-navy hover:bg-navy-soft"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {!matches.length && (
              <li className="px-3 py-3 text-sm text-ink-secondary">Không có nhóm ngành khớp “{filter.trim()}”.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

type StudyDay = { key: string; gradeId: string; gradeLabel: string; day: number; group: VocabGroup };

function studyPlan(groups: VocabGroup[]) {
  const days: StudyDay[] = [];
  const extras: VocabGroup[] = [];
  for (const group of groups) {
    if (group.day == null) {
      extras.push(group);
      continue;
    }
    days.push({
      key: group.id,
      gradeId: group.gradeId ?? "course",
      gradeLabel: group.gradeLabel ?? "",
      day: group.day,
      group,
    });
  }
  const grades: { id: string; label: string }[] = [];
  for (const day of days) {
    if (!grades.some((grade) => grade.id === day.gradeId)) grades.push({ id: day.gradeId, label: day.gradeLabel });
  }
  return { days, extras, grades };
}

export function VocabularyBrowser({ industries, industryId, positionId, groups, audioUrls }: Props) {
  const plan = useMemo(() => studyPlan(groups), [groups]);
  const [query, setQuery] = useState("");
  const [gradeId, setGradeId] = useState(plan.grades[0]?.id ?? "course");
  const [day, setDay] = useState(plan.days.find((item) => item.gradeId === (plan.grades[0]?.id ?? "course"))?.day ?? 1);
  const [showExtras, setShowExtras] = useState(false);
  const needle = query.trim().toLowerCase();

  useEffect(() => {
    const nextGrade = plan.grades[0]?.id ?? "course";
    setGradeId(nextGrade);
    setDay(plan.days.find((item) => item.gradeId === nextGrade)?.day ?? 1);
    setQuery("");
    setShowExtras(false);
  }, [industryId, positionId, plan]);

  const gradeDays = plan.days.filter((item) => item.gradeId === gradeId);
  const activeDay = gradeDays.find((item) => item.day === day) ?? gradeDays[0];
  const prefetchTexts = useMemo(() => {
    const first = activeDay?.group.words.map((word) => word.word) ?? [];
    const rest = groups.flatMap((group) => group.words.map((word) => word.word));
    return [...first, ...rest];
  }, [groups, activeDay]);

  useEffect(() => {
    prefetchVocabAudio(prefetchTexts, audioUrls);
  }, [prefetchTexts, audioUrls]);
  const perDay = gradeDays[0]?.group.words.length ?? 0;
  const uniform = gradeDays.length > 0 && gradeDays.every((item) => item.group.words.length === perDay);
  const gradeTotal = gradeDays.reduce((sum, item) => sum + item.group.words.length, 0);

  const visible = useMemo(() => {
    const source = needle ? plan.days : activeDay ? [activeDay] : [];
    return source
      .filter((item) => !needle || item.gradeId === gradeId)
      .map((item) => ({
        ...item,
        words: needle
          ? item.group.words.filter((word) => `${word.word} ${word.meaning} ${word.example ?? ""}`.toLowerCase().includes(needle))
          : item.group.words,
      }))
      .filter((item) => item.words.length > 0);
  }, [plan.days, activeDay, needle, gradeId]);
  const extraVisible = useMemo(
    () =>
      plan.extras
        .map((group) => ({
          ...group,
          words: needle
            ? group.words.filter((word) => `${word.word} ${word.meaning} ${word.example ?? ""}`.toLowerCase().includes(needle))
            : group.words,
        }))
        .filter((group) => group.words.length > 0),
    [plan.extras, needle],
  );
  const shown = visible.reduce((sum, item) => sum + item.words.length, 0) + (needle ? extraVisible.reduce((sum, group) => sum + group.words.length, 0) : 0);
  const industry = industries.find((item) => item.id === industryId);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
      <aside className="min-w-0 rounded-2xl border-2 border-black bg-white p-3 lg:sticky lg:top-24">
        <IndustryDropdown industries={industries} industryId={industryId} />
        {industry && (
          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-black">Vị trí</p>
            <div className="grid max-h-[min(60vh,420px)] gap-1 overflow-y-auto">
              {industry.positions.map((position) => {
                const active = position.id === positionId;
                return (
                  <Link
                    key={position.id}
                    href={`/vocabulary?industry=${industry.id}&position=${position.id}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${
                      active ? "bg-gold-soft font-bold text-navy" : "text-ink hover:bg-gray-100"
                    }`}
                  >
                    <span className="min-w-0 truncate">{position.label}</span>
                    <span className="shrink-0 text-xs font-bold text-ink-secondary">{position.count}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </aside>

      <div className="min-w-0">
        <label className="mb-4 block">
          <span className="mb-1.5 block text-sm font-bold text-navy">Tìm trong vị trí này</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Gõ từ, nghĩa, hoặc câu ví dụ"
            className="w-full rounded-xl border-[1.5px] border-black bg-white px-4 py-3 text-sm"
          />
        </label>

        {plan.grades.length > 1 && (
          <div className="mb-3 flex min-w-0 flex-wrap gap-2" role="tablist" aria-label="Cấp học">
            {plan.grades.map((grade) => {
              const active = grade.id === gradeId;
              return (
                <button
                  key={grade.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGradeId(grade.id);
                    setDay(plan.days.find((item) => item.gradeId === grade.id)?.day ?? 1);
                  }}
                  className={`min-h-11 max-w-full rounded-full border-[1.5px] border-black px-3 py-2 text-sm font-bold ${
                    active ? "bg-navy text-white" : "bg-white text-navy hover:bg-navy-soft"
                  }`}
                >
                  <span className="break-words">{grade.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {gradeDays.length > 0 && (
          <div className="mb-4 min-w-0">
            <p className="mb-2 text-sm font-bold text-navy">Chọn ngày học</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Ngày học">
              {gradeDays.map((item) => {
                const active = item.day === (activeDay?.day ?? day);
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setDay(item.day);
                      setQuery("");
                    }}
                    className={`grid size-11 shrink-0 place-items-center rounded-xl border-[1.5px] border-black text-sm font-bold ${
                      active ? "bg-gold text-navy" : "bg-white text-navy hover:bg-gold-soft"
                    }`}
                  >
                    {item.day}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="mb-4 break-words text-sm text-ink-secondary">
          {needle
            ? `${shown} từ khớp`
            : gradeDays.length
              ? `Ngày ${activeDay?.day ?? day} · ${activeDay?.group.words.length ?? 0} từ. Cả bộ ${gradeTotal} từ / ${gradeDays.length} ngày${uniform ? `, mỗi ngày ${perDay} từ` : ""}.`
              : `${groups.reduce((sum, group) => sum + group.words.length, 0)} từ`}
        </p>

        {visible.map((item) => (
          <section key={item.key} className="mb-8">
            <h2 className="mb-3 break-words text-lg font-extrabold text-navy">
              {item.gradeLabel ? `${item.gradeLabel} · ` : ""}Ngày {item.day}{" "}
              <span className="text-sm font-bold text-ink-secondary">({item.words.length} từ)</span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {item.words.map((word) => (
                <WordCard key={`${item.key}-${word.word}`} word={word} src={audioUrls[vocabSpeechText(word.word) ?? ""]} />
              ))}
            </div>
          </section>
        ))}
        {!visible.length && (
          <p className="rounded-xl border-[1.5px] border-black bg-white p-4 text-sm text-ink-secondary">
            {needle ? `Không có từ khớp với “${query.trim()}”.` : "Ngày này chưa có từ."}
          </p>
        )}

        {plan.extras.length > 0 && !needle && (
          <div className="mt-2">
            <button
              type="button"
              onClick={() => setShowExtras((value) => !value)}
              className="min-h-11 rounded-xl border-[1.5px] border-black bg-white px-4 py-2 text-sm font-bold text-navy hover:bg-navy-soft"
              aria-expanded={showExtras}
            >
              {showExtras ? "Ẩn từ ngoài 30 ngày" : `Từ ngoài 30 ngày (${plan.extras.reduce((sum, group) => sum + group.words.length, 0)})`}
            </button>
          </div>
        )}
        {(needle || showExtras) &&
          extraVisible.map((group) => (
            <section key={group.id} className="mt-6 mb-8">
              <h2 className="mb-3 break-words text-lg font-extrabold text-navy">
                {group.label} <span className="text-sm font-bold text-ink-secondary">({group.words.length})</span>
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {group.words.map((word) => (
                  <WordCard key={`${group.id}-${word.word}`} word={word} src={audioUrls[vocabSpeechText(word.word) ?? ""]} />
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}

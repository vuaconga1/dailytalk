"use client";

import { useEffect, useState } from "react";

function apiUrl(lessonId: string, i: number) {
  return `/api/audio/wewin?lesson=${encodeURIComponent(lessonId)}&line=${i}`;
}

/**
 * Warm every dialogue line for playAll.
 * Uses HTMLAudioElement (not fetch→blob) so 302 redirects to R2 need no CORS.
 */
export function useWeWinAudioPrefetch(lessonId: string, lineCount: number, seedUrls: (string | null)[]) {
  const [urls, setUrls] = useState<(string | null)[]>(() =>
    Array.from({ length: lineCount }, (_, i) => seedUrls[i] ?? apiUrl(lessonId, i)),
  );
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const next = Array.from({ length: lineCount }, (_, i) => seedUrls[i] ?? apiUrl(lessonId, i));
    const audios: HTMLAudioElement[] = [];

    setUrls(next);
    setProgress(0);
    setReady(false);

    function warm(i: number) {
      const url = next[i];
      if (!url) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const audio = new Audio();
        audios.push(audio);
        audio.preload = "auto";
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          audio.removeEventListener("canplaythrough", done);
          audio.removeEventListener("loadeddata", done);
          audio.removeEventListener("error", done);
          resolve();
        };
        audio.addEventListener("canplaythrough", done);
        audio.addEventListener("loadeddata", done);
        audio.addEventListener("error", done);
        audio.src = url;
        audio.load();
      }).then(() => {
        if (cancelled) return;
        setProgress((p) => p + 1);
      });
    }

    void (async () => {
      await Promise.all(Array.from({ length: lineCount }, (_, i) => warm(i)));
      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
      for (const audio of audios) {
        audio.removeAttribute("src");
        audio.load();
      }
    };
    // Only re-run when the lesson identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- seedUrls is initial snapshot
  }, [lessonId, lineCount]);

  return { urls, ready, progress, total: lineCount };
}

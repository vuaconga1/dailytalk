"use client";

import { useEffect, useState } from "react";

/**
 * Prefetch every dialogue line as a blob URL so playAll has no per-line network wait.
 * Revokes blobs on unmount / lesson change.
 */
export function useWeWinAudioPrefetch(lessonId: string, lineCount: number, seedUrls: (string | null)[]) {
  const [urls, setUrls] = useState<(string | null)[]>(() => seedUrls.map((u) => u ?? null));
  const [ready, setReady] = useState(() => seedUrls.length > 0 && seedUrls.every(Boolean));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];
    const next: (string | null)[] = Array.from({ length: lineCount }, (_, i) => seedUrls[i] ?? null);

    setUrls(next);
    setProgress(next.filter(Boolean).length);
    setReady(next.length > 0 && next.every(Boolean));

    async function load(i: number) {
      if (next[i]) return;
      const res = await fetch(`/api/audio/wewin?lesson=${encodeURIComponent(lessonId)}&line=${i}`);
      if (!res.ok) throw new Error(`Audio câu ${i + 1} lỗi (${res.status}).`);
      const blob = await res.blob();
      if (cancelled) return;
      const url = URL.createObjectURL(blob);
      created.push(url);
      next[i] = url;
      setUrls([...next]);
      setProgress(next.filter(Boolean).length);
    }

    void (async () => {
      try {
        // Warm all lines in parallel (cached clips stay cheap; missing ones generate once).
        await Promise.all(Array.from({ length: lineCount }, (_, i) => load(i)));
        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) setReady(next.some(Boolean));
      }
    })();

    return () => {
      cancelled = true;
      created.forEach((u) => URL.revokeObjectURL(u));
    };
    // Only re-run when the lesson identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- seedUrls is initial snapshot
  }, [lessonId, lineCount]);

  return { urls, ready, progress, total: lineCount };
}

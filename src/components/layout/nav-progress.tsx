"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MIN_VISIBLE_MS = 380;
const MAX_WAIT_MS = 15000;
const OVERLAY_DELAY_MS = 700;

function isInternalNavigation(event: MouseEvent): boolean {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const anchor = (event.target as HTMLElement | null)?.closest("a");
  if (!anchor || !anchor.href || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return false;
  let url: URL;
  try {
    url = new URL(anchor.href, location.href);
  } catch {
    return false;
  }
  if (url.origin !== location.origin) return false;
  return url.pathname !== location.pathname || url.search !== location.search;
}

/** Thin top bar shown while a client navigation to another page is in flight. */
export function NavProgress() {
  const pathname = usePathname();
  const search = useSearchParams();
  const locationKey = `${pathname}?${search.toString()}`;
  const [progress, setProgress] = useState<number | null>(null);
  const [overlay, setOverlay] = useState(false);
  const startedAt = useRef(0);
  const locationRef = useRef(locationKey);
  const timers = useRef<number[]>([]);
  const beginRef = useRef<() => void>(() => {});

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }

  function begin() {
    clearTimers();
    startedAt.current = Date.now();
    setOverlay(false);
    setProgress(10);
    timers.current.push(
      window.setTimeout(() => setOverlay(true), OVERLAY_DELAY_MS),
      window.setTimeout(() => {
        setProgress(null);
        setOverlay(false);
      }, MAX_WAIT_MS),
    );
  }

  function finish() {
    if (!startedAt.current) return;
    const started = startedAt.current;
    startedAt.current = 0;
    clearTimers();
    setOverlay(false);
    const wait = Math.max(0, MIN_VISIBLE_MS - (Date.now() - started));
    timers.current.push(
      window.setTimeout(() => setProgress(100), wait),
      window.setTimeout(() => setProgress(null), wait + 260),
    );
  }

  beginRef.current = begin;

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!isInternalNavigation(event)) return;
      beginRef.current();
    }
    function onPop() {
      beginRef.current();
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (locationRef.current === locationKey) return;
    locationRef.current = locationKey;
    finish();
  }, [locationKey]);

  useEffect(() => {
    if (progress === null || progress >= 90) return;
    const id = window.setTimeout(() => {
      setProgress((value) => (value === null || value >= 90 ? value : value + (90 - value) * 0.16));
    }, 180);
    return () => window.clearTimeout(id);
  }, [progress]);

  if (progress === null) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-1" role="progressbar" aria-label="Đang tải trang" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-gold shadow-[0_0_12px_rgba(251,191,36,0.85)] transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {overlay && (
        <div className="animate-fade-in fixed inset-0 z-30 grid place-items-center bg-white/60 backdrop-blur-[2px]">
          <div className="flex flex-col items-center gap-3 text-sm font-medium text-slate-600">
            <span className="size-9 animate-spin rounded-full border-[3px] border-navy/15 border-t-navy" />
            Đang tải...
          </div>
        </div>
      )}
    </>
  );
}

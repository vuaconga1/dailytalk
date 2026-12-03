"use client";

import { vocabSpeechText, vocabSpeechUrl } from "@/domain/vocabulary-speech";

const PRELOAD_SLOTS = 6;

type ClipJob = { text: string; src: string };

const clips = new Map<string, HTMLAudioElement>();
let waiting: ClipJob[] = [];
let slots = 0;
let filling = false;

/** Shared element for one word. Kept for the tab session so replay does not fetch again. */
export function vocabClip(text: string, src?: string): HTMLAudioElement | null {
  const clean = vocabSpeechText(text);
  if (!clean) return null;
  const cached = clips.get(clean);
  if (cached) return cached;
  const url = src || vocabSpeechUrl(clean);
  if (!url) return null;
  const audio = new Audio();
  audio.preload = "auto";
  audio.src = url;
  clips.set(clean, audio);
  return audio;
}

export function vocabClipReady(audio: HTMLAudioElement): boolean {
  return audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
}

/**
 * Warm clips that already exist, in `texts` order (visible day first).
 * Missing clips are left for the click path so opening the page does not generate TTS.
 * Calling again replaces the queue so a day change jumps ahead, without dropping loads already in flight.
 */
export function prefetchVocabAudio(texts: string[], known: Record<string, string>) {
  const seen = new Set<string>();
  const next: ClipJob[] = [];
  for (const raw of texts) {
    const text = vocabSpeechText(raw);
    const src = text ? known[text] : undefined;
    if (!text || !src || seen.has(text)) continue;
    seen.add(text);
    const audio = clips.get(text);
    if (audio && (vocabClipReady(audio) || audio.error)) continue;
    next.push({ text, src });
  }
  waiting = next;
  fillSlots();
}

function fillSlots() {
  if (filling) return;
  filling = true;
  try {
    while (waiting.length > 0 && slots < PRELOAD_SLOTS) {
      const job = waiting.shift();
      if (!job) break;
      const existing = clips.get(job.text);
      if (existing && (existing.error || vocabClipReady(existing) || existing.readyState > 0 || existing.networkState === HTMLMediaElement.NETWORK_LOADING)) {
        continue;
      }
      begin(job);
    }
  } finally {
    filling = false;
  }
}

function begin(job: ClipJob) {
  const audio = vocabClip(job.text, job.src);
  if (!audio) return;
  slots += 1;

  let settled = false;
  const release = () => {
    if (settled) return;
    settled = true;
    audio.removeEventListener("canplaythrough", release);
    audio.removeEventListener("error", release);
    slots -= 1;
    fillSlots();
  };

  if (vocabClipReady(audio) || audio.error) {
    release();
    return;
  }
  audio.addEventListener("canplaythrough", release);
  audio.addEventListener("error", release);
}

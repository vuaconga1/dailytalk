"use client";

import { useMemo } from "react";
import { tokenize, type Token } from "@/domain/karaoke";

type Props = {
  text: string;
  activeWord: number;
  onWordClick?: (wordIndex: number) => void;
  /** Vocabulary phrases to keep visually emphasized (case-insensitive). */
  boldPhrases?: string[];
  className?: string;
};

function tokenInBold(token: Token, text: string, bold: string[]): boolean {
  if (!bold.length) return false;
  const lower = text.toLowerCase();
  for (const phrase of bold) {
    const needle = phrase.toLowerCase();
    let from = 0;
    while (from <= lower.length - needle.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      const end = at + needle.length;
      if (token.start >= at && token.end <= end) return true;
      from = at + 1;
    }
  }
  return false;
}

export function KaraokeLine({ text, activeWord, onWordClick, boldPhrases = [], className = "" }: Props) {
  const tokens = useMemo(() => tokenize(text), [text]);
  const boldFlags = useMemo(
    () => tokens.map((t) => tokenInBold(t, text, boldPhrases)),
    [tokens, text, boldPhrases],
  );

  return (
    <p className={`text-sm md:text-base leading-relaxed ${className}`}>
      {tokens.map((token, i) => {
        let stateClass = boldFlags[i] ? "font-bold text-[#8B4513]" : "text-slate-400";
        if (i === activeWord) {
          stateClass = "bg-navy text-white font-bold ring-2 ring-navy/20 scale-[1.04]";
        } else if (i < activeWord) {
          stateClass = boldFlags[i] ? "font-bold text-[#8B4513]" : "text-navy font-semibold";
        } else if (activeWord < 0) {
          stateClass = boldFlags[i] ? "font-bold text-[#8B4513]" : "text-ink";
        }

        const clickable = Boolean(onWordClick);

        return (
          <span key={i}>
            <span
              role={clickable ? "button" : undefined}
              tabIndex={clickable ? 0 : undefined}
              onClick={() => onWordClick?.(i)}
              onKeyDown={(e) => {
                if (clickable && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onWordClick?.(i);
                }
              }}
              className={`inline-block rounded px-1.5 py-0.5 -mx-0.5 transition-transform duration-100 ${stateClass} ${
                clickable ? "cursor-pointer" : ""
              }`}
            >
              {token.text}
            </span>
            {i < tokens.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

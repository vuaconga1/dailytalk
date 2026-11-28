"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { promoSitesForSide, type PromoSite } from "@/domain/promo-sites";

const ROTATE_MS = 8_000;

function Poster({ site }: { site: PromoSite }) {
  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-2xl border-2 border-black/80 bg-gradient-to-b ${site.accent} p-3.5 text-white shadow-(--ww-frame-shadow) transition duration-300 hover:-translate-y-0.5 hover:shadow-(--ww-frame-shadow-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold 2xl:p-4`}
      aria-label={`${site.title} — ${site.host}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-gold/15 blur-2xl transition group-hover:bg-gold/25" />
      <div className="pointer-events-none absolute -bottom-8 -left-4 size-28 rounded-full bg-white/5 blur-2xl" />

      <div className="relative min-w-0">
        <div className="mb-2 flex items-center gap-2">
          <Image src="/brand/wewin-mark.png" alt="" width={22} height={22} className="size-[22px] object-contain" />
          <span className="text-[10px] font-bold tracking-[0.14em] text-gold uppercase">WeWIN</span>
        </div>
        <p className="break-words text-lg font-extrabold leading-snug tracking-tight 2xl:text-xl">{site.title}</p>
        <p className="mt-2 line-clamp-4 break-words text-[11px] leading-snug text-white/85 2xl:text-xs">{site.tagline}</p>
      </div>

      <div className="relative mt-3 min-w-0">
        <span className="block truncate text-[10px] font-medium text-white/55">{site.host}</span>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-gold/50 bg-gold/15 px-2.5 py-1 text-[11px] font-bold text-gold-light transition group-hover:bg-gold/25">
          {site.cta}
          <span aria-hidden>→</span>
        </span>
      </div>
    </a>
  );
}

function Rail({
  side,
  sites,
  style,
}: {
  side: "left" | "right";
  sites: PromoSite[];
  style?: CSSProperties;
}) {
  const [index, setIndex] = useState(0);
  const visible = sites.length <= 2 ? sites : [sites[index % sites.length]!, sites[(index + 1) % sites.length]!];

  useEffect(() => {
    if (sites.length <= 2) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [sites.length]);

  return (
    <aside
      style={style}
      className="sticky top-20 hidden w-52 shrink-0 flex-col gap-3.5 self-start xl:flex 2xl:w-60"
      aria-label={side === "left" ? "Quảng cáo WeWIN bên trái" : "Quảng cáo WeWIN bên phải"}
    >
      {visible.map((site) => (
        <Poster key={`${side}-${site.id}-${index}`} site={site} />
      ))}
    </aside>
  );
}

/** Compact strip for narrow viewports (side rails hide below xl). */
function MobilePromoStrip({ sites }: { sites: PromoSite[] }) {
  const [index, setIndex] = useState(0);
  const site = sites[index % sites.length]!;

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mb-5 xl:hidden">
      <a
        href={site.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center gap-3 overflow-hidden rounded-2xl border-2 border-black/80 bg-gradient-to-r ${site.accent} px-3.5 py-3 text-white shadow-(--ww-frame-shadow) transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
      >
        <Image src="/brand/wewin-mark.png" alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-extrabold">
            {site.title} <span className="font-medium text-white/70">· {site.host}</span>
          </p>
          <p className="truncate text-[11px] text-white/80">{site.tagline}</p>
        </div>
        <span className="shrink-0 rounded-lg border border-gold/50 bg-gold/15 px-2 py-1 text-[11px] font-bold text-gold-light">
          Xem →
        </span>
      </a>
    </div>
  );
}

/**
 * Side posters align with `[data-promo-align]` and stretch to that block's full height
 * so the two posters fill one content frame.
 */
export function SidePromoRails({ children }: { children: ReactNode }) {
  const left = promoSitesForSide("left");
  const right = promoSitesForSide("right");
  const bodyRef = useRef<HTMLDivElement>(null);
  const [railOffset, setRailOffset] = useState(0);
  const [railHeight, setRailHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const root = bodyRef.current;
    if (!root) return;

    const sync = () => {
      const align = root.querySelector<HTMLElement>("[data-promo-align]");
      if (!align) {
        setRailOffset(0);
        setRailHeight(null);
        return;
      }
      const rootBox = root.getBoundingClientRect();
      const alignBox = align.getBoundingClientRect();
      setRailOffset(Math.max(0, Math.round(alignBox.top - rootBox.top)));
      setRailHeight(Math.max(0, Math.round(alignBox.height)));
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(root);
    const align = root.querySelector("[data-promo-align]");
    if (align) ro.observe(align);
    window.addEventListener("resize", sync);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [children]);

  const railStyle: CSSProperties | undefined =
    railOffset > 0 || railHeight
      ? {
          ...(railOffset > 0 ? { marginTop: railOffset } : null),
          ...(railHeight ? { height: railHeight } : null),
        }
      : undefined;

  return (
    <>
      <MobilePromoStrip sites={[...left, ...right]} />
      <div className="flex min-w-0 items-start gap-4 2xl:gap-5">
        <Rail side="left" sites={left} style={railStyle} />
        <div ref={bodyRef} className="min-w-0 flex-1">
          {children}
        </div>
        <Rail side="right" sites={right} style={railStyle} />
      </div>
    </>
  );
}

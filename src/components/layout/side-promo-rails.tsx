"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { promoSitesForSide, type PromoSite } from "@/domain/promo-sites";

const ROTATE_MS = 8_000;

function Poster({ site, dense = false }: { site: PromoSite; dense?: boolean }) {
  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-2xl border-2 border-black/80 bg-gradient-to-b ${site.accent} text-white shadow-(--ww-frame-shadow) transition duration-300 hover:-translate-y-0.5 hover:shadow-(--ww-frame-shadow-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${dense ? "p-3" : "p-3.5 2xl:p-4"}`}
      aria-label={`${site.title} — ${site.host}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-gold/15 blur-2xl transition group-hover:bg-gold/25" />
      <div className="pointer-events-none absolute -bottom-8 -left-4 size-28 rounded-full bg-white/5 blur-2xl" />

      <div className="relative min-w-0">
        <div className="mb-2 flex items-center gap-2">
          <Image src="/brand/wewin-mark.png" alt="" width={22} height={22} className="size-[22px] object-contain" />
          <span className="text-[10px] font-bold tracking-[0.14em] text-gold uppercase">WeWIN</span>
        </div>
        <p className={`break-words font-extrabold leading-snug tracking-tight ${dense ? "text-base" : "text-lg 2xl:text-xl"}`}>{site.title}</p>
        <p className={`mt-2 break-words leading-snug text-white/85 ${dense ? "line-clamp-3 text-[11px]" : "line-clamp-4 text-[11px] 2xl:text-xs"}`}>{site.tagline}</p>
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
  dense = false,
}: {
  side: "left" | "right";
  sites: PromoSite[];
  style?: CSSProperties;
  /** Narrower rail. Used on Shadowing so the studio keeps the width. Two posters still fill the content frame. */
  dense?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slots = 2;
  const visible = sites.length <= slots ? sites : [sites[index % sites.length]!, sites[(index + 1) % sites.length]!];

  useEffect(() => {
    if (sites.length <= slots) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [sites.length, slots]);

  return (
    <aside
      style={style}
      className={`sticky top-20 hidden shrink-0 flex-col self-start ${
        dense ? "w-40 gap-3 2xl:flex" : "w-52 gap-3.5 xl:flex 2xl:w-60"
      }`}
      aria-label={side === "left" ? "Quảng cáo WeWIN bên trái" : "Quảng cáo WeWIN bên phải"}
    >
      {visible.map((site) => (
        <Poster key={`${side}-${site.id}-${index}`} site={site} dense={dense} />
      ))}
    </aside>
  );
}

/** Compact strip for narrow viewports (side rails hide below xl). */
function MobilePromoStrip({ sites, until2xl = false }: { sites: PromoSite[]; until2xl?: boolean }) {
  const [index, setIndex] = useState(0);
  const site = sites[index % sites.length]!;

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={until2xl ? "mb-4 2xl:hidden" : "mb-5 xl:hidden"}>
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
 * Side posters match one content frame. `[data-promo-align]` sets that length (as on `/today`).
 * Pages without a marker use one viewport so a long list does not stretch the posters.
 */
export function SidePromoRails({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // The practice room is a wide studio. Side posters wait until 2xl and stay one card wide.
  const studio = pathname.startsWith("/shadowing");
  const left = promoSitesForSide("left");
  const right = promoSitesForSide("right");
  const bodyRef = useRef<HTMLDivElement>(null);
  const [railOffset, setRailOffset] = useState(0);
  const [railHeight, setRailHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const root = bodyRef.current;
    if (!root) return;

    const frameOf = () => root.querySelector<HTMLElement>("[data-promo-align]");

    const sync = () => {
      const marked = frameOf();
      const frame = marked ?? root;
      const rootBox = root.getBoundingClientRect();
      const frameBox = frame.getBoundingClientRect();
      if (frameBox.height < 80) {
        setRailOffset(0);
        setRailHeight(null);
        return;
      }
      // A marked frame (as on /today) sets the rail length. Unmarked pages use one viewport
      // so a long list does not stretch the posters down the whole scroll.
      const oneScreen = Math.max(320, Math.round(window.innerHeight - 88));
      const height = marked ? Math.round(frameBox.height) : Math.min(Math.round(frameBox.height), oneScreen);
      setRailOffset(marked ? Math.max(0, Math.round(frameBox.top - rootBox.top)) : 0);
      setRailHeight(Math.max(0, height));
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(root);
    const frame = frameOf();
    if (frame) ro.observe(frame);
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
      <MobilePromoStrip sites={[...left, ...right]} until2xl={studio} />
      <div className={`flex min-w-0 items-start ${studio ? "gap-3 2xl:gap-4" : "gap-4 2xl:gap-5"}`}>
        <Rail side="left" sites={left} style={railStyle} dense={studio} />
        <div ref={bodyRef} className="min-w-0 flex-1">
          {children}
        </div>
        <Rail side="right" sites={right} style={railStyle} dense={studio} />
      </div>
    </>
  );
}

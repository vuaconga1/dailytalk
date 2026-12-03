import Link from "next/link";
import {
  SHADOWING_LANGUAGE_LABELS,
  SHADOWING_LANGUAGES,
  type ShadowingCatalogItem,
  type ShadowingLanguage,
} from "@/domain/shadowing/types";

function Items({ items, current, language }: { items: ShadowingCatalogItem[]; current: string; language: ShadowingLanguage }) {
  return (
    <ol className="grid gap-1">
      {items.map((item, i) => {
        const active = item.slug === current;
        return (
          <li key={item.slug}>
            <Link
              href={`/shadowing/${item.slug}?lang=${language}`}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-2 text-[13px] transition-colors ${
                active ? "border-black bg-navy font-semibold text-white shadow-sm" : "border-transparent text-ink hover:border-black hover:bg-navy-soft/50"
              }`}
            >
              <span className={`w-6 shrink-0 text-xs font-bold ${active ? "text-gold-light" : "text-navy"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1 truncate" title={item.title}>
                {item.title}
              </span>
              {item.level && (
                <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-gold text-white" : "bg-gold-soft text-navy"}`}>
                  {item.level}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function LanguageTabs({ language, firstSlugs }: { language: ShadowingLanguage; firstSlugs: Record<ShadowingLanguage, string | null> }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border-[1.5px] border-black bg-navy-soft/50 p-1" role="tablist" aria-label="Ngôn ngữ">
      {SHADOWING_LANGUAGES.map((lang) => {
        const active = lang === language;
        const slug = firstSlugs[lang];
        const href = slug ? `/shadowing/${slug}?lang=${lang}` : `/shadowing?lang=${lang}`;
        return (
          <Link
            key={lang}
            href={href}
            role="tab"
            aria-selected={active}
            className={`grid min-h-9 place-items-center rounded-lg px-2 text-xs font-bold transition ${
              active ? "bg-navy text-white shadow-sm" : "text-navy hover:bg-white"
            }`}
          >
            {SHADOWING_LANGUAGE_LABELS[lang]}
          </Link>
        );
      })}
    </div>
  );
}

function Header({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy text-gold-light">
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <b className="block text-base font-extrabold leading-tight text-navy">Shadowing</b>
        <small className="text-xs text-ink-secondary">Nghe và nói theo</small>
      </div>
      <span className="badge badge-gold !px-2 !py-0.5 text-[11px]">{count} bài</span>
    </div>
  );
}

/** Exercise list: sticky sidebar once the studio is wide enough, otherwise a collapsible list above the player. */
export function ShadowingCatalog({
  items,
  current,
  language,
  firstSlugs,
}: {
  items: ShadowingCatalogItem[];
  current: string;
  language: ShadowingLanguage;
  firstSlugs: Record<ShadowingLanguage, string | null>;
}) {
  const index = items.findIndex((i) => i.slug === current);
  return (
    <div className="min-w-0">
      <aside className="sticky top-20 hidden @min-[1088px]:block">
        <div className="rounded-2xl border-2 border-black bg-white p-3 shadow-(--ww-frame-shadow)">
          <div className="mb-3 border-b-2 border-black px-1 pb-3">
            <Header count={items.length} />
            <LanguageTabs language={language} firstSlugs={firstSlugs} />
          </div>
          <div className="max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
            <Items items={items} current={current} language={language} />
          </div>
        </div>
      </aside>
      <div className="rounded-2xl border-2 border-black bg-white p-3 shadow-(--ww-frame-shadow) @min-[1088px]:hidden">
        <div className="mb-3 border-b-2 border-black pb-3">
          <Header count={items.length} />
          <LanguageTabs language={language} firstSlugs={firstSlugs} />
        </div>
        <details className="group">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-1 [&::-webkit-details-marker]:hidden">
            <span className="truncate text-xs font-bold text-navy">{items[index]?.title ?? "Danh sách bài"}</span>
            <span className="shrink-0 text-xs font-semibold text-navy">
              Bài {index + 1}/{items.length} <span className="inline-block transition-transform group-open:rotate-180">▾</span>
            </span>
          </summary>
          <div className="mt-3 max-h-[50vh] overflow-y-auto border-t-2 border-black pt-3">
            <Items items={items} current={current} language={language} />
          </div>
        </details>
      </div>
    </div>
  );
}

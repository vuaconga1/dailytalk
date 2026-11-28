import Link from "next/link";
import type { WeWinModule } from "@/data/wewin-dailytalk";

export function WeWinCatalog({ modules }: { modules: WeWinModule[] }) {
  return (
    <div className="grid gap-6">
      <header className="rounded-2xl border-2 border-black bg-white p-5 shadow-(--ww-frame-shadow) md:p-7">
        <p className="text-xs font-bold tracking-wider text-gold uppercase">WeWIN DailyTalk</p>
        <h1 className="mt-1 text-2xl font-extrabold text-navy md:text-3xl">120 bài giao tiếp theo nghề</h1>
        <p className="mt-2 max-w-2xl text-ink-secondary">
          Luyện shadowing theo hội thoại: nghe hai giọng nam–nữ, nói theo, nhớ cấu trúc câu và cụm từ in đậm.
        </p>
      </header>

      {modules.map((mod) => (
        <section key={mod.id} className="rounded-2xl border-2 border-black bg-white p-4 shadow-(--ww-frame-shadow) sm:p-5">
          <div className="mb-3 flex items-start justify-between gap-3 border-b-2 border-black pb-3">
            <div className="min-w-0">
              <h2 className="break-words text-lg font-extrabold text-navy">{mod.vi}</h2>
              <p className="break-words text-sm text-ink-secondary">{mod.en}</p>
            </div>
            <span className="badge badge-gold shrink-0">{mod.lessons.length} bài</span>
          </div>
          <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
            {mod.lessons.map((les) => (
              <li key={les.id}>
                <Link
                  href={`/dailytalk/${les.id}`}
                  className="flex min-h-[44px] items-start gap-2.5 rounded-xl border-[1.5px] border-transparent px-3 py-2 transition-colors hover:border-black hover:bg-navy-soft/50"
                >
                  <span className="w-7 shrink-0 pt-0.5 text-xs font-bold text-navy">{String(les.number).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="block break-words text-[13px] font-semibold leading-snug text-navy">{les.titleEn}</span>
                    <span className="block break-words text-xs text-ink-secondary">{les.titleVi}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

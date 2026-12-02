import Link from "next/link";
import { redirect } from "next/navigation";
import { canUsePracticeRooms, isVip, PAYMENT_ENABLED } from "@/domain/access";
import { SHADOWING_LANGUAGE_LABELS, type ShadowingLanguage } from "@/domain/shadowing/types";
import { requireUser } from "@/server/http/page-guards";
import { listCatalog } from "@/server/shadowing/store";
import { ShadowingLocked } from "./locked";

export default async function ShadowingIndexPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const user = await requireUser();
  if (!canUsePracticeRooms(user)) return <ShadowingLocked offerPayment={PAYMENT_ENABLED && !isVip(user.role)} />;
  const sp = await searchParams;
  const requested: ShadowingLanguage | null = sp.lang === "zh" ? "zh" : sp.lang === "en" ? "en" : null;
  const lang: ShadowingLanguage = requested ?? "en";
  const catalog = await listCatalog(lang);
  if (catalog.length) redirect(`/shadowing/${catalog[0].slug}?lang=${lang}`);

  const otherLang: ShadowingLanguage = lang === "zh" ? "en" : "zh";
  const otherCatalog = await listCatalog(otherLang);
  if (!requested && otherCatalog.length) redirect(`/shadowing/${otherCatalog[0].slug}?lang=${otherLang}`);

  return (
    <section className="mx-auto w-full max-w-[640px] rounded-2xl border-2 border-black bg-white p-6 text-center shadow-(--ww-frame-shadow) sm:p-8">
      <div className="mb-2 text-xs font-bold tracking-wider text-gold uppercase">Shadowing · {SHADOWING_LANGUAGE_LABELS[lang]}</div>
      <h1 className="mb-3 border-b-2 border-black pb-3 text-2xl font-extrabold text-navy md:text-[28px]">Chưa có bài luyện nào.</h1>
      <p className="text-ink-secondary">
        WeWIN đang chuẩn bị các video luyện shadowing {SHADOWING_LANGUAGE_LABELS[lang].toLowerCase()}. Bạn quay lại sau nhé!
      </p>
      {otherCatalog.length > 0 && (
        <Link href={`/shadowing/${otherCatalog[0].slug}?lang=${otherLang}`} className="btn mt-5">
          Chuyển sang {SHADOWING_LANGUAGE_LABELS[otherLang]} →
        </Link>
      )}
    </section>
  );
}

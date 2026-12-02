import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ShadowingPractice } from "@/components/shadowing/shadowing-practice";
import { canUsePracticeRooms, isVip, PAYMENT_ENABLED } from "@/domain/access";
import { normalizeShadowingLanguage, type ShadowingLanguage } from "@/domain/shadowing/types";
import { requireUser } from "@/server/http/page-guards";
import { getPublishedExercise, listCatalog, toPublicExercise } from "@/server/shadowing/store";
import { ShadowingLocked } from "../locked";

export const metadata: Metadata = { title: "Shadowing · WeWIN Daily Speaking" };

export default async function ShadowingExercisePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const user = await requireUser();
  if (!canUsePracticeRooms(user)) return <ShadowingLocked offerPayment={PAYMENT_ENABLED && !isVip(user.role)} />;
  const { slug } = await params;
  const sp = await searchParams;
  const row = await getPublishedExercise(decodeURIComponent(slug));
  if (!row) notFound();

  const lang = normalizeShadowingLanguage(row.language);
  if (sp.lang && sp.lang !== lang) {
    redirect(`/shadowing/${row.slug}?lang=${lang}`);
  }

  const otherLang: ShadowingLanguage = lang === "zh" ? "en" : "zh";
  const [catalog, otherCatalog] = await Promise.all([listCatalog(lang), listCatalog(otherLang)]);
  const firstSlugs: Record<ShadowingLanguage, string | null> = {
    en: lang === "en" ? (catalog[0]?.slug ?? null) : (otherCatalog[0]?.slug ?? null),
    zh: lang === "zh" ? (catalog[0]?.slug ?? null) : (otherCatalog[0]?.slug ?? null),
  };

  return <ShadowingPractice key={row.slug} exercise={toPublicExercise(row)} catalog={catalog} firstSlugs={firstSlugs} />;
}

import { redirect } from "next/navigation";

type Props = { searchParams: Promise<{ filter?: string; q?: string; c?: string; sort?: string }> };

/** Learners list lives under Tổng quan tabs; keep the old URL working. */
export default async function LearnersPageRedirect({ searchParams }: Props) {
  const params = await searchParams;
  const query = new URLSearchParams({ tab: "learners" });
  for (const key of ["filter", "q", "c", "sort"] as const) {
    const value = params[key]?.trim();
    if (value) query.set(key, value);
  }
  redirect(`/admin?${query.toString()}`);
}

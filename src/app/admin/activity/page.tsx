import { redirect } from "next/navigation";

type Props = {
  searchParams: Promise<{ q?: string; from?: string; to?: string }>;
};

/** Activity log lives under Tổng quan tabs; keep the old URL working. */
export default async function ActivityPageRedirect({ searchParams }: Props) {
  const params = await searchParams;
  const query = new URLSearchParams({ tab: "activity" });
  for (const key of ["q", "from", "to"] as const) {
    const value = params[key]?.trim();
    if (value) query.set(key, value);
  }
  redirect(`/admin?${query.toString()}`);
}

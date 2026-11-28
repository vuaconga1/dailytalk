import Link from "next/link";
import { ActivityGroups, type ActivityGroupView } from "@/components/admin/activity-groups";
import { listActivityGroups } from "@/server/activity";
import { vnDate } from "@/lib/time";

const INPUT = "rounded-lg border border-[#cfdae1] bg-white px-3 py-2 text-sm outline-none focus:border-teal";

type Props = {
  q?: string;
  from?: string;
  to?: string;
};

export async function ActivityPanel({ q: rawQ, from: rawFrom, to: rawTo }: Props) {
  const q = rawQ?.trim() ?? "";
  const from = rawFrom?.trim() ?? "";
  const to = rawTo?.trim() ?? "";
  const today = vnDate();

  const groups = await listActivityGroups({
    q: q || undefined,
    from: from || undefined,
    to: to || undefined,
  });

  const viewGroups: ActivityGroupView[] = groups.map((g) => ({
    key: g.key,
    learnerId: g.learnerId,
    userName: g.userName,
    userEmail: g.userEmail,
    total: g.total,
    latest: {
      id: g.latest.id,
      label: g.latest.label,
      detail: g.latest.detail,
      ip: g.latest.ip,
      createdAt: g.latest.createdAt.toISOString(),
    },
    older: g.older.map((e) => ({
      id: e.id,
      label: e.label,
      detail: e.detail,
      ip: e.ip,
      createdAt: e.createdAt.toISOString(),
    })),
  }));

  return (
    <div>
      <form className="mb-5 flex flex-wrap items-end gap-2" action="/admin">
        <input type="hidden" name="tab" value="activity" />
        <label className="grid gap-1 text-xs font-semibold text-navy">
          Tên / email
          <input name="q" defaultValue={q} placeholder="Nguyễn Văn A, email…" className={INPUT} />
        </label>
        <label className="grid gap-1 text-xs font-semibold text-navy">
          Từ ngày
          <input type="date" name="from" defaultValue={from} max={today} className={INPUT} />
        </label>
        <label className="grid gap-1 text-xs font-semibold text-navy">
          Đến ngày
          <input type="date" name="to" defaultValue={to} max={today} className={INPUT} />
        </label>
        <button className="btn btn-secondary !py-2">Lọc</button>
        {(q || from || to) && (
          <Link href="/admin?tab=activity" className="self-center text-sm text-teal hover:underline">
            Xóa bộ lọc
          </Link>
        )}
        <span className="ml-auto self-center text-sm text-muted">{viewGroups.length} người dùng</span>
      </form>

      <ActivityGroups groups={viewGroups} />
    </div>
  );
}

import Link from "next/link";
import { BulkAccounts } from "@/components/admin/bulk-accounts";
import { toLearnerTableRow } from "@/components/admin/learner-table-row";
import { LearnersTable } from "@/components/admin/learners-table";
import { can, PAYMENT_ENABLED } from "@/domain/access";
import {
  isLearnerFilter,
  isLearnerSort,
  LEARNER_FILTERS,
  LEARNER_SORTS,
  listLearners,
  staffList,
} from "@/server/admin";
import { isCurrentProfile, profileLabels } from "@/domain/profile";
import { levelInfo } from "@/domain/profile-options";
import type { SessionUser } from "@/server/auth";

const STATUS_LABELS = {
  LEAD: PAYMENT_ENABLED ? "Học thử / chờ thanh toán" : "Chờ kích hoạt",
  ACTIVE: "Đang học",
  PAUSED: "Tạm dừng",
  EXPIRED: "Hết hạn",
} as const;

const INPUT = "rounded-lg border border-[#cfdae1] bg-white px-3 py-2 text-sm outline-none focus:border-teal";

type Props = {
  staff: SessionUser;
  filter?: string;
  q?: string;
  c?: string;
  sort?: string;
};

export async function LearnersPanel({ staff, filter: rawFilter, q: rawQ, c: rawC, sort: rawSort }: Props) {
  const filter = isLearnerFilter(rawFilter) ? rawFilter : "all";
  const sort = isLearnerSort(rawSort) ? rawSort : "newest";
  const q = rawQ ?? "";
  const consultantId = rawC ?? "";
  const [learners, staffMembers] = await Promise.all([listLearners(filter, q, consultantId, sort), staffList()]);
  const consultants = staffMembers.filter((s) => s.role === "CONSULTANT" || s.role === "ADMIN");
  const canDelete = can(staff.role, "deleteAccounts");

  const rows = learners.map((l) => {
    const profile = l.profile;
    const profileOk = isCurrentProfile(profile);
    const labels = profileOk ? profileLabels(profile) : null;
    return toLearnerTableRow(l, {
      statusLabel: STATUS_LABELS[l.status],
      positionLine: labels?.position ?? null,
      industryLine: labels && profileOk ? `${labels.industry} · ${levelInfo(profile.working_level).label}` : null,
    });
  });

  const hrefFor = (key: string) => {
    const query = new URLSearchParams({ tab: "learners", filter: key });
    if (q) query.set("q", q);
    if (consultantId) query.set("c", consultantId);
    if (sort !== "newest") query.set("sort", sort);
    return `/admin?${query}`;
  };

  return (
    <div>
      {can(staff.role, "createAccounts") && (
        <details className="card mb-6">
          <summary className="cursor-pointer text-lg font-bold">+ Tạo tài khoản học viên</summary>
          <BulkAccounts />
        </details>
      )}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        {Object.entries(LEARNER_FILTERS).map(([key, label]) => (
          <Link key={key} href={hrefFor(key)} className={`badge ${filter === key ? "!bg-teal !text-white" : ""}`}>
            {label}
          </Link>
        ))}
      </div>
      <form className="mb-4 flex flex-wrap items-center gap-2" action="/admin">
        <input type="hidden" name="tab" value="learners" />
        <input type="hidden" name="filter" value={filter} />
        <input name="q" defaultValue={q} placeholder="Tên, email, SĐT" className={INPUT} />
        <select name="c" defaultValue={consultantId} className={INPUT} aria-label="Chuyên viên">
          <option value="">Mọi chuyên viên</option>
          <option value="none">Chưa giao chuyên viên</option>
          {consultants.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className={INPUT} aria-label="Sắp xếp">
          {Object.entries(LEARNER_SORTS).map(([key, label]) => (
            <option key={key} value={key}>
              Sắp xếp: {label}
            </option>
          ))}
        </select>
        <button className="btn btn-secondary !py-2">Lọc</button>
        {(q || consultantId || sort !== "newest") && (
          <Link href={`/admin?tab=learners&filter=${filter}`} className="text-sm text-teal">
            Xóa bộ lọc
          </Link>
        )}
        <span className="ml-auto text-sm text-muted">
          {learners.length >= 300 ? "300+ tài khoản (hiển thị 300 đầu)" : `${learners.length} tài khoản`}
        </span>
      </form>

      <LearnersTable learners={rows} canDelete={canDelete} />
    </div>
  );
}

import { notFound } from "next/navigation";
import {
  AdminConsoleTabs,
  type AdminConsoleTab,
  type AdminConsoleTabItem,
} from "@/components/admin/admin-console-tabs";
import { ActivityPanel } from "@/components/admin/panels/activity-panel";
import { InvoicesPanel } from "@/components/admin/panels/invoices-panel";
import { LearnersPanel } from "@/components/admin/panels/learners-panel";
import { OverviewPanel } from "@/components/admin/panels/overview-panel";
import { StaffPanel } from "@/components/admin/panels/staff-panel";
import { can, type Permission } from "@/domain/access";
import { requireStaff } from "@/server/http/page-guards";

const TAB_META: Record<
  AdminConsoleTab,
  { title: string; permission: Permission }
> = {
  overview: { title: "Tổng quan học viên.", permission: "viewLearners" },
  learners: { title: "Danh sách học viên.", permission: "viewLearners" },
  staff: { title: "Nhân sự & phân quyền.", permission: "manageStaff" },
  activity: { title: "Nhật ký hoạt động.", permission: "viewActivity" },
  invoices: { title: "Hóa đơn thanh toán.", permission: "manageLearners" },
};

const TAB_IDS = Object.keys(TAB_META) as AdminConsoleTab[];

function isTab(value: string | undefined): value is AdminConsoleTab {
  return !!value && TAB_IDS.includes(value as AdminConsoleTab);
}

type Props = {
  searchParams: Promise<{
    tab?: string;
    filter?: string;
    q?: string;
    c?: string;
    sort?: string;
    inv?: string;
    from?: string;
    to?: string;
  }>;
};

export default async function AdminHome({ searchParams }: Props) {
  const user = await requireStaff();
  const params = await searchParams;
  const tab: AdminConsoleTab = isTab(params.tab) ? params.tab : "overview";
  const meta = TAB_META[tab];
  if (!can(user.role, meta.permission)) notFound();

  const tabs: AdminConsoleTabItem[] = (
    [
      { id: "overview", label: "Tổng quan" },
      { id: "learners", label: "Học viên" },
      { id: "staff", label: "Nhân sự" },
      { id: "activity", label: "Nhật ký" },
      { id: "invoices", label: "Hóa đơn thanh toán" },
    ] as const
  ).filter((t) => can(user.role, TAB_META[t.id].permission));

  return (
    <section>
      <h1 className="page-title mb-4">{meta.title}</h1>
      <AdminConsoleTabs
        tabs={tabs}
        active={tab}
        preserve={
          tab === "learners"
            ? { filter: params.filter, q: params.q, c: params.c, sort: params.sort }
            : undefined
        }
      />

      {tab === "overview" && <OverviewPanel user={user} />}
      {tab === "learners" && (
        <LearnersPanel staff={user} filter={params.filter} q={params.q} c={params.c} sort={params.sort} />
      )}
      {tab === "staff" && <StaffPanel />}
      {tab === "invoices" && <InvoicesPanel view={params.inv === "without" ? "without" : "with"} />}
      {tab === "activity" && <ActivityPanel q={params.q} from={params.from} to={params.to} />}
    </section>
  );
}

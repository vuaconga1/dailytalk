import Link from "next/link";

export type AdminConsoleTab = "overview" | "learners" | "staff" | "activity" | "invoices";

export type AdminConsoleTabItem = {
  id: AdminConsoleTab;
  label: string;
};

type Props = {
  tabs: AdminConsoleTabItem[];
  active: AdminConsoleTab;
  /** Extra query keys to keep when switching tabs (e.g. filter on learners). */
  preserve?: Record<string, string | undefined>;
};

export function AdminConsoleTabs({ tabs, active, preserve }: Props) {
  return (
    <nav
      aria-label="Quản lý tổng quan"
      className="mb-6 flex min-w-0 flex-wrap gap-1.5 border-b-2 border-navy"
    >
      {tabs.map((tab) => {
        const query = new URLSearchParams();
        query.set("tab", tab.id);
        if (tab.id === "learners" && preserve) {
          for (const [key, value] of Object.entries(preserve)) {
            if (value) query.set(key, value);
          }
        }
        const href = `/admin?${query.toString()}`;
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={href}
            className={`inline-flex min-h-11 min-w-0 items-center rounded-t-lg border-2 px-3 text-sm font-bold transition sm:px-4 ${
              isActive
                ? "relative z-10 -mb-[2px] border-navy border-b-white bg-white text-navy"
                : "border-transparent border-b-transparent bg-transparent text-navy/70 hover:border-navy/50 hover:bg-white/70 hover:text-navy"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

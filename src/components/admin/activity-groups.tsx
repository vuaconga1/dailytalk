"use client";

import Link from "next/link";
import { useState } from "react";
import { formatVnDateTime } from "@/lib/time";

export type ActivityGroupView = {
  key: string;
  learnerId: string | null;
  userName: string;
  userEmail: string;
  total: number;
  latest: {
    id: string;
    label: string;
    detail: string | null;
    ip: string | null;
    createdAt: string;
  };
  older: Array<{
    id: string;
    label: string;
    detail: string | null;
    ip: string | null;
    createdAt: string;
  }>;
};

function ActionLine({
  label,
  detail,
  ip,
  createdAt,
}: {
  label: string;
  detail: string | null;
  ip: string | null;
  createdAt: string;
}) {
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-semibold text-navy">{label}</span>
        <time className="text-xs text-muted" dateTime={createdAt}>
          {formatVnDateTime(new Date(createdAt))}
        </time>
      </div>
      {(detail || ip) && (
        <p className="mt-0.5 break-words text-xs text-muted">
          {[detail, ip ? `IP ${ip}` : null].filter(Boolean).join(" · ")}
        </p>
      )}
    </div>
  );
}

/** One user row: latest action visible; older actions behind a disclosure control. */
export function ActivityGroups({ groups }: { groups: ActivityGroupView[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  function toggle(key: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  if (!groups.length) {
    return (
      <article className="card py-10 text-center text-muted">
        Chưa có nhật ký phù hợp với bộ lọc.
      </article>
    );
  }

  return (
    <div className="grid gap-3">
      {groups.map((group) => {
        const expanded = open.has(group.key);
        return (
          <article key={group.key} className="card !p-0 overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-3 px-4 py-4 sm:px-5">
              <div className="min-w-0 flex-1">
                <h2 className="break-words text-base font-extrabold text-navy sm:text-lg">{group.userName}</h2>
                <p className="break-words text-sm text-muted">{group.userEmail}</p>
                <p className="mt-1 text-xs text-muted">{group.total} hành động</p>
                {group.learnerId && (
                  <Link
                    href={`/admin/learners/${group.learnerId}`}
                    className="btn btn-outline mt-3 !inline-flex !min-h-10 !px-3 !py-2 !text-sm"
                  >
                    Xem kết quả
                  </Link>
                )}
              </div>
              <div className="min-w-0 flex-1 sm:max-w-md sm:text-right">
                <ActionLine
                  label={group.latest.label}
                  detail={group.latest.detail}
                  ip={group.latest.ip}
                  createdAt={group.latest.createdAt}
                />
              </div>
            </div>

            {group.older.length > 0 && (
              <div className="border-t border-line px-4 py-3 sm:px-5">
                <button
                  type="button"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-navy/20 bg-white px-3 text-sm font-semibold text-navy transition hover:bg-navy-soft/50"
                  aria-expanded={expanded}
                  onClick={() => toggle(group.key)}
                >
                  <span className={`inline-block transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden>
                    ▾
                  </span>
                  {expanded ? "Thu gọn lịch sử" : `Xem ${group.older.length} hành động cũ hơn`}
                </button>

                {expanded && (
                  <ul className="mt-3 grid gap-2 border-t border-dashed border-line pt-3">
                    {group.older.map((entry) => (
                      <li key={entry.id} className="rounded-lg bg-[#f5f7f9] px-3 py-2.5">
                        <ActionLine
                          label={entry.label}
                          detail={entry.detail}
                          ip={entry.ip}
                          createdAt={entry.createdAt}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { api, errorMessage } from "@/client/api";
import { DeleteLearnerButton } from "@/components/admin/delete-learner-button";
import type { LearnerTableRow } from "@/components/admin/learner-table-row";
import { EXPIRING_SOON_DAYS } from "@/domain/access";

export type { LearnerTableRow } from "@/components/admin/learner-table-row";

type Props = {
  learners: LearnerTableRow[];
  canDelete: boolean;
};

function TermCell({ row }: { row: LearnerTableRow }) {
  if (row.status === "LEAD") return <span className="text-muted">Chưa kích hoạt</span>;
  return (
    <>
      {row.packageName && <span className="block">{row.packageName}</span>}
      {row.accessEndsAt ? (
        <small className="block text-muted">
          đến {row.accessEndsLabel} ·{" "}
          {row.daysLeft ? (
            <b className={row.daysLeft <= EXPIRING_SOON_DAYS ? "text-gold" : ""}>còn {row.daysLeft} ngày</b>
          ) : (
            <b className="text-danger">đã hết hạn</b>
          )}
        </small>
      ) : (
        <small className="block text-muted">Không thời hạn</small>
      )}
    </>
  );
}

/** Selectable learners table with optional ADMIN bulk delete. */
export function LearnersTable({ learners, canDelete }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const ids = useMemo(() => learners.map((l) => l.id), [learners]);
  const allSelected = ids.length > 0 && ids.every((id) => selected.has(id));
  const someSelected = ids.some((id) => selected.has(id));
  const selectedCount = ids.filter((id) => selected.has(id)).length;

  function toggleAll(checked: boolean) {
    setSelected(checked ? new Set(ids) : new Set());
    setStatus(null);
  }

  function toggleOne(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
    setStatus(null);
  }

  async function deleteSelected() {
    const batch = ids.filter((id) => selected.has(id));
    if (!batch.length) return;
    if (
      !window.confirm(
        `Xóa vĩnh viễn ${batch.length} tài khoản đã chọn khỏi database? Toàn bộ tiến độ và dữ liệu liên quan sẽ mất, không hoàn tác được.`,
      )
    ) {
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const result = await api<{
        deleted?: number;
        failed?: number;
        error?: string;
        redirect?: string;
      }>("/api/admin/learners", undefined, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: batch }),
      });
      const deleted = result.deleted ?? batch.length;
      const failed = result.failed ?? 0;
      setSelected(new Set());
      if (failed) {
        setStatus({ ok: false, text: result.error ?? `Đã xóa ${deleted}, lỗi ${failed}.` });
      } else {
        setStatus({ ok: true, text: `Đã xóa ${deleted} tài khoản.` });
      }
      if (typeof result.redirect === "string") router.push(result.redirect);
      else router.refresh();
    } catch (err) {
      setStatus({ ok: false, text: errorMessage(err) });
    } finally {
      setBusy(false);
    }
  }

  const colSpan = 6 + (canDelete ? 2 : 0);

  return (
    <div className="grid gap-3">
      {canDelete && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#cfdae1] bg-white px-4 py-3">
          <span className="text-sm text-muted">
            {selectedCount ? `Đã chọn ${selectedCount} tài khoản` : "Chọn hàng để xóa hàng loạt"}
          </span>
          <button
            type="button"
            className="btn btn-outline !border-danger/50 !py-2 !text-danger disabled:opacity-40"
            disabled={!selectedCount || busy}
            onClick={() => void deleteSelected()}
          >
            {busy ? "Đang xóa…" : `Xóa đã chọn${selectedCount ? ` (${selectedCount})` : ""}`}
          </button>
          {someSelected && (
            <button type="button" className="text-sm text-teal hover:underline" disabled={busy} onClick={() => toggleAll(false)}>
              Bỏ chọn
            </button>
          )}
          {status && (
            <span className={`text-sm ${status.ok ? "text-teal" : "text-danger"}`} role="status">
              {status.text}
            </span>
          )}
        </div>
      )}

      <article className="card overflow-x-auto !p-0">
        <table className="data-table">
          <thead>
            <tr>
              {canDelete && (
                <th className="w-10">
                  <input
                    type="checkbox"
                    className="size-4 accent-navy"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected && !allSelected;
                    }}
                    onChange={(e) => toggleAll(e.target.checked)}
                    aria-label="Chọn tất cả học viên trên trang"
                    disabled={!ids.length || busy}
                  />
                </th>
              )}
              <th>Học viên</th>
              <th>Trạng thái</th>
              <th>Thời hạn</th>
              <th>Vị trí / trình độ</th>
              <th>Tiến độ</th>
              <th>Lưu ý</th>
              {canDelete && <th className="text-right">Thao tác</th>}
            </tr>
          </thead>
          <tbody>
            {learners.map((l) => {
              const checked = selected.has(l.id);
              return (
                <tr key={l.id} className={checked ? "bg-navy-soft/40" : undefined}>
                  {canDelete && (
                    <td>
                      <input
                        type="checkbox"
                        className="size-4 accent-navy"
                        checked={checked}
                        onChange={(e) => toggleOne(l.id, e.target.checked)}
                        aria-label={`Chọn ${l.name}`}
                        disabled={busy}
                      />
                    </td>
                  )}
                  <td>
                    <Link href={`/admin/learners/${l.id}`} className="font-semibold text-teal">
                      {l.name}
                    </Link>
                    <small className="block text-muted">{l.email}</small>
                    {l.phone && <small className="block text-muted">{l.phone}</small>}
                    <small className="block text-muted">tạo {l.createdAtLabel}</small>
                  </td>
                  <td>
                    <span className={`badge ${l.status === "ACTIVE" ? "" : "badge-gold"}`}>{l.statusLabel}</span>
                    {l.role === "VIP" && <span className="badge badge-gold ml-1">V.I.P</span>}
                  </td>
                  <td>
                    <TermCell row={l} />
                  </td>
                  <td className="text-muted">
                    {l.positionLine ? (
                      <>
                        {l.positionLine}
                        {l.industryLine && <small className="block">{l.industryLine}</small>}
                      </>
                    ) : (
                      "Chưa thiết lập hồ sơ"
                    )}
                  </td>
                  <td>
                    {l.sessionsDone}/30
                    {l.lastStudiedLabel && <small className="block text-muted">gần nhất {l.lastStudiedLabel}</small>}
                  </td>
                  <td className="text-muted">{l.notes}</td>
                  {canDelete && (
                    <td className="text-right">
                      <DeleteLearnerButton id={l.id} name={l.name} email={l.email} />
                    </td>
                  )}
                </tr>
              );
            })}
            {!learners.length && (
              <tr>
                <td colSpan={colSpan} className="py-8 text-center text-muted">
                  Không có học viên phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </article>
    </div>
  );
}

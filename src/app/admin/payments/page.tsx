import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiForm } from "@/components/admin/api-form";
import { formatVnd } from "@/domain/payment";
import { PAYMENT_ENABLED } from "@/domain/access";
import { formatVnDateTime } from "@/lib/time";
import { requireStaff } from "@/server/http/page-guards";
import { listPaymentClaims } from "@/server/payments";

export default async function AdminPaymentsPage() {
  await requireStaff("manageLearners");
  if (!PAYMENT_ENABLED) notFound();

  const rows = await listPaymentClaims();
  const waiting = rows.filter((r) => r.status === "CLAIMED");
  const done = rows.filter((r) => r.status === "PAID");

  return (
    <section>
      <div className="eyebrow">THANH TOÁN</div>
      <h1 className="page-title mb-2">Chuyển khoản chờ duyệt.</h1>
      <p className="mb-6 text-muted">
        Học viên bấm “Tôi đã chuyển khoản” khi SePay chưa kịp báo. Xác nhận sau khi đối soát tiền vào tài khoản — gói học sẽ
        được kích hoạt như webhook tự động. SePay vẫn hoạt động song song.
      </p>

      <article className="card mb-6 overflow-x-auto !p-0">
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="text-base font-bold text-navy">Đang chờ ({waiting.length})</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Báo lúc</th>
              <th>Học viên</th>
              <th>Gói / mã</th>
              <th>Số tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {waiting.map((row) => (
              <tr key={row.id}>
                <td className="whitespace-nowrap text-sm text-muted">
                  {row.claimedAt ? formatVnDateTime(new Date(row.claimedAt)) : "—"}
                </td>
                <td>
                  <Link href={`/admin/learners/${row.user.id}`} className="font-semibold text-teal">
                    {row.user.name}
                  </Link>
                  <small className="mt-0.5 block text-muted">{row.user.email}</small>
                  {row.user.phone && <small className="block text-muted">{row.user.phone}</small>}
                </td>
                <td>
                  <div className="text-sm font-semibold text-navy">{row.planLabel}</div>
                  <small className="text-muted">
                    {row.code} · {row.days} ngày
                  </small>
                </td>
                <td className="whitespace-nowrap font-semibold text-navy">{formatVnd(row.amount)}</td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <ApiForm
                      endpoint="/api/admin/payments"
                      method="PATCH"
                      extra={{ id: row.id, action: "approve" }}
                      submitLabel="Xác nhận"
                      confirm={`Xác nhận đã nhận ${formatVnd(row.amount)} (mã ${row.code}) và kích hoạt gói cho ${row.user.name}?`}
                      successText="Đã kích hoạt."
                      buttonClassName="btn !px-3 !py-1.5 text-xs"
                    />
                    <ApiForm
                      endpoint="/api/admin/payments"
                      method="PATCH"
                      extra={{ id: row.id, action: "reject" }}
                      submitLabel="Chưa nhận"
                      confirm={`Đưa mã ${row.code} về trạng thái chờ chuyển khoản?`}
                      successText="Đã hủy báo cáo."
                      buttonClassName="btn btn-outline !px-3 !py-1.5 text-xs"
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!waiting.length && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-muted">
                  Không có báo cáo chuyển khoản nào đang chờ.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </article>

      {done.length > 0 && (
        <article className="card overflow-x-auto !p-0">
          <div className="border-b border-slate-100 px-4 py-3">
            <h2 className="text-base font-bold text-navy">Đã duyệt gần đây</h2>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Học viên</th>
                <th>Gói / mã</th>
                <th>Số tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {done.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Link href={`/admin/learners/${row.user.id}`} className="text-teal">
                      {row.user.name}
                    </Link>
                  </td>
                  <td className="text-sm text-muted">
                    {row.planLabel} · {row.code}
                  </td>
                  <td>{formatVnd(row.amount)}</td>
                  <td>
                    <span className="badge">Đã kích hoạt</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      )}
    </section>
  );
}

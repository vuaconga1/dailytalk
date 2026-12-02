import Link from "next/link";
import { ApiForm } from "@/components/admin/api-form";
import { INVOICE_LABELS, type InvoiceField } from "@/domain/invoice";
import { formatVnd } from "@/domain/payment";
import { formatVnDateTime } from "@/lib/time";
import { countInvoicePayments, INVOICE_LIST_LIMIT, listInvoicePayments, type InvoiceRow } from "@/server/invoice";

type View = "with" | "without";

const DETAIL_FIELDS: InvoiceField[] = ["fullName", "idNumber", "taxCode", "company", "address", "phone", "email"];

function Status({ row }: { row: InvoiceRow }) {
  return row.status === "PAID" ? (
    <span className="badge badge-success">Đã thanh toán</span>
  ) : (
    <span className="badge badge-gold">Chờ duyệt</span>
  );
}

function SubTab({
  href,
  active,
  label,
  count,
  waiting,
}: {
  href: string;
  active: boolean;
  label: string;
  count: number;
  waiting: number;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
        active ? "border-navy bg-navy text-white" : "border-navy/25 bg-white text-navy hover:border-navy/60"
      }`}
    >
      {label}
      <span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-white/20" : "bg-navy/10"}`}>{count}</span>
      {waiting > 0 && (
        <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-slate-950">{waiting} chờ duyệt</span>
      )}
    </Link>
  );
}

/** Admin tab "Hóa đơn thanh toán": all reported/confirmed payments, split by e-invoice request. */
export async function InvoicesPanel({ view }: { view: View }) {
  const withInvoice = view === "with";
  const [rows, counts] = await Promise.all([listInvoicePayments(withInvoice), countInvoicePayments()]);
  const total = withInvoice ? counts.with : counts.without;
  const waitingHere = withInvoice ? counts.waitingWith : counts.waitingWithout;
  const waitingOther = withInvoice ? counts.waitingWithout : counts.waitingWith;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <SubTab
          href="/admin?tab=invoices&inv=with"
          active={withInvoice}
          label="Có hóa đơn"
          count={counts.with}
          waiting={counts.waitingWith}
        />
        <SubTab
          href="/admin?tab=invoices&inv=without"
          active={!withInvoice}
          label="Không hóa đơn"
          count={counts.without}
          waiting={counts.waitingWithout}
        />
      </div>
      {waitingOther > 0 && (
        <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Còn {waitingOther} chuyển khoản chờ duyệt ở tab “{withInvoice ? "Không hóa đơn" : "Có hóa đơn"}”.
        </p>
      )}
      <p className="mb-4 text-sm text-muted">
        {withInvoice
          ? "Phụ huynh đã chọn xuất hóa đơn điện tử. Thông tin được gửi tới backoffice@wewin.edu.vn ngay khi thanh toán được xác nhận."
          : "Các thanh toán không yêu cầu xuất hóa đơn."}{" "}
        Học viên bấm “Tôi đã chuyển khoản” khi SePay chưa kịp báo: xác nhận sau khi đối soát tiền vào tài khoản để kích hoạt
        gói học (SePay vẫn tự kích hoạt song song). Chỉ hiện giao dịch đã báo chuyển khoản hoặc đã thanh toán.
        {waitingHere > 0 && <b className="text-navy"> Đang chờ duyệt: {waitingHere}.</b>}
      </p>

      <article className="card overflow-x-auto !p-0">
        <table className="data-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Học viên</th>
              <th>Gói / mã</th>
              <th>Số tiền</th>
              <th>Trạng thái</th>
              {withInvoice && <th>Thông tin hóa đơn</th>}
              {withInvoice && <th>Gửi văn phòng</th>}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="whitespace-nowrap text-sm text-muted">
                  {row.status === "CLAIMED" && <small className="block font-semibold text-amber-800">Báo lúc</small>}
                  {formatVnDateTime(new Date(row.status === "CLAIMED" ? (row.claimedAt ?? row.createdAt) : (row.paidAt ?? row.createdAt)))}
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
                  <small className="text-muted">{row.code}</small>
                </td>
                <td className="whitespace-nowrap font-semibold text-navy">{formatVnd(row.amount)}</td>
                <td>
                  <Status row={row} />
                </td>
                {withInvoice && (
                  <td className="min-w-[280px] text-sm">
                    {row.invoice ? (
                      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
                        {DETAIL_FIELDS.filter((f) => row.invoice![f]).map((f) => (
                          <div key={f} className="contents">
                            <dt className="text-muted">{INVOICE_LABELS[f]}</dt>
                            <dd className="break-words font-medium text-navy">{row.invoice![f]}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                )}
                {withInvoice && (
                  <td className="whitespace-nowrap">
                    {row.status !== "PAID" ? (
                      <small className="text-muted">Gửi sau khi thanh toán</small>
                    ) : (
                      <div className="grid gap-1.5">
                        {row.invoiceSentAt ? (
                          <small className="text-emerald-700">Đã gửi {formatVnDateTime(new Date(row.invoiceSentAt))}</small>
                        ) : (
                          <small className="text-danger">Chưa gửi được</small>
                        )}
                        <ApiForm
                          endpoint="/api/admin/invoices"
                          method="PATCH"
                          extra={{ id: row.id, action: "resend" }}
                          submitLabel={row.invoiceSentAt ? "Gửi lại" : "Gửi ngay"}
                          successText="Đã gửi."
                          buttonClassName="btn btn-outline !px-3 !py-1.5 text-xs"
                        />
                      </div>
                    )}
                  </td>
                )}
                <td>
                  {row.status === "CLAIMED" && (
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
                  )}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={withInvoice ? 8 : 6} className="py-8 text-center text-muted">
                  Chưa có thanh toán nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </article>
      {total > rows.length && (
        <p className="mt-3 text-sm text-muted">
          Mỗi nhóm (chờ duyệt / đã thanh toán) hiển thị tối đa {INVOICE_LIST_LIMIT} giao dịch gần nhất; tổng {total}.
        </p>
      )}
    </div>
  );
}

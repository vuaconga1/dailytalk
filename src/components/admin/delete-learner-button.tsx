"use client";

import { ApiForm } from "@/components/admin/api-form";

type Props = {
  id: string;
  name: string;
  email: string;
  /** Compact control for table rows vs a full danger card on the detail page. */
  variant?: "row" | "card";
};

/** ADMIN hard-delete control; confirmation names the account because the action is irreversible. */
export function DeleteLearnerButton({ id, name, email, variant = "row" }: Props) {
  const confirm = `Xóa vĩnh viễn tài khoản "${name}" (${email}) khỏi database? Toàn bộ tiến độ, ghi chú và bản ghi liên quan sẽ mất và không hoàn tác được.`;

  if (variant === "card") {
    return (
      <article className="card border-danger/30">
        <h3 className="mb-1 text-lg font-bold text-danger">Xóa tài khoản</h3>
        <p className="mb-4 text-xs text-muted">
          Xóa hẳn học viên khỏi database (tiến độ học, shadowing, Zalo link, ghi chú…). Chỉ dùng khi chắc chắn không cần giữ dữ liệu.
        </p>
        <ApiForm
          endpoint="/api/admin/learners"
          method="DELETE"
          extra={{ id }}
          submitLabel="Xóa khỏi database"
          confirm={confirm}
          successText="Đã xóa tài khoản."
          buttonClassName="btn btn-outline !border-danger/50 !text-danger"
        />
      </article>
    );
  }

  return (
    <ApiForm
      endpoint="/api/admin/learners"
      method="DELETE"
      extra={{ id }}
      submitLabel="Xóa"
      confirm={confirm}
      successText="Đã xóa."
      className="inline-flex"
      buttonClassName="btn btn-text !min-h-9 !px-2 !py-1 !text-danger hover:!bg-rose-50"
    />
  );
}

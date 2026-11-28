import { redirect } from "next/navigation";

/** Staff management lives under Tổng quan tabs; keep the old URL working. */
export default function StaffPageRedirect() {
  redirect("/admin?tab=staff");
}

import { authedRoute, json, readJson } from "@/server/http/api";
import { hashPassword, verifyPassword } from "@/server/auth";
import { prisma } from "@/server/db";
import { Problem } from "@/lib/errors";
import { assertStrongPassword } from "@/domain/password";

export const POST = authedRoute(async (req, user) => {
  if (user.isDemo) throw new Problem("Tài khoản demo không đổi mật khẩu được.", 403);

  const body = await readJson(req);
  const currentPassword = typeof body.current_password === "string" ? body.current_password : "";
  const newPassword = assertStrongPassword(body.new_password);
  const confirmPassword = typeof body.confirm_password === "string" ? body.confirm_password : "";

  if (!currentPassword || currentPassword.length > 128) {
    throw new Problem("Vui lòng nhập mật khẩu hiện tại.");
  }
  if (newPassword !== confirmPassword) {
    throw new Problem("Mật khẩu xác nhận không khớp.");
  }
  if (newPassword === currentPassword) {
    throw new Problem("Mật khẩu mới phải khác mật khẩu hiện tại.");
  }

  const row = await prisma.user.findUnique({
    where: { id: user.id },
    select: { passwordHash: true },
  });
  if (!(await verifyPassword(currentPassword, row?.passwordHash ?? null))) {
    throw new Problem("Mật khẩu hiện tại không đúng.", 403);
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(newPassword) },
  });

  return json({ ok: true });
});

import { MIN_PASSWORD } from "@/domain/access";
import { Problem } from "@/lib/errors";

export const MAX_PASSWORD = 128;

/** Shared password rules for self-serve register / change-password (not admin-set passwords). */
export function assertStrongPassword(password: unknown): string {
  if (typeof password !== "string" || password.length < MIN_PASSWORD || password.length > MAX_PASSWORD) {
    throw new Problem(`Mật khẩu từ ${MIN_PASSWORD} đến ${MAX_PASSWORD} ký tự.`);
  }
  if (!/[A-Za-zÀ-ỹ]/.test(password) || !/\d/.test(password)) {
    throw new Problem("Mật khẩu cần có ít nhất một chữ cái và một chữ số.");
  }
  return password;
}

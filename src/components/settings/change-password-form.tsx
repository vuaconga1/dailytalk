"use client";

import { useState, type FormEvent } from "react";
import { api, errorMessage } from "@/client/api";
import { MIN_PASSWORD } from "@/domain/access";
import { MAX_PASSWORD } from "@/domain/password";

export function ChangePasswordForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const currentPassword = String(fd.get("current_password") ?? "");
    const newPassword = String(fd.get("new_password") ?? "");
    const confirmPassword = String(fd.get("confirm_password") ?? "");

    setStatus(null);
    setFieldError(null);

    if (newPassword !== confirmPassword) {
      setFieldError("Mật khẩu xác nhận không khớp.");
      return;
    }
    if (newPassword.length < MIN_PASSWORD || newPassword.length > MAX_PASSWORD) {
      setFieldError(`Mật khẩu mới từ ${MIN_PASSWORD} đến ${MAX_PASSWORD} ký tự.`);
      return;
    }
    if (!/[A-Za-zÀ-ỹ]/.test(newPassword) || !/\d/.test(newPassword)) {
      setFieldError("Mật khẩu mới cần có ít nhất một chữ cái và một chữ số.");
      return;
    }

    setBusy(true);
    try {
      await api("/api/auth/change-password", {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      form.reset();
      setStatus({ ok: true, text: "Đã đổi mật khẩu." });
    } catch (err) {
      setStatus({ ok: false, text: errorMessage(err) });
    } finally {
      setBusy(false);
    }
  }

  function clearMessages() {
    if (fieldError) setFieldError(null);
    if (status) setStatus(null);
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <h3 className="text-lg font-bold">Đổi mật khẩu</h3>
      <p className="mb-5 text-muted">Nhập mật khẩu hiện tại và mật khẩu mới (ít nhất {MIN_PASSWORD} ký tự, có chữ và số).</p>
      <div className="field">
        <label htmlFor="current_password">Mật khẩu hiện tại</label>
        <input
          type="password"
          id="current_password"
          name="current_password"
          required
          maxLength={MAX_PASSWORD}
          autoComplete="current-password"
          onChange={clearMessages}
        />
      </div>
      <div className="field">
        <label htmlFor="new_password">Mật khẩu mới</label>
        <input
          type="password"
          id="new_password"
          name="new_password"
          required
          minLength={MIN_PASSWORD}
          maxLength={MAX_PASSWORD}
          autoComplete="new-password"
          onChange={clearMessages}
        />
      </div>
      <div className="field">
        <label htmlFor="confirm_password">Xác nhận mật khẩu mới</label>
        <input
          type="password"
          id="confirm_password"
          name="confirm_password"
          required
          minLength={MIN_PASSWORD}
          maxLength={MAX_PASSWORD}
          autoComplete="new-password"
          onChange={clearMessages}
        />
      </div>
      <button type="submit" className="btn" disabled={busy}>
        {busy ? "Đang đổi…" : "Đổi mật khẩu"}
      </button>
      {fieldError && (
        <div className="form-error" role="alert">
          {fieldError}
        </div>
      )}
      {status && (
        <div className={status.ok ? "mt-4 text-[13px] text-teal" : "form-error"} role="status">
          {status.text}
        </div>
      )}
    </form>
  );
}

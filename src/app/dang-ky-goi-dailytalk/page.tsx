import type { Metadata } from "next";
import { RegisterForm } from "@/components/register/register-form";

export const metadata: Metadata = {
  title: "Đăng ký gói học DailyTalk · WeWIN",
  description: "Đăng ký gói học WeWIN DailyTalk: nhập thông tin thanh toán / xuất hóa đơn, WeWIN sẽ liên hệ kích hoạt.",
};

/** Public, Google-Forms-style registration page (no login). Linked from the wewin.edu.vn "Đăng ký" menu. */
export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f0ebf8] px-3 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-[640px]">
        <div className="mb-3 overflow-hidden rounded-lg border border-[#dadce0] bg-white">
          <div className="h-2.5 bg-[#673ab7]" />
          <div className="px-6 pb-6 pt-5">
            <h1 className="text-[32px] leading-tight font-normal text-[#202124]">Đăng ký gói học DailyTalk</h1>
            <p className="mt-3 text-sm leading-6 text-[#202124]">
              WeWIN DailyTalk — 15 phút tiếng Anh mỗi ngày. Điền thông tin thanh toán bên dưới, WeWIN sẽ liên hệ để hướng
              dẫn thanh toán và kích hoạt gói học.
            </p>
            <p className="mt-3 border-t border-[#dadce0] pt-3 text-xs text-[#d93025]">* Biểu thị câu hỏi bắt buộc</p>
          </div>
        </div>
        <RegisterForm />
        <p className="mt-6 text-center text-xs text-[#5f6368]">WeWIN Education · backoffice@wewin.edu.vn</p>
      </div>
    </main>
  );
}

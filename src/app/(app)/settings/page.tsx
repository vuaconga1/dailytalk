import { ChangePasswordForm } from "@/components/settings/change-password-form";
import { SettingsForm } from "@/components/settings/settings-form";
import { requirePlan } from "@/server/http/page-guards";
import { prisma } from "@/server/db";

export default async function SettingsPage() {
  const user = await requirePlan();
  const contact = await prisma.user.findUnique({
    where: { id: user.id },
    select: { phone: true, reminderEmail: true },
  });
  const loginEmail = user.isDemo ? "Tài khoản demo" : user.email;

  return (
    <section className="animate-fade-in mx-auto w-full max-w-[850px] pb-12">
      <div className="mb-8 border-b border-[#e2e8f4] pb-6">
        <div className="eyebrow flex items-center gap-2">
          <span className="size-2 rounded-full bg-gold" />
          DUY TRÌ MỘT NHỊP HỌC PHÙ HỢP
        </div>
        <h1 className="page-title mt-1">Giờ học & tài khoản.</h1>
        <p className="mt-2 text-base text-slate-600">
          Cài đặt khung giờ học cố định và bật thông báo nhắc nhở để giữ thói quen mỗi ngày.
        </p>
      </div>

      <div className="space-y-6">
        <SettingsForm
          name={user.name}
          email={loginEmail}
          phone={contact?.phone ?? ""}
          reminderEmail={contact?.reminderEmail || (user.isDemo ? "" : user.email)}
          studyTime={user.profile.study_time}
          reminders={user.profile.reminders}
        />

        {!user.isDemo && <ChangePasswordForm />}
      </div>
    </section>
  );
}

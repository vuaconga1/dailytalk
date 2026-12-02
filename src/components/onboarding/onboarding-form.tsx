"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { api, errorMessage } from "@/client/api";
import { EMAIL_MAX, PHONE_MAX } from "@/domain/contact";
import { isLightPace } from "@/domain/pace";
import { MAX_AGE, MIN_AGE, NAME_MAX } from "@/domain/profile";
import {
  ALL_AUDIENCES,
  ALL_GOALS,
  audienceOptionsFor,
  DURATIONS,
  FREQUENCIES,
  GENDERS,
  goalOptionsFor,
  GRADE_LEVELS,
  INDUSTRIES,
  isTeachingPosition,
  labelOf,
  languageName,
  LANGUAGES,
  LEVELS,
  OTHER,
  TEACHING_PURPOSES,
  type Option,
} from "@/domain/profile-options";

export type OnboardingValues = Form;

type Form = {
  name: string;
  phone: string;
  age: string;
  gender: string;
  industry: string;
  industry_other: string;
  position: string;
  position_other: string;
  audiences: string[];
  goals: string[];
  learning_language: string;
  grade_level: string;
  teaching_purposes: string[];
  self_level: string;
  frequency: string;
  duration_months: string;
  study_time: string;
  reminders: boolean;
  reminder_email: string;
};

const EMPTY: Form = {
  name: "",
  phone: "",
  age: "",
  gender: "",
  industry: "",
  industry_other: "",
  position: "",
  position_other: "",
  audiences: [],
  goals: [],
  learning_language: "",
  grade_level: "",
  teaching_purposes: [],
  self_level: "",
  frequency: "",
  duration_months: "",
  study_time: "20:30",
  reminders: true,
  reminder_email: "",
};

function Chips({ options, value, onChange }: { options: Option[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== o.id) : [...value, o.id])}
            className={`rounded-full border px-3.5 py-2 text-[13px] transition ${
              on ? "border-teal bg-teal text-white" : "border-[#cfdae1] bg-white text-ink hover:border-teal"
            }`}
          >
            {on ? "✓ " : ""}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Choice({ name, options, value, onChange }: { name: string; options: readonly (Option & { description?: string })[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => (
        <label
          key={o.id}
          className={`flex cursor-pointer items-start gap-2.5 rounded-[10px] border p-3 text-sm ${
            value === o.id ? "border-teal bg-teal-soft" : "border-[#cfdae1] bg-white"
          }`}
        >
          <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} required className="mt-0.5 size-4 shrink-0 accent-teal" />
          <span className="min-w-0">
            <b className="block">{o.label}</b>
            {o.description && <small className="text-muted">{o.description}</small>}
          </span>
        </label>
      ))}
    </div>
  );
}

type Props = {
  restart?: boolean;
  /** A trial learner revising a saved profile before paying. */
  editing?: boolean;
  defaultName?: string;
  /** Login email; pre-fills reminder destination until the learner changes it. */
  defaultEmail?: string;
  defaultPhone?: string;
  initial?: Partial<Form>;
};

export function OnboardingForm({
  restart = false,
  editing = false,
  defaultName = "",
  defaultEmail = "",
  defaultPhone = "",
  initial,
}: Props) {
  const router = useRouter();
  const [form, setForm] = useState<Form>(() => {
    const next: Form = {
      ...EMPTY,
      name: defaultName,
      phone: defaultPhone,
      reminder_email: defaultEmail,
      ...initial,
    };
    // Sign-up already collected these. Keep them when a saved profile left the field blank.
    if (!next.name.trim()) next.name = defaultName;
    if (!next.reminder_email.trim()) next.reminder_email = defaultEmail;
    return next;
  });
  const [step, setStep] = useState<"form" | "confirm">("form");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const sector = useMemo(() => INDUSTRIES.find((i) => i.id === form.industry), [form.industry]);
  const industryLabel = form.industry === OTHER ? form.industry_other : sector?.label;
  const positionLabel = form.position === OTHER ? form.position_other : sector?.positions.find((p) => p.id === form.position)?.label;

  const lang = languageName(form.learning_language || "en");

  function review(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.learning_language) return setError("Hãy chọn ngôn ngữ bạn muốn học.");
    if (!form.audiences.length) return setError("Hãy chọn ít nhất một đối tượng giao tiếp.");
    if (!form.goals.length) return setError(`Hãy chọn ít nhất một mục tiêu học ${lang}.`);
    if (isTeachingPosition(form.industry, form.position)) {
      if (!GRADE_LEVELS.some((item) => item.id === form.grade_level)) return setError("Hãy chọn cấp học bạn đang dạy.");
      if (!form.teaching_purposes.length) return setError(`Hãy chọn ít nhất một mục đích học ${lang}.`);
    }
    setError("");
    setStep("confirm");
    window.scrollTo(0, 0);
  }

  async function confirm() {
    setBusy(true);
    setError("");
    try {
      const { next } = await api<{ next?: string }>("/api/onboard", form);
      const dest = typeof next === "string" && next.startsWith("/") ? next : "/onboarding/result";
      router.replace(dest);
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  if (step === "confirm") {
    const rows: [string, string][] = [
      ["Họ và tên", form.name.trim()],
      ["Số điện thoại", form.phone.trim()],
      ["Tuổi", form.age],
      ["Giới tính", labelOf(GENDERS, form.gender) ?? ""],
      ["Công việc", industryLabel ?? ""],
      ["Vị trí", positionLabel ?? ""],
      ["Ngôn ngữ học", labelOf(LANGUAGES, form.learning_language) ?? ""],
      ...(isTeachingPosition(form.industry, form.position)
        ? ([
            [`Mục đích học ${lang}`, form.teaching_purposes.map((id) => TEACHING_PURPOSES.find((item) => item.id === id)?.label ?? id).join(", ")],
            ["Cấp đang dạy", GRADE_LEVELS.find((item) => item.id === form.grade_level)?.label ?? ""],
          ] as [string, string][])
        : []),
      ["Giao tiếp với", form.audiences.map((a) => labelOf(ALL_AUDIENCES, a)).join(", ")],
      ["Mục tiêu", form.goals.map((g) => labelOf(ALL_GOALS, g)).join(", ")],
      ["Trình độ hiện tại", labelOf(LEVELS, form.self_level) ?? ""],
      [`Tần suất dùng ${lang}`, labelOf(FREQUENCIES, form.frequency) ?? ""],
      ["Thời gian học mong muốn", labelOf(DURATIONS, form.duration_months) ?? ""],
      ["Giờ học", `${form.study_time} · ${form.reminders ? "có nhắc học" : "không nhắc"}`],
      ...(form.reminders
        ? ([["Email nhận nhắc", form.reminder_email.trim() || defaultEmail || "—"]] as [string, string][])
        : []),
    ];
    return (
      <div className="card">
        <h2 className="mb-1 text-[25px] font-bold tracking-[-0.5px]">Xác nhận hồ sơ học tập</h2>
        <p className="mb-5 text-muted">WeWIN dùng thông tin này để xếp trình độ ban đầu và gợi ý lộ trình 30 ngày cho bạn.</p>
        <dl className="mb-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {isLightPace({ age: Number(form.age) }) && (
          <p className="note mb-4">
            Lộ trình sẽ theo nhịp nhẹ nhàng hơn: khoảng 5 từ mới cho mỗi 2 ngày học, ít mẫu câu và câu shadowing hơn mỗi buổi.
          </p>
        )}
        {restart && (
          <p className="note mb-4">Hồ sơ mới sẽ thay thế khảo sát cũ và bắt đầu lại lộ trình từ ngày 1.</p>
        )}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-outline" disabled={busy} onClick={() => setStep("form")}>
            ← Sửa thông tin
          </button>
          <button type="button" className="btn" disabled={busy} onClick={confirm}>
            {busy ? "Đang phân tích hồ sơ và tạo lộ trình…" : editing ? "Lưu hồ sơ và tiếp tục thanh toán →" : "Xác nhận và tiếp tục →"}
          </button>
        </div>
        <div className="form-error" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={review} className="card">
      <h2 className="mb-4 text-[clamp(20px,2.2vw,25px)] font-bold tracking-[-0.5px]">01. Công việc của bạn</h2>
      <div className="grid gap-x-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Họ và tên</label>
          <input
            id="name"
            required
            maxLength={NAME_MAX}
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Ví dụ: Nguyễn Văn An"
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Số điện thoại</label>
          <input
            id="phone"
            type="tel"
            required
            maxLength={PHONE_MAX}
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="Ví dụ: 0901234567"
          />
        </div>
        <div className="field">
          <label htmlFor="age">Tuổi</label>
          <input
            id="age"
            type="number"
            inputMode="numeric"
            required
            min={MIN_AGE}
            max={MAX_AGE}
            value={form.age}
            onChange={(e) => set("age", e.target.value)}
            placeholder="Ví dụ: 32"
          />
        </div>
        <div className="field">
          <label htmlFor="gender">Giới tính</label>
          <select id="gender" required value={form.gender} onChange={(e) => set("gender", e.target.value)}>
            <option value="" disabled>
              Chọn giới tính
            </option>
            {GENDERS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="industry">Công việc</label>
          <select
            id="industry"
            required
            value={form.industry}
            onChange={(e) =>
              setForm((f) => {
                const industry = e.target.value;
                const auditIds = new Set(audienceOptionsFor(industry).map((a) => a.id));
                const goalIds = new Set(goalOptionsFor(industry).map((g) => g.id));
                return {
                  ...f,
                  industry,
                  position: "",
                  position_other: "",
                  grade_level: "",
                  teaching_purposes: [],
                  audiences: f.audiences.filter((a) => auditIds.has(a)),
                  goals: f.goals.filter((g) => goalIds.has(g)),
                };
              })
            }
          >
            <option value="" disabled>
              Chọn ngành nghề
            </option>
            {INDUSTRIES.map((i) => (
              <option key={i.id} value={i.id}>
                {i.label}
              </option>
            ))}
          </select>
        </div>
        {form.industry === OTHER && (
          <div className="field">
            <label htmlFor="industry_other">Công việc khác</label>
            <input id="industry_other" required maxLength={100} value={form.industry_other} onChange={(e) => set("industry_other", e.target.value)} placeholder="Ví dụ: Bất động sản" />
          </div>
        )}
        <div className="field">
          <label htmlFor="position">Vị trí</label>
          <select
            id="position"
            required
            disabled={!sector}
            value={form.position}
            onChange={(e) => setForm((f) => ({ ...f, position: e.target.value, grade_level: "", teaching_purposes: [] }))}
          >
            <option value="" disabled>
              {sector ? "Chọn vị trí" : "Chọn công việc trước"}
            </option>
            {sector?.positions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        {form.position === OTHER && (
          <div className="field">
            <label htmlFor="position_other">Vị trí khác</label>
            <input id="position_other" required maxLength={100} value={form.position_other} onChange={(e) => set("position_other", e.target.value)} placeholder="Ví dụ: Chuyên viên pháp chế" />
          </div>
        )}
        {isTeachingPosition(form.industry, form.position) && (
          <>
            <div className="field md:col-span-2">
              <label>Bạn muốn học {lang} để làm gì? (chọn nhiều)</label>
              <Chips options={[...TEACHING_PURPOSES]} value={form.teaching_purposes} onChange={(v) => set("teaching_purposes", v)} />
            </div>
            <div className="field md:col-span-2">
              <label>Bạn đang dạy học sinh cấp nào?</label>
              <Choice name="grade_level" options={GRADE_LEVELS} value={form.grade_level} onChange={(v) => set("grade_level", v)} />
            </div>
          </>
        )}
      </div>

      <h2 className="mt-2 mb-4 border-t border-[#e2e8f4] pt-6 text-[clamp(20px,2.2vw,25px)] font-bold tracking-[-0.5px]">02. Nhu cầu học ngoại ngữ</h2>
      <div className="field">
        <label>Bạn muốn học ngôn ngữ nào?</label>
        <Choice name="learning_language" options={LANGUAGES} value={form.learning_language} onChange={(v) => set("learning_language", v)} />
      </div>
      <div className="field">
        <label>Bạn muốn học {lang} để giao tiếp với ai? (chọn nhiều)</label>
        <Chips options={audienceOptionsFor(form.industry)} value={form.audiences} onChange={(v) => set("audiences", v)} />
      </div>
      <div className="field">
        <label>Mục tiêu học {lang} (chọn nhiều)</label>
        <Chips options={goalOptionsFor(form.industry)} value={form.goals} onChange={(v) => set("goals", v)} />
      </div>
      <div className="field">
        <label>Trình độ hiện tại</label>
        <Choice name="self_level" options={LEVELS} value={form.self_level} onChange={(v) => set("self_level", v)} />
      </div>
      <div className="field">
        <label>Tần suất sử dụng {lang}</label>
        <Choice name="frequency" options={FREQUENCIES} value={form.frequency} onChange={(v) => set("frequency", v)} />
      </div>

      <h2 className="mt-2 mb-4 border-t border-[#e2e8f4] pt-6 text-[clamp(20px,2.2vw,25px)] font-bold tracking-[-0.5px]">03. Một cuộc hẹn với chính mình</h2>
      <div className="field">
        <label>Thời gian học mong muốn</label>
        <div className="grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 sm:grid-cols-6">
          {DURATIONS.map((o) => (
            <label
              key={o.id}
              className={`flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] border p-3 text-sm font-semibold ${
                form.duration_months === o.id ? "border-teal bg-teal-soft" : "border-[#cfdae1] bg-white"
              }`}
            >
              <input
                type="radio"
                name="duration_months"
                checked={form.duration_months === o.id}
                onChange={() => set("duration_months", o.id)}
                required
                className="size-4 shrink-0 accent-teal"
              />
              {o.label}
            </label>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="study_time">Giờ học hằng ngày (giờ Việt Nam)</label>
        <input id="study_time" type="time" required value={form.study_time} onChange={(e) => set("study_time", e.target.value)} />
      </div>
      <label className="check">
        <input type="checkbox" checked={form.reminders} onChange={(e) => set("reminders", e.target.checked)} />
        Nhắc tôi trước giờ học mỗi ngày.
      </label>
      {form.reminders && (
        <div className="field mt-3">
          <label htmlFor="reminder_email">Email nhận nhắc học</label>
          <input
            id="reminder_email"
            type="email"
            maxLength={EMAIL_MAX}
            autoComplete="email"
            value={form.reminder_email}
            onChange={(e) => set("reminder_email", e.target.value)}
            placeholder={defaultEmail || "you@example.com"}
          />
          <p className="note mt-2">Mặc định là email đăng nhập. Chỉ đổi nếu bạn muốn nhận nhắc ở địa chỉ khác.</p>
        </div>
      )}
      <label className="check mt-3">
        <input type="checkbox" required defaultChecked={editing} />
        Tôi đồng ý để WeWIN lưu hồ sơ và kết quả học tập nhằm cá nhân hóa lộ trình của tôi.
      </label>
      <button type="submit" className="btn mt-6 w-full sm:w-auto">
        Xem lại hồ sơ →
      </button>
      <div className="form-error" role="alert">
        {error}
      </div>
    </form>
  );
}

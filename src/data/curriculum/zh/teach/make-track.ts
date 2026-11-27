import type { CurriculumDay, GradeTrack } from "@/domain/curriculum/types";
import { day } from "./lesson";
import { PACKS } from "./packs";
import { SHARED_DAYS } from "./shared-days";
import type { SubjectSpec } from "./subjects";
import { threadDays } from "./thread-days";

function ideaDay(spec: SubjectSpec): CurriculumDay {
  const [a, b, c, d] = spec.slots;
  return day({
    title: spec.ideaTitle,
    situation: spec.ideaSituation,
    skill: "structure",
    focus: spec.ideaFocus,
    goal: spec.ideaGoal,
    words: spec.words,
    frames: [
      {
        en: "今天的新内容是……",
        vi: "Ý mới hôm nay là …",
        structure: "今天的新内容是 + 名词短语",
        usage: "Giới thiệu một ý mới trước khi giảng. 是 nối với tên khái niệm, không thêm động từ giữa.",
      },
      {
        en: "我给你看……",
        vi: "Để tôi chỉ bạn …",
        structure: "我给你看 + 名词短语",
        usage: "给 + người + động từ: 给你看. Sau 看 đặt thứ cần chỉ, không nói 给我看给你.",
      },
      {
        en: "一个简单的例子是……",
        vi: "Một ví dụ đơn giản là …",
        structure: "一个简单的例子是 + 名词短语",
        usage: "例子 là danh từ số lượng, 一个 đứng trước. 是 + ví dụ cụ thể ngay sau ý mới.",
      },
      {
        en: "你能说……吗？",
        vi: "Bạn nói … được không?",
        structure: "你能说 + 词语 + 吗？",
        usage: "能 + động từ hỏi khả năng. 说 trực tiếp với từ vừa học; 吗 khép câu hỏi.",
      },
    ],
    lines: [
      "今天有什么新内容？",
      `今天的新内容是${a}。`,
      "你能给我们看一下吗？",
      `我给你看${b}。`,
      "能举个例子吗？",
      `一个简单的例子是${c}。`,
      "这个怎么说？",
      `你能说${d}吗？`,
    ],
  });
}

export function makeTrack(spec: SubjectSpec): GradeTrack {
  const thread = threadDays(spec.aboutZh, spec.aboutVi, spec.checkExtra);
  const days = Array.from({ length: 30 }, (_, index) => {
    const n = index + 1;
    if (n === 5) return ideaDay(spec);
    return thread[n] ?? SHARED_DAYS[n];
  });
  if (days.some((item) => !item)) throw new Error(`Missing day in ${spec.className}`);
  return {
    grade: spec.grade,
    className: spec.className,
    gradeLabel: spec.gradeLabel,
    people: spec.grade === "preschool" ? { customers: ["小朋友", "bé"] } : undefined,
    days,
    packs: PACKS,
  };
}
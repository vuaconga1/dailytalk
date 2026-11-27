import type { Cluster } from "@/domain/curriculum/types";
import { makeTrack } from "./teach/make-track";
import { SUBJECTS } from "./teach/subjects";

const preschool = makeTrack(SUBJECTS.litPreschool);
const primary = makeTrack(SUBJECTS.litPrimary);
const lowerSecondary = makeTrack(SUBJECTS.litLower);
const upperSecondary = makeTrack(SUBJECTS.litUpper);

export const literatureZh: Cluster = {
  id: "literature",
  label: "Giảng dạy Văn",
  summary: "giảng bài, giao bài và trao đổi về môn Văn với học sinh, phụ huynh, đồng nghiệp và quản lý",
  people: {
    customers: ["学生", "học sinh"],
    partners: ["家长", "phụ huynh"],
    managers: ["教学主管", "quản lý học thuật"],
    colleagues: ["同事", "đồng nghiệp"],
  },
  vars: { class: "课", grade: "八年级" },
  days: lowerSecondary.days,
  tracks: {
    preschool,
    primary,
    lower_secondary: lowerSecondary,
    upper_secondary: upperSecondary,
  },
};
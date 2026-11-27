import type { DayPack } from "@/domain/curriculum/types";
import { day } from "./lesson";
import { SHARED_DAYS } from "./shared-days";

/** Day 25 cannot reuse phrasing already in the base education cluster wording. */
const lateWork = day({
  title: "谈迟交作业",
  situation: "Nói với {person_vi} về bài nộp muộn trong {class}",
  skill: "politeness",
  focus: "Nhắc bài muộn rõ hạn",
  goal: "Nói bài còn thiếu, hạn ngày mai và chỗ để bài",
  words: [
    ["迟交作业", "chí jiāo zuò yè", "n", "bài nộp muộn"],
    ["明天带来", "míng tiān dài lái", "phr", "mang đến vào ngày mai"],
    ["仍要交", "réng yào jiāo", "phr", "vẫn còn đến hạn"],
    ["缺交部分", "quē jiāo bù fen", "n", "bài còn thiếu"],
    ["门口旁", "mén kǒu páng", "phr", "để cạnh cửa"],
  ],
  frames: [
    { en: "这份迟交作业……", vi: "Bài nộp muộn này thì …", structure: "这份迟交作业 + 谓语", usage: "这份 chỉ một bài cụ thể. Mở chuyện nhẹ nhàng." },
    { en: "请明天早上带来……", vi: "Hãy mang đến vào ngày mai …", structure: "请明天早上带来", usage: "请 + thời gian + động từ. 早上 có thể bỏ nếu không cần." },
    { en: "仍要交，所以……", vi: "Bài vẫn đến hạn, vì vậy …", structure: "仍要交，所以 + 小句", usage: "所以 nối việc cần làm. 仍 = vẫn." },
    { en: "把缺交部分放在……", vi: "Để bài còn thiếu …", structure: "把缺交部分放在 + 地点", usage: "把 + object + 放在 + 地方." },
  ],
  lines: [
    "我忘了带作业。",
    "这份迟交作业仍要交。",
    "您什么时候要？",
    "请明天早上带来。记得明天带来。",
    "会不会太迟？",
    "仍要交，所以我明天可以收。",
    "放哪里？",
    "把缺交部分放在门口旁。",
  ],
});

/** Student lessons that replace adult education days when that purpose is off. */
export const educationStudentSlots: DayPack = {
  15: SHARED_DAYS[15],
  16: SHARED_DAYS[16],
  17: SHARED_DAYS[17],
  18: SHARED_DAYS[18],
  19: SHARED_DAYS[19],
  20: SHARED_DAYS[20],
  21: SHARED_DAYS[21],
  25: lateWork,
  27: SHARED_DAYS[27],
};
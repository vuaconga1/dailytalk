import type { GradeId } from "@/domain/curriculum/types";
import type { Word } from "./lesson";

export type SubjectSpec = {
  grade: GradeId;
  className: string;
  gradeLabel: string;
  aboutZh: string;
  aboutVi: string;
  ideaTitle: string;
  ideaSituation: string;
  ideaFocus: string;
  ideaGoal: string;
  words: Word[];
  slots: [string, string, string, string];
  checkExtra?: Word;
};

const idea = (
  partial: Omit<SubjectSpec, "ideaFocus" | "ideaGoal"> & { focus: string; goal: string },
): SubjectSpec => ({
  ...partial,
  ideaFocus: partial.focus,
  ideaGoal: partial.goal,
});

export const SUBJECTS = {
  litPreschool: idea({
    grade: "preschool",
    className: "绘本时间",
    gradeLabel: "preschool",
    aboutZh: "善良的小动物",
    aboutVi: "con vật tốt bụng",
    ideaTitle: "讲解绘本",
    ideaSituation: "Giải thích sách tranh, nhân vật và vần trong {class} cho {person_vi}",
    focus: "Chỉ tranh, nhân vật, vần, cảm xúc và con rối",
    goal: "Giới thiệu sách tranh bằng một nhân vật, một vần và cảm xúc",
    words: [
      ["绘本", "huì běn", "n", "sách tranh"],
      ["人物", "rén wù", "n", "nhân vật"],
      ["韵律", "yùn lǜ", "n", "vần điệu"],
      ["感受", "gǎn shòu", "n", "cảm xúc"],
      ["手偶", "shǒu ǒu", "n", "con rối tay"],
    ],
    slots: ["绘本", "这个人物", "这段韵律", "感受和手偶"],
  }),
  litPrimary: idea({
    grade: "primary",
    className: "三年级阅读课",
    gradeLabel: "grade 3",
    aboutZh: "整个故事",
    aboutVi: "cả câu chuyện",
    ideaTitle: "讲解故事结构",
    ideaSituation: "Giải thích mở đầu, nhân vật, bối cảnh và câu trong {class}",
    focus: "Nói mở đầu, nhân vật, bối cảnh, câu và trang",
    goal: "Chỉ mở đầu câu chuyện, nhân vật, bối cảnh và một câu trên trang",
    words: [
      ["开头", "kāi tóu", "n", "phần mở đầu"],
      ["人物", "rén wù", "n", "nhân vật"],
      ["背景", "bèi jǐng", "n", "bối cảnh"],
      ["句子", "jù zi", "n", "câu"],
      ["这一页", "zhè yī yè", "n", "trang này"],
    ],
    slots: ["故事开头", "主要人物", "故事背景", "这一页的句子"],
  }),
  litLower: idea({
    grade: "lower_secondary",
    className: "八年级文学课",
    gradeLabel: "grade 8",
    aboutZh: "情节和主题",
    aboutVi: "cốt truyện và chủ đề",
    ideaTitle: "讲解情节、人物和主题",
    ideaSituation: "Giải thích cốt truyện, nhân vật, chủ đề, câu trích và đoạn văn trong {class}",
    focus: "Năm từ văn học của bài truyện lớp 8",
    goal: "Nêu cốt truyện, nhân vật, chủ đề, một câu trích và đoạn văn",
    words: [
      ["情节", "qíng jié", "n", "cốt truyện"],
      ["人物", "rén wù", "n", "nhân vật"],
      ["主题", "zhǔ tí", "n", "chủ đề"],
      ["引语", "yǐn yǔ", "n", "câu trích"],
      ["段落", "duàn luò", "n", "đoạn văn"],
    ],
    slots: ["情节", "主要人物", "主题", "引语和段落"],
  }),
  litUpper: idea({
    grade: "upper_secondary",
    className: "十一年级文学课",
    gradeLabel: "grade 11",
    aboutZh: "中心论点",
    aboutVi: "luận điểm",
    ideaTitle: "讲解论点和叙事者",
    ideaSituation: "Giải thích luận điểm, dẫn chứng, người kể, biểu tượng và giọng điệu trong {class}",
    focus: "Năm từ của đoạn trích lớp 11",
    goal: "Nêu luận điểm, dẫn chứng, người kể, một biểu tượng và giọng điệu",
    words: [
      ["论点", "lùn diǎn", "n", "luận điểm"],
      ["论据", "lùn jù", "n", "dẫn chứng"],
      ["叙事者", "xù shì zhě", "n", "người kể chuyện"],
      ["象征", "xiàng zhēng", "n", "biểu tượng"],
      ["语气", "yǔ qì", "n", "giọng điệu"],
    ],
    slots: ["中心论点", "主要论据", "叙事者", "象征和语气"],
  }),
  mathPreschool: idea({
    grade: "preschool",
    className: "数数时间",
    gradeLabel: "preschool",
    aboutZh: "数到五",
    aboutVi: "đếm đến năm",
    ideaTitle: "讲解数数与形状",
    ideaSituation: "Giải thích đếm, hình tròn, hình vuông, hơn và quy luật trong {class}",
    focus: "Đếm và gọi tên hình",
    goal: "Chỉ cách đếm, hình tròn, hình vuông, hơn và một quy luật",
    words: [
      ["数数", "shǔ shù", "v", "đếm"],
      ["圆形", "yuán xíng", "n", "hình tròn"],
      ["正方形", "zhèng fāng xíng", "n", "hình vuông"],
      ["更多", "gèng duō", "adv", "nhiều hơn"],
      ["规律", "guī lǜ", "n", "quy luật, họa tiết lặp"],
    ],
    slots: ["怎么数数", "圆形", "正方形", "更多和一条规律"],
  }),
  mathPrimary: idea({
    grade: "primary",
    className: "三年级数学课",
    gradeLabel: "grade 3",
    aboutZh: "二十以内的加法",
    aboutVi: "cộng trong phạm vi hai mươi",
    ideaTitle: "讲解加减法",
    ideaSituation: "Giải thích cộng, trừ, bài toán lời văn, giá trị vị trí và một nửa trong {class}",
    focus: "Cộng trừ và một bài toán lời văn",
    goal: "Chỉ cộng, trừ, bài toán lời văn, giá trị vị trí và một nửa",
    words: [
      ["加法", "jiā fǎ", "n", "phép cộng"],
      ["减法", "jiǎn fǎ", "n", "phép trừ"],
      ["应用题", "yìng yòng tí", "n", "bài toán lời văn"],
      ["数位", "shù wèi", "n", "giá trị vị trí"],
      ["一半", "yí bàn", "n", "một nửa"],
    ],
    slots: ["怎么加法", "怎么减法", "一道应用题", "一半这个数位的值"],
  }),
  mathLower: idea({
    grade: "lower_secondary",
    className: "八年级数学课",
    gradeLabel: "grade 8",
    aboutZh: "方程",
    aboutVi: "phương trình",
    ideaTitle: "讲解方程",
    ideaSituation: "Giải thích phương trình, ẩn, phân số, phần trăm và biểu đồ cột trong {class}",
    focus: "Phương trình và các từ toán lớp 8",
    goal: "Nêu phương trình, ẩn, phân số, phần trăm và biểu đồ cột",
    words: [
      ["方程", "fāng chéng", "n", "phương trình"],
      ["未知数", "wèi zhī shù", "n", "ẩn, biến"],
      ["分数", "fēn shù", "n", "phân số"],
      ["百分数", "bǎi fēn shù", "n", "phần trăm"],
      ["条形图", "tiáo xíng tú", "n", "biểu đồ cột"],
    ],
    slots: ["方程", "未知数", "分数", "百分数和条形图"],
    checkExtra: ["面积", "miàn jī", "n", "diện tích"],
  }),
  mathUpper: idea({
    grade: "upper_secondary",
    className: "十一年级数学课",
    gradeLabel: "grade 11",
    aboutZh: "函数",
    aboutVi: "hàm số",
    ideaTitle: "讲解函数与图像",
    ideaSituation: "Giải thích hàm số, đồ thị, giao điểm, tập xác định và đường thẳng trong {class}",
    focus: "Hàm số bậc nhất và đồ thị",
    goal: "Nêu hàm số, đồ thị, giao điểm, tập xác định và đường thẳng",
    words: [
      ["函数", "hán shù", "n", "hàm số"],
      ["图像", "tú xiàng", "n", "đồ thị"],
      ["截距", "jié jù", "n", "giao điểm"],
      ["定义域", "dìng yì yù", "n", "tập xác định"],
      ["直线", "zhí xiàn", "n", "đường thẳng"],
    ],
    slots: ["函数", "图像", "截距", "定义域和直线"],
  }),
} satisfies Record<string, SubjectSpec>;
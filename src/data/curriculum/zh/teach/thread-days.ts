import type { CurriculumDay } from "@/domain/curriculum/types";
import type { Word } from "./lesson";
import { day } from "./lesson";

/** Days 8, 10, 12 and 24. The same headwords in every track; the thread phrase changes. */
export function threadDays(aboutZh: string, aboutVi: string, checkExtra?: Word): Record<number, CurriculumDay> {
  const checkWords: Word[] = [
    ["小测验", "xiǎo cè yàn", "n", "bài kiểm tra ngắn"],
    ["第一题", "dì yī tí", "n", "câu một"],
    ["第二题", "dì èr tí", "n", "câu hai"],
    ["写下来", "xiě xià lái", "phr", "viết ra"],
    checkExtra ?? ["交给我", "jiāo gěi wǒ", "phr", "đưa cho tôi"],
  ];
  const last = checkExtra ? `写下来并出示你的${checkExtra[0]}。` : "写下来并交给我。";
  return {
    8: day({
      title: "点评作业",
      situation: `Nhận xét bài của {person_vi} về ${aboutVi} trong {class}`,
      skill: "politeness",
      focus: "Khen một phần và chỉ một lỗi nhỏ",
      goal: "Chỉ phần mạnh, một lỗi nhỏ và lời khích lệ làm tốt hơn",
      words: [
        ["清楚答案", "qīng chu dá àn", "n", "câu trả lời rõ"],
        ["亮点", "liàng diǎn", "n", "phần mạnh"],
        ["小差错", "xiǎo chā cuò", "n", "lỗi nhỏ"],
        ["做得更好", "zuò de gèng hǎo", "phr", "làm tốt hơn"],
        ["为你骄傲", "wèi nǐ jiāo ào", "phr", "tự hào về"],
      ],
      frames: [
        { en: "我喜欢你的……", vi: "Tôi thích … của bạn", structure: "我喜欢你的 + 名词", usage: "你的 đứng trước phần được khen. Không nói 我喜欢你 của XXX khi muốn khen bài." },
        { en: "亮点是……", vi: "Phần mạnh là …", structure: "亮点是 + 名词短语", usage: "是 + một điểm cụ thể. Chỉ một phần, không liệt kê nhiều lỗi." },
        { en: "有一处……", vi: "Có một …", structure: "有一处 + 名词", usage: "有一处 nhẹ hơn 你错了. Dùng với lỗi nhỏ." },
        { en: "你能做得更好，而且……", vi: "Bạn có thể làm tốt hơn, và …", structure: "你能做得更好，而且 + 分句", usage: "而且 nối lời khích lệ. Không dùng 所以 thay cho 而且 ở đây." },
      ],
      lines: [
        "我的作业还行吗？",
        "我喜欢你的清楚答案。",
        "哪部分最好？",
        `亮点是${aboutZh}。`,
        "我漏了什么吗？",
        "有一处小差错。",
        "我要停吗？",
        "你能做得更好，而且我为你骄傲。",
      ],
    }),
    10: day({
      title: "回答学生的问题",
      situation: `Trả lời câu hỏi của {person_vi} về ${aboutVi} trong {class}`,
      skill: "listening",
      focus: "Trả lời ngắn và mời hỏi lại",
      goal: "Khen câu hỏi, trả lời ngắn và mời hỏi lại trên lớp",
      words: [
        ["好问题", "hǎo wèn tí", "n", "câu hỏi hay"],
        ["简短回答", "jiǎn duǎn huí dá", "n", "câu trả lời ngắn"],
        ["因为", "yīn wèi", "prep", "vì"],
        ["在课堂上", "zài kè táng shàng", "phr", "trên lớp"],
        ["再问一遍", "zài wèn yí biàn", "phr", "hỏi lại"],
      ],
      frames: [
        { en: "这是一个……", vi: "Đó là một …", structure: "这是一个 + 名词", usage: "这是一个好问题 khen trước khi trả lời. 一个 đứng trước danh từ." },
        { en: "简短回答是……", vi: "Câu trả lời ngắn là …", structure: "简短回答是 + 名词短语", usage: "是 + một ý duy nhất. Tránh câu dài sau 简短." },
        { en: "这是因为……", vi: "Đó là vì …", structure: "这是因为 + 名词 / 小句", usage: "因为 trong tiếng Trung hay đứng đầu lý do. 这是因为 nối với ví dụ vừa nêu." },
        { en: "请在课堂上再问……", vi: "Hãy hỏi lại …", structure: "请在课堂上再问 + 吗句", usage: "请 + mềm hơn 必须. 在课堂上 chỉ địa điểm." },
      ],
      lines: [
        "我可以问个问题吗？",
        "这是一个好问题。",
        "核心是什么？",
        `简短回答是${aboutZh}。`,
        "为什么是这样？",
        "这是因为这个例子。",
        "我能待会儿再问吗？",
        "请在课堂上再问一遍。",
      ],
    }),
    12: day({
      title: "布置下次练习",
      situation: `Giao bài luyện về ${aboutVi} cho {person_vi} sau {class}`,
      skill: "structure",
      focus: "Giao bài nhà rõ số lượng",
      goal: "Nói bài tối nay, số câu, trang bắt đầu và lúc mang trả",
      words: [
        ["今晚作业", "jīn wǎn zuò yè", "n", "bài tối nay"],
        ["五道题", "wǔ dào tí", "n", "năm câu"],
        ["第一页", "dì yī yè", "n", "trang một"],
        ["带回来", "dài huí lái", "phr", "mang trả lại"],
        ["下节课", "xià jié kè", "n", "buổi học sau"],
      ],
      frames: [
        { en: "今晚作业是关于……", vi: "Bài tối nay nói về …", structure: "今晚作业是关于 + 名词", usage: "关于 + chủ đề. 今晚作业 cụm ngắn." },
        { en: "做五道题……", vi: "Làm năm câu …", structure: "做五道题 + 时间副词", usage: "做 + số lượng + 道题. 今晚 đứng cuối nếu cần." },
        { en: "从……开始", vi: "Bắt đầu ở …", structure: "从 + 页码 + 开始", usage: "从第一页开始 là cụm cố định. Không đảo 开始从." },
        { en: "把作业带回来……", vi: "Mang bài trả lại …", structure: "把作业带回来 + 时间", usage: "把 + 作业 + 带回来. 下节课 là thời hạn nộp." },
      ],
      lines: [
        "今晚要做什么？",
        `今晚作业是关于${aboutZh}。`,
        "要做多少？",
        "做五道题，今晚完成。",
        "从哪开始？",
        "从第一页开始。",
        "什么时候交？",
        "把作业带回来，下节课。",
      ],
    }),
    24: day({
      title: "进行小测验",
      situation: `Kiểm tra ngắn {person_vi} về ${aboutVi} trong {class}`,
      skill: "vocabulary",
      focus: "Bài kiểm tra hai câu, đúng mức bài đang học",
      goal: "Nói đây là bài kiểm tra ngắn và cách nộp",
      words: checkWords,
      frames: [
        { en: "这是一次……", vi: "Đây là một …", structure: "这是一次 + 名词", usage: "这是一次小测验 báo loại bài. 一次 đi với sự kiện ngắn." },
        { en: "第一题是关于……", vi: "Câu một nói về …", structure: "第一题是关于 + 名词", usage: "关于 + chủ đề câu một. Giữ ngắn." },
        { en: "第二题是……", vi: "Câu hai thì …", structure: "第二题是 + 形容词", usage: "是 + tính từ mô tả câu hai. 短的 / 简单的." },
        { en: "写下来并……", vi: "Viết ra và …", structure: "写下来并 + 动词", usage: "并 nối hai việc: viết và nộp." },
      ],
      lines: ["这是考试吗？", "这是一次小测验。", "第一题是什么？", `第一题是关于${aboutZh}。`, "第二题呢？", "第二题是短一些的。", "交在哪里？", last],
    }),
  };
}
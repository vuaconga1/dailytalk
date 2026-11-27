/**
 * Generates engineering, logistics, hospitality overlay JSON (30 days each).
 * Run: npx tsx scripts/zh-overlay/gen-remaining.mts
 */
import fs from "node:fs";
import path from "node:path";
import { usesFrame } from "../../src/domain/frames.ts";

type Day = {
  title: string;
  words: [string, string, string, string][];
  frames: { en: string; vi: string; structure: string; usage: string }[];
  dialogue: string[];
  roleplay: [string, string, string];
};

function mk(
  title: string,
  words: [string, string, string, string][],
  frames: { en: string; vi: string; structure: string; usage: string }[],
  dialogue: string[],
  roleplay: [string, string, string],
): Day {
  for (const f of frames) {
    if (!f.en.includes("…")) throw new Error(`frame missing … in ${title}: ${f.en}`);
    const learner = dialogue.filter((_, i) => i % 2 === 1);
    if (!learner.some((l) => usesFrame(f.en, l))) throw new Error(`frame unused in ${title}: ${f.en}`);
  }
  const j = dialogue.join("");
  for (const [w] of words) if (!j.includes(w)) throw new Error(`word missing in ${title}: ${w}`);
  return { title, words, frames, dialogue, roleplay };
}

const engineering: Day[] = [
  mk(
    "入职第一天自我介绍",
    [
      ["第一天", "dì yī tiān", "n", "ngày đầu tiên"],
      ["班次", "bān cì", "n", "ca làm việc"],
      ["部门", "bù mén", "n", "bộ phận"],
      ["参观", "cān guān", "v", "tham quan, dẫn xem"],
      ["休息", "xiū xi", "n", "giờ nghỉ"],
    ],
    [
      { en: "您好，我是…，新来的…", vi: "Chào, tôi là …, … mới", structure: "您好，我是 + 名，新来的 + 职位", usage: "新来的 chỉ vị trí mới vào." },
      { en: "我将在…工作", vi: "Tôi sẽ làm ở …", structure: "我将在 + 班组 + 工作", usage: "将在 = sẽ làm ở." },
      { en: "您能告诉我…该问谁吗？", vi: "Ai phụ trách …?", structure: "您能告诉我 + 事项 + 该问谁吗？", usage: "该问谁 hỏi đúng người." },
      { en: "很高兴认识您。我很期待…", vi: "Vui được gặp, mong được …", structure: "很高兴认识您。我很期待 + 共事", usage: "期待 + V / 名词." },
    ],
    [
      "您好，我们好像没见过。您是新来的吗？",
      "是的。您好，我是小鸿，新来的{job}。今天是我的第一天。",
      "欢迎。您上哪个班次？",
      "我将在您的早班团队工作。",
      "我们部门有十二个人。有问题吗？",
      "有。您能告诉我安全规章该问谁吗？",
      "问我或阿梅。休息后我可以带您参观。",
      "谢谢。很高兴认识您。我很期待和大家共事。",
    ],
    ["入职第一天遇见你的{a_person}", "Giới thiệu tên, ca, hỏi người phụ trách an toàn, dùng đủ 4 mẫu", "您好，没见过您。您是新人吗？"],
  ),
  mk(
    "听从工作指令",
    [
      ["指令", "zhǐ lìng", "n", "chỉ thị"],
      ["重复", "chóng fù", "v", "nhắc lại"],
      ["确认", "què rèn", "v", "xác nhận"],
      ["顺序", "shùn xù", "n", "thứ tự"],
      ["明白", "míng bái", "v", "hiểu rõ"],
    ],
    [
      { en: "请重复一下…", vi: "Nhắc lại …", structure: "请重复一下 + 指令", usage: "重复一下 xác nhận nghe đúng." },
      { en: "第一步是…", vi: "Bước một là …", structure: "第一步是 + 动作", usage: "第一步 mở quy trình." },
      { en: "然后我…", vi: "Sau đó tôi …", structure: "然后我 + 动词", usage: "然后 = tiếp theo." },
      { en: "我这样理解对吗？", vi: "Tôi hiểu đúng không?", structure: "我这样理解对吗？", usage: "这样理解 xác nhận." },
    ],
    [
      "上午任务是装面板。听我指令。",
      "请重复一下任务：装十个面板。",
      "对。第一步是检查零件。",
      "然后我清洁表面再固定。",
      "顺序呢？",
      "检查、清洁、固定。明白了吗？",
      "我这样理解对吗？",
      "对。开始吧。",
    ],
    ["上午布置任务的{a_person}", "Nhắc lại chỉ thị, nêu thứ tự và xác nhận hiểu, dùng đủ 4 mẫu", "听好上午指令。重复一遍给我听。"],
  ),
  mk(
    "谈工具和安全装备",
    [
      ["扳手", "bān shǒu", "n", "cờ lê"],
      ["护目镜", "hù mù jìng", "n", "kính bảo hộ"],
      ["手套", "shǒu tào", "n", "găng tay"],
      ["磨损", "mó sǔn", "adj", "mòn, hư"],
      ["领取", "lǐng qǔ", "v", "nhận, lấy"],
    ],
    [
      { en: "我需要…", vi: "Tôi cần …", structure: "我需要 + 工具", usage: "需要清单工具." },
      { en: "请佩戴…", vi: "Hãy đeo …", structure: "请佩戴 + 护具", usage: "佩戴 = mang/đeo." },
      { en: "这把…有点磨损", vi: "Cái này hơi mòn", structure: "这把 + 工具 + 有点磨损", usage: "有点磨损 báo hư." },
      { en: "我去领取新的…", vi: "Tôi đi lấy cái mới", structure: "我去领取新的 + 工具", usage: "领取 = nhận kho." },
    ],
    [
      "你要做组装，工具齐吗？",
      "我需要大扳手和小扳手。",
      "安全装备呢？",
      "请佩戴护目镜和手套，这边有。",
      "这把扳手能用吗？",
      "这把扳手有点磨损，别用。",
      "那我换一把？",
      "我去领取新的扳手，马上回来。",
    ],
    ["工具间的{a_person}", "Nói cần gì, đeo bảo hộ, báo đồ mòn và đi nhận mới, dùng đủ 4 mẫu", "去组装线前，说说要什么工具和安全装备。"],
  ),
  mk(
    "理解安全规则",
    [
      ["规章", "guī zhāng", "n", "quy định"],
      ["禁止", "jìn zhǐ", "v", "cấm"],
      ["必须", "bì xū", "v", "phải"],
      ["消防", "xiāo fáng", "n", "PCCC"],
      ["出口", "chū kǒu", "n", "lối thoát"],
    ],
    [
      { en: "根据规章，…", vi: "Theo quy định …", structure: "根据规章，+ 规则", usage: "根据规章 = theo quy chế." },
      { en: "这里禁止…", vi: "Cấm … ở đây", structure: "这里禁止 + 动作", usage: "禁止 + V." },
      { en: "您必须…", vi: "Anh/chị phải …", structure: "您必须 + 安全动作", usage: "必须 = bắt buộc." },
      { en: "紧急出口在…", vi: "Lối thoát ở …", structure: "紧急出口在 + 方位", usage: "在 + 地点." },
    ],
    [
      "先看安全规章。有问题吗？",
      "根据规章，区域内要限速吗？",
      "对，叉车道限速五公里。",
      "能抽烟吗？",
      "这里禁止吸烟，任何地方都不行。",
      "防护呢？",
      "您必须戴安全帽和反光背心。",
      "着火去哪？",
      "紧急出口在东边墙上，跟我走一次。",
    ],
    ["安全培训的{a_person}", "Hỏi quy định, cấm, bắt buộc và lối thoát, dùng đủ 4 mẫu", "安全规章十分钟讲完。有不懂的吗？"],
  ),
  mk(
    "请对方重复一遍",
    [
      ["再说", "zài shuō", "v", "nói lại"],
      ["慢点", "màn diǎn", "adv", "chậm lại"],
      ["噪音", "zào yīn", "n", "tiếng ồn"],
      ["号码", "hào mǎ", "n", "số máy / mã"],
      ["写下来", "xiě xià lái", "phr", "ghi lại"],
    ],
    [
      { en: "不好意思，请再说一遍…", vi: "Nhờ nói lại …", structure: "不好意思，请再说一遍 + 内容", usage: "再说一遍 lịch sự." },
      { en: "请慢一点…", vi: "Nói chậm …", structure: "请慢一点 + 念数字", usage: "慢一点 cho nghe rõ." },
      { en: "这边噪音大", vi: "Ồn quá", structure: "这边噪音大", usage: "Giải thích nghe kém." },
      { en: "我写下来：…", vi: "Tôi ghi: …", structure: "我写下来： + 数字", usage: "写下来 xác nhận." },
    ],
    [
      "零件号是B三四五六七。",
      "不好意思，请再说一遍号码。",
      "B三四五六七。",
      "车间太吵。请慢一点念号码。",
      "好。B——三——四——五——六——七。",
      "嗯，这边噪音大。",
      "我再念一次。",
      "我写下来：B三四五六七。对吗？",
    ],
    ["打电话下订单的{a_person}", "Nhờ lặp lại, nói chậm, nói ồn và ghi lại, dùng đủ 4 mẫu", "零件号是B三四五六七。记下了吗？"],
  ),
  mk(
    "报告小问题",
    [
      ["渗漏", "shèn lòu", "n", "rò rỉ"],
      ["异响", "yì xiǎng", "n", "tiếng lạ"],
      ["轻微", "qīng wēi", "adj", "nhẹ"],
      ["记录", "jì lù", "v", "ghi chép"],
      ["上报", "shàng bào", "v", "báo cấp trên"],
    ],
    [
      { en: "我发现…有…", vi: "Tôi thấy … có …", structure: "我发现 + 设备 + 有 + 问题", usage: "发现 báo quan sát." },
      { en: "看起来不严重", vi: "Không nghiêm trọng", structure: "看起来不严重", usage: "看起来 = có vẻ." },
      { en: "我已记录在…", vi: "Tôi đã ghi …", structure: "我已记录在 + 日志", usage: "已记录 = đã log." },
      { en: "需要我上报…吗？", vi: "Có cần báo … không?", structure: "需要我上报 + 主管 + 吗？", usage: "上报 = escalate." },
    ],
    [
      "三号泵怎么样？",
      "我发现三号泵有轻微渗漏。",
      "严重吗？",
      "看起来不严重，但有异响。",
      "你怎么做？",
      "我已记录在巡检本上，拍了照片。",
      "要跟经理说吗？",
      "需要我上报夜班主管吗？",
    ],
    ["巡检时遇见的同事", "Mô tả sự cố nhỏ, đánh giá mức độ, ghi chép và hỏi có báo không, dùng đủ 4 mẫu", "三号泵你刚看了吗？有没有异常？"],
  ),
  mk(
    "复习：入职第一周",
    [
      ["规章", "guī zhāng", "n", "quy định"],
      ["护具", "hù jù", "n", "đồ bảo hộ"],
      ["汇报", "huì bào", "v", "báo cáo"],
      ["巡检", "xún jiǎn", "v", "tuần tra"],
      ["手册", "shǒu cè", "n", "sách hướng dẫn"],
    ],
    [
      { en: "这周我学了…", vi: "Tuần này học …", structure: "这周我学了 + 内容", usage: "这周 ôn học." },
      { en: "每天开工前要…", vi: "Mỗi ngày trước ca phải …", structure: "每天开工前要 + 检查", usage: "开工前 = before shift." },
      { en: "发现问题要…", vi: "Gặp vấn đề thì …", structure: "发现问题要 + 上报", usage: "要 = phải." },
      { en: "手册在…", vi: "Sách ở …", structure: "手册在 + 位置", usage: "在 chỉ vị trí." },
    ],
    [
      "第一周怎么样？",
      "这周我学了规章、工具和巡检路线。",
      "每天流程呢？",
      "每天开工前要检查护具和工单。",
      "有问题呢？",
      "发现问题要马上汇报并记录。",
      "资料在哪？",
      "手册在更衣室柜子，您可以看。",
    ],
    ["第一周复盘的{a_person}", "Ôn học tuần 1: quy định, mở ca, báo sự cố và vị trí sách, dùng đủ 4 mẫu", "第一周结束了。说说你学了什么、每天怎么做。"],
  ),
];

// Append remaining 23 engineering days in next patch — temporarily pad to 30 with clones? No — add more mk() calls in follow-up file eng-rest.mts

function writeJson(name: string, days: Day[]) {
  const p = path.join("scripts", "zh-overlay", `${name}.json`);
  fs.writeFileSync(p, JSON.stringify({ exportName: `${name}Zh`, days }, null, 2), "utf8");
  console.log(name, days.length, "days");
}

writeJson("engineering", engineering);
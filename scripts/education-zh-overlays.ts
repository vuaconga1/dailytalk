/** Mandarin learnable content for cluster (30 days). Metadata from English education.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = 
[
  {
    "title": "你好，{person}，我是你的新{job}",
    "words": [
      [
        "介绍",
        "jiè shào",
        "v",
        "giới thiệu"
      ],
      [
        "背景",
        "bèi jǐng",
        "n",
        "bối cảnh"
      ],
      [
        "经验",
        "jīng yàn",
        "n",
        "kinh nghiệm"
      ],
      [
        "专长",
        "zhuān cháng",
        "n",
        "chuyên môn"
      ],
      [
        "期待",
        "qī dài",
        "v",
        "mong đợi"
      ]
    ],
    "frames": [
      {
        "en": "你好。让我来介绍一下我自己。我是…",
        "vi": "Xin chào. Để tôi giới thiệu về bản thân. Tôi là …",
        "structure": "你好。让我来介绍一下我自己。我是 + tên",
        "usage": "Câu chào và giới thiệu bản thân. 让我来介绍 + 自己."
      },
      {
        "en": "我在…工作了…年。",
        "vi": "Tôi đã làm việc tại… trong… năm.",
        "structure": "我在 + nơi + 工作了 + năm + 年。",
        "usage": "Nói về kinh nghiệm làm việc. 工作了 + 年 + 年."
      },
      {
        "en": "我专长于…",
        "vi": "Tôi chuyên về…",
        "structure": "我专长于 + lĩnh vực。",
        "usage": "Nói về chuyên môn của bản thân. 专长于 + lĩnh vực."
      },
      {
        "en": "我期待…",
        "vi": "Tôi mong đợi…",
        "structure": "我期待 + hoạt động。",
        "usage": "Nói về mong muốn hợp tác. 期待 + hoạt động."
      }
    ],
    "dialogue": [
      "你好。你是新的{job}吗？",
      "你好。让我来介绍一下我自己。我是具体情况",
      "很高兴认识你，兰。你能告诉我你的背景吗？",
      "当然。我在{place}工作了五年。",
      "那是很多经验。你最擅长什么？",
      "我专长于帮助初学者建立信心。",
      "太好了。你有什么想问我的吗？",
      "是的。我期待与你合作，我想更好地了解你。"
    ],
    "roleplay": [
      "第一次见面的新{person}",
      "Giới thiệu tên, kinh nghiệm, chuyên môn và mong muốn hợp tác; dùng đủ 4 mẫu câu của bài",
      "你好，你是新的{job}吗？能告诉 tôi một chút về bản thân không?"
    ]
  },
  {
    "title": "开始{class}的时间",
    "words": [
      [
        "出席",
        "chū xí",
        "v",
        "điểm danh"
      ],
      [
        "议程",
        "yì chéng",
        "n",
        "chương trình"
      ],
      [
        "热身",
        "rè shēn",
        "v",
        "khởi động"
      ],
      [
        "配对",
        "pèi duì",
        "v",
        "làm việc theo cặp"
      ],
      [
        "结束",
        "jié shù",
        "v",
        "kết thúc"
      ]
    ],
    "frames": [
      {
        "en": "早上好。我们现在开始…",
        "vi": "Chào buổi sáng. Chúng ta bắt đầu …",
        "structure": "早上好。我们现在开始 + hoạt động",
        "usage": "Câu chào mở đầu cho buổi học. 我们现在开始 + hoạt động cụ thể."
      },
      {
        "en": "在我们开始之前，让我…",
        "vi": "Trước khi chúng ta bắt đầu, để tôi …",
        "structure": "在我们开始之前，让我 + hành động",
        "usage": "Câu giới thiệu trước khi bắt đầu. 在我们开始之前，让我 + hành động cụ thể."
      },
      {
        "en": "今天我们有…部分。首先，…",
        "vi": "Hôm nay chúng ta có … phần. Đầu tiên, …",
        "structure": "今天我们有 + số lượng + 部分。首先， + hoạt động",
        "usage": "Câu giới thiệu nội dung buổi học. 今天我们有 + số lượng + 部分."
      },
      {
        "en": "我们将在…结束，所以…",
        "vi": "Chúng ta sẽ kết thúc vào …, vì vậy …",
        "structure": "我们将在 + thời gian + 结束，所以 + hành động",
        "usage": "Câu thông báo thời gian kết thúc. 我们将在 + thời gian + 结束."
      }
    ],
    "dialogue": [
      "早上好！我们现在开始吗？",
      "出席。早上好。我们现在开始具体情况",
      "明还没来。他在路上。",
      "在我们开始之前，让我今天",
      "今天议程是什么？",
      "热身。今天我们有一下部分。首先，一下",
      "那之后呢？",
      "配对。我们将在很快结束，所以很快"
    ],
    "roleplay": [
      "{a_person}在{class}开始时",
      "Chào, điểm danh, nói kế hoạch và giờ kết thúc; dùng đủ 4 mẫu câu của bài",
      "嗨！对不起，我们现在开始吗？今天我们要做什么？"
    ]
  },
  {
    "title": "请{person}来{place}做练习",
    "words": [
      [
        "指示",
        "zhǐ shì",
        "n",
        "hướng dẫn"
      ],
      [
        "伙伴",
        "huǒ bàn",
        "n",
        "đối tác"
      ],
      [
        "角色",
        "jué sè",
        "n",
        "vai trò"
      ],
      [
        "时间",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "完成",
        "wán chéng",
        "v",
        "hoàn thành"
      ]
    ],
    "frames": [
      {
        "en": "首先，我希望你能找到…",
        "vi": "Trước tiên, tôi muốn bạn tìm…",
        "structure": "首先，我希望你能找到 + 伙伴",
        "usage": "Câu mệnh lệnh đầu tiên để bắt đầu hoạt động."
      },
      {
        "en": "接下来，轮流…",
        "vi": "Sau đó, hãy lần lượt…",
        "structure": "接下来，轮流 + 角色",
        "usage": "Câu mệnh lệnh để chỉ dẫn cách thực hiện tiếp theo."
      },
      {
        "en": "你有…分钟来完成这个。",
        "vi": "Bạn có… phút để hoàn thành cái này.",
        "structure": "你有 + 时间 + 来完成这个",
        "usage": "Câu mệnh lệnh để thông báo thời gian cho hoạt động."
      },
      {
        "en": "完成后，请…",
        "vi": "Khi hoàn thành, xin hãy…",
        "structure": "完成后，请 + 动作",
        "usage": "Câu mệnh lệnh để chỉ dẫn hành động sau khi kết thúc."
      }
    ],
    "dialogue": [
      "你好。我们现在需要做什么？",
      "指示。首先，我希望你能找到具体情况",
      "好的。接下来呢？",
      "伙伴。接下来，轮流今天",
      "我们有多少时间？",
      "你有十分钟来完成这个。五分钟后，交换角色。",
      "最后我们该做什么？",
      "完成后，请很快"
    ],
    "roleplay": [
      "{a_person}不确定该做什么",
      "Hướng dẫn bài tập theo từng bước, nói thời gian và việc làm khi xong; dùng đủ 4 mẫu câu của bài",
      "对不起，我不明白。我们该做什么？"
    ]
  },
  {
    "title": "检查{person}在{place}的理解",
    "words": [
      [
        "任务",
        "rèn wu",
        "n",
        "nhiệm vụ"
      ],
      [
        "困惑",
        "kùn huò",
        "v",
        "bối rối"
      ],
      [
        "步骤",
        "bù zhòu",
        "n",
        "bước"
      ],
      [
        "清楚",
        "qīng chǔ",
        "adj",
        "rõ ràng"
      ],
      [
        "开始",
        "kāi shǐ",
        "v",
        "bắt đầu"
      ]
    ],
    "frames": [
      {
        "en": "你能用自己的话解释一下…吗？",
        "vi": "Bạn có thể giải thích … bằng lời của mình không?",
        "structure": "你能用自己的话解释一下 + 任务 + 吗？",
        "usage": "用来确认学生对任务的理解。"
      },
      {
        "en": "你对哪个部分感到困惑，…还是…？",
        "vi": "Bạn cảm thấy bối rối về phần nào, … hay …?",
        "structure": "你对哪个部分感到困惑 + … + 还是 + …？",
        "usage": "用来引导学生说明他们的困惑。"
      },
      {
        "en": "让我再讲一遍…",
        "vi": "Để tôi nói lại …",
        "structure": "让我再讲一遍 + 步骤。",
        "usage": "用来重复说明步骤。"
      },
      {
        "en": "你能告诉我怎么…吗？",
        "vi": "Bạn có thể cho tôi biết cách … không?",
        "structure": "你能告诉我怎么 + 开始 + 吗？",
        "usage": "用来确认学生是否知道如何开始。"
      }
    ],
    "dialogue": [
      "你好。我们要开始任务。",
      "你能用自己的话解释一下任务吗？",
      "嗯，我们要独自工作十分钟？",
      "不太对。你对哪个部分感到困惑，时间还是伙伴？",
      "我觉得是伙伴的部分。",
      "没问题。让我再讲一遍步骤。你们是成对工作，不是独自。",
      "哦，好的。现在我清楚了。",
      "很好。这样说清楚了吗？你能告诉我怎么开始吗？"
    ],
    "roleplay": [
      "{a_person}只半懂",
      "Hỏi lại để kiểm tra hiểu, giải thích lại phần sai và cho làm thử; dùng đủ 4 mẫu câu của bài",
      "你好，我有点不太明白。可以再解释一下吗？"
    ]
  },
  {
    "title": "解释'反馈'给{person}在{place}",
    "words": [
      [
        "定义",
        "dìng yì",
        "n",
        "định nghĩa"
      ],
      [
        "评论",
        "píng lùn",
        "n",
        "nhận xét"
      ],
      [
        "例子",
        "lì zi",
        "n",
        "ví dụ"
      ],
      [
        "重要",
        "zhòng yào",
        "adj",
        "quan trọng"
      ],
      [
        "帮助",
        "bāng zhù",
        "v",
        "giúp đỡ"
      ]
    ],
    "frames": [
      {
        "en": "简单来说，…是关于你的工作的评论。",
        "vi": "Nói đơn giản, … là nhận xét về công việc của bạn.",
        "structure": "简单来说，…是关于 + đối tượng + 的 + danh từ.",
        "usage": "Dùng để giải thích một khái niệm đơn giản."
      },
      {
        "en": "例如，…",
        "vi": "Ví dụ, …",
        "structure": "例如，…",
        "usage": "Dùng để đưa ra ví dụ cụ thể."
      },
      {
        "en": "换句话说，…",
        "vi": "Nói cách khác, …",
        "structure": "换句话说，…",
        "usage": "Dùng để diễn đạt lại ý tưởng một cách khác."
      },
      {
        "en": "主要意思是…",
        "vi": "Ý chính là…",
        "structure": "主要意思是…",
        "usage": "Dùng để tóm tắt ý chính."
      }
    ],
    "dialogue": [
      "对不起，'反馈'是什么意思？我不知道定义。",
      "简单来说，反馈是关于你的工作的评论。",
      "你能给我一个例子吗？",
      "例如，我告诉你你做得好的地方和需要改变的地方。",
      "所以这不仅仅是坏的地方吗？",
      "换句话说，反馈是好的地方和坏的地方一起。",
      "好的。为什么这很重要？",
      "主要意思是反馈帮助你变得更好。"
    ],
    "roleplay": [
      "{a_person}不理解一个新词",
      "Giải thích một từ hoặc kỹ thuật mới bằng định nghĩa, ví dụ và ý chính; dùng đủ 4 mẫu câu của bài",
      "对不起，我不理解这个新词。它是什么意思？"
    ]
  },
  {
    "title": "赞美{person}的努力",
    "words": [
      [
        "努力",
        "nǔ lì",
        "v",
        "cố gắng"
      ],
      [
        "进步",
        "jìn bù",
        "n",
        "tiến bộ"
      ],
      [
        "自信",
        "zì xìn",
        "n",
        "sự tự tin"
      ],
      [
        "表现",
        "biǎo xiàn",
        "n",
        "biểu hiện"
      ],
      [
        "继续",
        "jì xù",
        "v",
        "tiếp tục"
      ]
    ],
    "frames": [
      {
        "en": "你今天的表现真好，我特别喜欢你…",
        "vi": "Biểu hiện của bạn hôm nay thật tuyệt, tôi đặc biệt thích cách bạn …",
        "structure": "你今天的表现真好，我特别喜欢你 + 动作",
        "usage": "用来表扬学生的努力和表现。"
      },
      {
        "en": "你的努力让我印象深刻。…",
        "vi": "Nỗ lực của bạn khiến tôi ấn tượng.",
        "structure": "你的努力 + 形容词",
        "usage": "用来强调学生的努力和表现。"
      },
      {
        "en": "我看到你在…方面有了很大的进步。",
        "vi": "Tôi thấy bạn đã có sự tiến bộ lớn trong …",
        "structure": "我看到你在 + 领域 + 有了 + 形容词 + 进步",
        "usage": "用来鼓励学生继续努力。"
      },
      {
        "en": "继续这样下去，你就会准备好…",
        "vi": "Tiếp tục như vậy, bạn sẽ sẵn sàng cho …",
        "structure": "继续这样下去，你就会 + 动词 + 目标",
        "usage": "用来激励学生继续努力。"
      }
    ],
    "dialogue": [
      "你好！今天你表现得非常好！",
      "你今天的表现真好，我特别喜欢你具体情况",
      "我特别喜欢你在发音方面的努力。",
      "你的努力让我印象深刻。",
      "这很正常。你的努力让我印象深刻。",
      "我看到你在一下方面有了很大的进步。",
      "是的！我看到你在自信方面有了很大的进步。",
      "继续这样下去，你就会准备好很快"
    ],
    "roleplay": [
      "{a_person} không tự tin",
      "Khen cụ thể, chỉ ra sự tiến bộ và động viên tiếp tục; dùng đủ 4 mẫu câu của bài",
      "我觉得我不擅长这个。真的好吗？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "复习",
        "fù xí",
        "v",
        "ôn tập"
      ],
      [
        "问题",
        "wèn tí",
        "n",
        "câu hỏi"
      ],
      [
        "伙伴说明",
        "huǒ bàn",
        "n",
        "đối tác"
      ],
      [
        "回答",
        "huí dá",
        "v",
        "trả lời"
      ],
      [
        "工作",
        "gōng zuò",
        "n",
        "công việc"
      ]
    ],
    "frames": [
      {
        "en": "早上好。大家准备好要…吗？",
        "vi": "Chào buổi sáng. Mọi người đã sẵn sàng để … chưa?",
        "structure": "早上好。大家准备好要 + 动作 + 吗？",
        "usage": "用来询问大家是否准备好开始活动。"
      },
      {
        "en": "请配对并…",
        "vi": "Xin hãy kết đôi và …",
        "structure": "请配对并 + 动作",
        "usage": "用于指示学生进行配对活动。"
      },
      {
        "en": "你能告诉我在…后要做什么吗？",
        "vi": "Bạn có thể cho tôi biết sau khi … thì phải làm gì không?",
        "structure": "你能告诉我在 + 动作 + 后要做什么吗？",
        "usage": "询问下一步的指示。"
      },
      {
        "en": "很好！你…得很不错。",
        "vi": "Tuyệt vời! Bạn … rất tốt.",
        "structure": "很好！你 + 动作 + 得很不错。",
        "usage": "用于表扬学生的表现。"
      }
    ],
    "dialogue": [
      "早上好！今天我们要复习。",
      "工作。早上好。大家准备好要具体情况吗？",
      "好的，我们首先做什么？",
      "请配对并问彼此三个问题。",
      "明白了。每人三个问题。",
      "很好！你能告诉我在问题后要做什么吗？",
      "我们写下伙伴说明的回答。",
      "很好！你很快得很不错。"
    ],
    "roleplay": [
      "{a_person}在{class}开始时",
      "Mở đầu, giao hoạt động cặp, kiểm tra hiểu và khen; dùng đủ 4 mẫu câu của bài",
      "您好！我准备好了。今天的计划是什么？"
    ]
  },
  {
    "title": "反馈{person}在{place}的进展",
    "words": [
      [
        "速度",
        "sù dù",
        "n",
        "tốc độ"
      ],
      [
        "准确性",
        "zhǔn què xìng",
        "n",
        "độ chính xác"
      ],
      [
        "建议",
        "jiàn yì",
        "v",
        "đề xuất"
      ],
      [
        "练习",
        "liàn xí",
        "v",
        "luyện tập"
      ],
      [
        "步骤说明",
        "bù zhòu",
        "n",
        "bước"
      ]
    ],
    "frames": [
      {
        "en": "你做得很好。在…方面取得了很好的进展。",
        "vi": "Bạn làm rất tốt. Bạn đã có tiến bộ tốt trong …",
        "structure": "你做得很好。在 + lĩnh vực + 方面取得了很好的进展。",
        "usage": "用来表扬学习者的进步。"
      },
      {
        "en": "需要改进的地方是…",
        "vi": "Điểm cần cải thiện là …",
        "structure": "需要改进的地方是 + lĩnh vực +。",
        "usage": "用来指出学习者需要改进的地方。"
      },
      {
        "en": "我建议你…",
        "vi": "Tôi đề xuất bạn …",
        "structure": "我建议你 + hành động +。",
        "usage": "用来给学习者提供建议。"
      },
      {
        "en": "你的下一步是…",
        "vi": "Bước tiếp theo của bạn là …",
        "structure": "你的下一步是 + hành động +。",
        "usage": "用来指引学习者下一步的行动。"
      }
    ],
    "dialogue": [
      "你好！你觉得我这段时间进展如何？",
      "速度。你做得很好。在具体情况方面取得了很好的进展。",
      "谢谢！那我需要改进的地方是什么？",
      "需要改进的地方是准确性。",
      "好的，我该怎么解决这个问题呢？",
      "我建议你慢下来，专注于每一个步骤说明。",
      "明白了，接下来我应该做什么？",
      "你的下一步是每天练习十分钟。"
    ],
    "roleplay": [
      "{a_person}询问自己的进展",
      "Nhận xét điểm tốt, điểm cần luyện, lời khuyên và bước tiếp theo; dùng đủ 4 mẫu câu của bài",
      "你好，我可以问你一些事情吗？我进展如何？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "慢",
        "màn",
        "adj",
        "chậm"
      ],
      [
        "步骤事项",
        "bù zhòu",
        "n",
        "bước"
      ],
      [
        "错误",
        "cuò wù",
        "n",
        "lỗi"
      ],
      [
        "尝试",
        "cháng shì",
        "v",
        "thử"
      ],
      [
        "鼓励",
        "gǔ lì",
        "v",
        "động viên"
      ]
    ],
    "frames": [
      {
        "en": "几乎正确！只需注意我如何…",
        "vi": "Hầu như đúng! Chỉ cần chú ý cách tôi …",
        "structure": "几乎正确！只需注意我如何 + động từ",
        "usage": "Câu khuyến khích để chỉ ra cách làm đúng."
      },
      {
        "en": "小心…，这是一个常见的错误。",
        "vi": "Cẩn thận với …, đây là một lỗi phổ biến.",
        "structure": "小心 + danh từ + ，这是一个常见的错误。",
        "usage": "Câu nhắc nhở về lỗi thường gặp."
      },
      {
        "en": "再试一次，但这次…",
        "vi": "Thử lại lần nữa, nhưng lần này …",
        "structure": "再试一次，但这次 + 动词。",
        "usage": "Câu khuyến khích thử lại với gợi ý."
      },
      {
        "en": "别担心，大家一开始…",
        "vi": "Đừng lo, mọi người đều … lúc đầu.",
        "structure": "别担心，大家一开始 + 动词。",
        "usage": "Câu động viên để giảm bớt lo lắng."
      }
    ],
    "dialogue": [
      "这是对的吗？",
      "鼓励。几乎正确！只需注意我如何具体情况",
      "哦，我明白了。像这样吗？",
      "步骤事项。小心最后一步，这是一个常见的错误。",
      "所以我应该慢一点吗？",
      "再试一次，但这次一下",
      "好的，再来一次。这次好些吗？",
      "尝试。别担心，大家一开始很快"
    ],
    "roleplay": [
      "{a_person}总是犯同样的错误",
      "Sửa lỗi nhẹ nhàng, làm mẫu, cho thử lại và động viên; dùng đủ 4 mẫu câu của bài",
      "我照你说的做了。这对吗？"
    ]
  },
  {
    "title": "请问{person}关于{project}的事情",
    "words": [
      [
        "练习说明",
        "liàn xí",
        "n",
        "thực hành"
      ],
      [
        "时间说明",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "问题说明",
        "wèn tí",
        "n",
        "câu hỏi"
      ],
      [
        "任务说明",
        "rèn wu",
        "n",
        "nhiệm vụ"
      ],
      [
        "确认",
        "quèrèn",
        "v",
        "xác nhận"
      ]
    ],
    "frames": [
      {
        "en": "请问，关于…有什么问题说明？",
        "vi": "Xin hỏi, về … có câu hỏi gì không?",
        "structure": "请问，关于 + chủ đề + 有什么问题说明？",
        "usage": "Dùng để khuyến khích người khác đặt câu hỏi."
      },
      {
        "en": "这是个好问题说明。简单来说，…",
        "vi": "Đây là một câu hỏi hay. Nói ngắn gọn, …",
        "structure": "这是个好问题说明。简单来说， + câu trả lời.",
        "usage": "Dùng để trả lời câu hỏi một cách ngắn gọn."
      },
      {
        "en": "这要看…",
        "vi": "Điều này phụ thuộc vào …",
        "structure": "这要看 + yếu tố nào đó.",
        "usage": "Dùng để chỉ ra rằng câu trả lời phụ thuộc vào điều gì đó."
      },
      {
        "en": "我不太确定…，我会查一下再告诉你。",
        "vi": "Tôi không chắc về …, tôi sẽ kiểm tra và báo lại cho bạn.",
        "structure": "我不太确定 + vấn đề + ，我会查一下再告诉你。",
        "usage": "Dùng khi bạn không chắc chắn và cần thời gian để kiểm tra."
      }
    ],
    "dialogue": [
      "您好，请问有什么问题说明？",
      "确认。请问，关于具体情况有什么问题说明？",
      "每周我们应该在{home}练习说明几次？",
      "这是个好问题说明。简单来说，今天",
      "每次练习说明应该持续多久？",
      "这要看任务说明，但通常二十分钟就足够了。",
      "我们可以改变{class}的时间说明吗？",
      "我不太确定时间说明，我会查一下再告诉你。"
    ],
    "roleplay": [
      "{a_person}有几个问题",
      "Mời đặt câu hỏi, trả lời rõ ràng, câu nào chưa chắc thì hẹn trả lời sau; dùng đủ 4 mẫu câu của bài",
      "您好，您有时间吗？我有一些问题。"
    ]
  },
  {
    "title": "很抱歉{a_person}错过了{class}",
    "words": [
      [
        "感冒",
        "gǎn mào",
        "n",
        "cảm cúm"
      ],
      [
        "练习事项",
        "liàn xí",
        "v",
        "luyện tập"
      ],
      [
        "笔记",
        "bǐ jì",
        "n",
        "ghi chú"
      ],
      [
        "跟上",
        "gēn shàng",
        "v",
        "theo kịp"
      ],
      [
        "提前",
        "tí qián",
        "adv",
        "trước"
      ]
    ],
    "frames": [
      {
        "en": "我很抱歉听到这个。你现在感觉…",
        "vi": "Tôi rất tiếc khi nghe điều này. Bạn bây giờ cảm thấy …",
        "structure": "我很抱歉听到这个。你现在感觉 + 形容词",
        "usage": "用来表达对他人情况的关心。"
      },
      {
        "en": "上次我们…",
        "vi": "Lần trước chúng ta …",
        "structure": "上次我们 + 动词短语",
        "usage": "用来回顾上次的学习内容。"
      },
      {
        "en": "为了跟上，你可以…",
        "vi": "Để theo kịp, bạn có thể …",
        "structure": "为了跟上，你可以 + 动词短语",
        "usage": "用来给出建议以帮助他人跟上进度。"
      },
      {
        "en": "下次请提前告诉我如果…",
        "vi": "Lần sau, xin hãy báo trước cho tôi nếu …",
        "structure": "下次请提前告诉我如果 + 句子",
        "usage": "用来提醒他人提前通知。"
      }
    ],
    "dialogue": [
      "您好。上次我感冒了，没能来上课。",
      "我很抱歉听到这个。你现在感觉具体情况",
      "还好，谢谢。我错过了很多内容吗？",
      "一点。上次我们学习了两个新练习事项。",
      "哦，不。我不想跟不上。",
      "笔记。为了跟上，你可以一下",
      "谢谢。我会在这个周末这样做。",
      "太好了。下次请提前告诉我如果你不能来。"
    ],
    "roleplay": [
      "{a_person}错过了上次的课程",
      "Hỏi thăm, nói phần đã bỏ lỡ, cách theo kịp và nhắc báo trước; dùng đủ 4 mẫu câu của bài",
      "您好，我上次没来。请问我错过了什么吗？"
    ]
  },
  {
    "title": "下次请准备{a_person}的练习",
    "words": [
      [
        "今日练习",
        "liàn xí",
        "v",
        "luyện tập"
      ],
      [
        "截止日期",
        "jié zhǐ rì qī",
        "n",
        "hạn nộp"
      ],
      [
        "准备",
        "zhǔn bèi",
        "v",
        "chuẩn bị"
      ],
      [
        "时间事项",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "要求",
        "yāo qiú",
        "n",
        "yêu cầu"
      ]
    ],
    "frames": [
      {
        "en": "下次请准备…",
        "vi": "Lần tới, xin hãy chuẩn bị …",
        "structure": "下次请准备 + 今日练习内容",
        "usage": "用于要求学生准备练习。"
      },
      {
        "en": "这项今日练习应该花你大约…",
        "vi": "Bài tập này nên mất khoảng …",
        "structure": "这项今日练习应该花你大约 + 时间事项",
        "usage": "用于 thông báo thời gian cần thiết cho bài tập."
      },
      {
        "en": "请在…之前交上…",
        "vi": "Xin hãy nộp … trước …",
        "structure": "请在 + 截止日期 + 之前交上 + 今日练习",
        "usage": "用于 thông báo hạn nộp bài."
      },
      {
        "en": "确保你至少…",
        "vi": "Hãy chắc chắn rằng bạn ít nhất …",
        "structure": "确保你至少 + 做多少次",
        "usage": "用于 nhấn mạnh yêu cầu tối thiểu."
      }
    ],
    "dialogue": [
      "你们好。下次请准备今日练习三。",
      "要求。下次请准备具体情况",
      "请问还有什么要准备的吗？",
      "这项今日练习应该花你大约今天",
      "那截止日期是星期五吗？",
      "请在一下之前交上一下",
      "明白了。谢谢你的提醒。",
      "时间事项。确保你至少很快"
    ],
    "roleplay": [
      "{a_person}在{class}结束时",
      "Giao bài luyện, nói thời gian cần làm, hạn nộp và yêu cầu tối thiểu; dùng đủ 4 mẫu câu của bài",
      "你们好。今天的课程到此结束吗？我们需要做什么吗？"
    ]
  },
  {
    "title": "请大家注意{person}，我们要开始了",
    "words": [
      [
        "注意",
        "zhù yì",
        "v",
        "chú ý"
      ],
      [
        "安静",
        "ān jìng",
        "adj",
        "yên tĩnh"
      ],
      [
        "手机",
        "shǒu jī",
        "n",
        "điện thoại"
      ],
      [
        "任务事项",
        "rèn wù",
        "n",
        "nhiệm vụ"
      ],
      [
        "集中",
        "jí zhōng",
        "v",
        "tập trung"
      ]
    ],
    "frames": [
      {
        "en": "大家注意…",
        "vi": "Mọi người chú ý …",
        "structure": "大家注意 + nội dung",
        "usage": "Câu lệnh để thu hút sự chú ý của mọi người."
      },
      {
        "en": "请把手机放好…",
        "vi": "Xin hãy để điện thoại vào chỗ…",
        "structure": "请把 + đồ vật + 放好",
        "usage": "Câu lệnh yêu cầu mọi người để đồ vật."
      },
      {
        "en": "让我们集中…",
        "vi": "Hãy để chúng ta tập trung vào…",
        "structure": "让我们 + 动词 + 目标",
        "usage": "Câu lệnh để nhắc nhở mọi người về nhiệm vụ."
      },
      {
        "en": "我们只剩下…",
        "vi": "Chúng ta chỉ còn lại…",
        "structure": "我们只剩下 + 时间 + 了",
        "usage": "Câu lệnh để nhắc nhở về thời gian còn lại."
      }
    ],
    "dialogue": [
      "大家注意，今天我们要开始了。",
      "请大家注意，眼睛看向我…",
      "对不起，我们在聊天。",
      "安静。没关系，请把手机放好，现在…",
      "好的。接下来我们要做什么？",
      "让我们集中，回到任务事项上…",
      "抱歉，我们还有多少时间？",
      "我们只剩下五分钟了，所以让我们保持专注。"
    ],
    "roleplay": [
      "{a_person}正在聊天，没 nghe thấy",
      "Lấy lại sự chú ý lịch sự nhưng chắc chắn và đưa nhóm về bài; dùng đủ 4 mẫu câu của bài",
      "等一下，我只需要完成这个信息。"
    ]
  },
  {
    "title": "反馈关于{person}在{place}的进展",
    "words": [
      [
        "信心",
        "xìn xīn",
        "n",
        "sự tự tin"
      ],
      [
        "困难",
        "kùn nán",
        "n",
        "khó khăn"
      ],
      [
        "练习流程",
        "liàn xí",
        "v",
        "luyện tập"
      ],
      [
        "结果",
        "jié guǒ",
        "n",
        "kết quả"
      ],
      [
        "部分",
        "bù fèn",
        "n",
        "phần"
      ]
    ],
    "frames": [
      {
        "en": "你能告诉我我的…吗？",
        "vi": "Bạn có thể cho tôi biết về… không?",
        "structure": "你能告诉我我的 + 评价",
        "usage": "用来询问自己的表现或进展。"
      },
      {
        "en": "这部分很…，试试…",
        "vi": "Phần này rất… , hãy thử…",
        "structure": "这部分很 + 形容词，试试 + 动词",
        "usage": "用来给出反馈和建议。"
      },
      {
        "en": "请…这个部分五次。",
        "vi": "Xin hãy… phần này năm lần.",
        "structure": "请 + 动词 + 这个部分 + 数字",
        "usage": "用来指示练习内容。"
      },
      {
        "en": "下次我们一起…。",
        "vi": "Lần tới chúng ta sẽ… cùng nhau.",
        "structure": "下次我们一起 + 动词 + 结果",
        "usage": "用来安排下一次的检查或讨论。"
      }
    ],
    "dialogue": [
      "你好。你能告诉我我的进展吗？",
      "信心。你能告诉我我的具体情况吗？",
      "谢谢。但是这部分还是很困难。",
      "这部分很困难，试试慢一点像这样。",
      "哦，那样简单多了。我应该练习流程什么？",
      "请重复这个部分五次。",
      "好的。我们下次一起检查结果吗？",
      "是的。下次我们一起看你的结果。"
    ],
    "roleplay": [
      "{a_person}想要反馈和帮助",
      "Nhận xét tiến bộ, sửa một lỗi, giao bài luyện và hẹn kiểm tra lại; dùng đủ 4 mẫu câu của bài",
      "你好，我们可以聊一会儿吗？我想知道我的进展。"
    ]
  },
  {
    "title": "更新{a_person}关于{home}的进展",
    "words": [
      [
        "参与",
        "cān yù",
        "v",
        "tham gia"
      ],
      [
        "基础",
        "jī chǔ",
        "n",
        "căn bản"
      ],
      [
        "例行",
        "lì xíng",
        "n",
        "thói quen"
      ],
      [
        "鼓励说明",
        "gǔ lì",
        "v",
        "khuyến khích"
      ],
      [
        "晚上",
        "wǎn shàng",
        "n",
        "buổi tối"
      ]
    ],
    "frames": [
      {
        "en": "你好。我很高兴地说…在…方面做得很好。",
        "vi": "Chào bạn. Tôi rất vui khi nói rằng… đang làm rất tốt trong…",
        "structure": "你好。我很高兴地说 + 学生名字 + 在 + 学习领域 + 方面做得很好。",
        "usage": "用来表达对学生的积极反馈。"
      },
      {
        "en": "但他仍然需要更多的练习…",
        "vi": "Nhưng anh ấy vẫn cần thêm nhiều luyện tập với…",
        "structure": "但 + 学生名字 + 仍然需要更多的练习 + 需要改进的领域。",
        "usage": "用来指出学生需要改进的地方。"
      },
      {
        "en": "在家里，你可以…",
        "vi": "Ở nhà, bạn có thể…",
        "structure": "在家里，你可以 + 提供支持的方法。",
        "usage": "用来给家长建议如何支持学生。"
      },
      {
        "en": "如果…会更有帮助。",
        "vi": "Nếu… sẽ giúp ích hơn.",
        "structure": "如果 + 建议 + 会更有帮助。",
        "usage": "用来给出额外的建议。"
      }
    ],
    "dialogue": [
      "你好。明的情况怎么样？我看了报告。",
      "晚上。你好。我很高兴地说具体情况在具体情况方面做得很好。",
      "那真是太好了。他在{class}里活跃吗？",
      "是的，他喜欢参与。但他仍然需要更多的练习基础。",
      "我们在家里怎么帮助呢？",
      "例行。在家里，你可以一下",
      "好的。还有其他建议吗？",
      "如果你在他练习时鼓励说明他会更有帮助。"
    ],
    "roleplay": [
      "{a_person}询问他们的孩子的进展",
      "Báo tiến bộ, điểm cần luyện thêm và cách hỗ trợ ở nhà; dùng đủ 4 mẫu câu của bài",
      "你好，我是明的妈妈。他的情况怎么样？"
    ]
  },
  {
    "title": "关于{a_person}在{place}的情况",
    "words": [
      [
        "疲倦",
        "pí juàn",
        "adj",
        "mệt mỏi"
      ],
      [
        "注意力",
        "zhù yì lì",
        "n",
        "sự chú ý"
      ],
      [
        "晚睡",
        "wǎn shuì",
        "v",
        "ngủ muộn"
      ],
      [
        "游戏",
        "yóu xì",
        "n",
        "trò chơi"
      ],
      [
        "进展",
        "jìn zhǎn",
        "n",
        "tiến triển"
      ]
    ],
    "frames": [
      {
        "en": "谢谢你来…我有点担心…",
        "vi": "Cảm ơn bạn đã đến… tôi hơi lo lắng về…",
        "structure": "谢谢你来 + 会议 + 我有点担心 + 问题",
        "usage": "用来表达对某人情况的关心。谢谢你来 + 会议 + 我有点担心 + 问题。"
      },
      {
        "en": "最近我注意到…",
        "vi": "Gần đây tôi nhận thấy…",
        "structure": "最近我注意到 + 现象",
        "usage": "用来引入观察到的情况。最近我注意到 + 现象。"
      },
      {
        "en": "请问她晚上…吗？",
        "vi": "Xin hỏi cô ấy có… vào buổi tối không?",
        "structure": "请问 + 现象 + 吗？",
        "usage": "用来询问某种情况。请问 + 现象 + 吗？"
      },
      {
        "en": "我们一起努力…并保持联系…",
        "vi": "Chúng ta cùng nhau… và giữ liên lạc về…",
        "structure": "我们一起努力 + 解决方案 + 并保持联系 + 进展",
        "usage": "用来表达合作的意愿。我们一起努力 + 解决方案 + 并保持联系 + 进展。"
      }
    ],
    "dialogue": [
      "您好。您想见我吗？有什么问题吗？",
      "谢谢你来{place}。我有点担心{person}。",
      "哦，怎么了？",
      "最近我注意到她看起来很疲倦，注意力不集中。",
      "嗯，我不太确定原因。",
      "晚睡。请问她晚上睡得晚吗？",
      "是的。她晚上玩游戏。",
      "我明白了。我们一起努力帮助她早点睡觉，并保持联系她的进展。"
    ],
    "roleplay": [
      "一位担心的{person}",
      "Nêu vấn đề tế nhị, hỏi nguyên nhân và đề xuất phối hợp; dùng đủ 4 mẫu câu của bài",
      "你好。我收到了你的消息。我的孩子有问题吗？"
    ]
  },
  {
    "title": "计划下周的{class}与{person}",
    "words": [
      [
        "提议",
        "tí yì",
        "v",
        "đề xuất"
      ],
      [
        "材料",
        "cái liào",
        "n",
        "tài liệu"
      ],
      [
        "小组",
        "xiǎo zǔ",
        "n",
        "nhóm nhỏ"
      ],
      [
        "准备说明",
        "zhǔn bèi",
        "v",
        "chuẩn bị"
      ],
      [
        "计划",
        "jì huà",
        "n",
        "kế hoạch"
      ]
    ],
    "frames": [
      {
        "en": "我们来计划…",
        "vi": "Chúng ta cùng lên kế hoạch …",
        "structure": "我们来计划 + nội dung",
        "usage": "用来引入讨论计划的句子。"
      },
      {
        "en": "接下来，我们可以…",
        "vi": "Sau đó, chúng ta có thể …",
        "structure": "接下来，我们可以 + hoạt động",
        "usage": "用来引入下一步的活动。"
      },
      {
        "en": "如果你能…，我来负责…",
        "vi": "Nếu bạn có thể …, tôi sẽ phụ trách …",
        "structure": "如果你能 + công việc， 我来负责 + công việc",
        "usage": "用来分配任务。"
      },
      {
        "en": "所以计划是…",
        "vi": "Vậy kế hoạch là …",
        "structure": "所以计划是 + nội dung",
        "usage": "用来总结计划的句子。"
      }
    ],
    "dialogue": [
      "我们来计划下周的{class}。",
      "提议。我们来计划具体情况",
      "好主意。它能帮助大家热身。",
      "接下来，我们可以今天",
      "听起来不错。谁来准备说明材料？",
      "如果你能检查房间，我来负责准备说明材料。",
      "没问题。还有别的吗？",
      "所以计划是先玩游戏，然后进行小组工作。我们周五见面检查。"
    ],
    "roleplay": [
      "{a_person}与您一起计划下周的{class}",
      "Đề xuất hoạt động, chia việc và thống nhất ai làm gì; dùng đủ 4 mẫu câu của bài",
      "我们需要一个计划来安排下周的活动。你觉得怎么样？"
    ]
  },
  {
    "title": "本周的报告给{person}",
    "words": [
      [
        "总体",
        "zǒng tǐ",
        "adj",
        "tổng thể"
      ],
      [
        "完成说明",
        "wán chéng",
        "v",
        "hoàn thành"
      ],
      [
        "进步说明",
        "jìn bù",
        "n",
        "tiến bộ"
      ],
      [
        "问题事项",
        "wèn tí",
        "n",
        "vấn đề"
      ],
      [
        "缺席",
        "quē xí",
        "v",
        "vắng mặt"
      ]
    ],
    "frames": [
      {
        "en": "总体来说，这周…",
        "vi": "Tổng thể mà nói, tuần này …",
        "structure": "总体来说，这周 + 形容词",
        "usage": "用来描述一周的整体情况。总体来说 + 形容词 + ，这周 + …"
      },
      {
        "en": "大部分人…",
        "vi": "Hầu hết mọi người …",
        "structure": "大部分人 + 动词",
        "usage": "用来描述大多数人的表现。大部分人 + 动词 + …"
      },
      {
        "en": "最大的进步说明在于…",
        "vi": "Sự tiến bộ lớn nhất nằm ở …",
        "structure": "最大的进步说明在于 + 名词",
        "usage": "用来指出最大的进步。最大的进步在于 + …"
      },
      {
        "en": "有一个问题事项：…",
        "vi": "Có một vấn đề: …",
        "structure": "有一个问题事项： + 名词",
        "usage": "用来引入问题。 有一个问题： + …"
      }
    ],
    "dialogue": [
      "您好。这周的情况怎么样？",
      "总体来说，这周具体情况",
      "太好了。大部分人完成说明了他们的任务吗？",
      "是的，大部分人按时完成说明了每个任务。",
      "他们的进步说明如何？",
      "最大的进步说明在于口语，特别是在最后两节课。",
      "有什么问题事项吗？需要支持吗？",
      "有一个问题事项：有些人周五常常缺席。您能帮我解决这个问题事项吗？"
    ],
    "roleplay": [
      "向{person}报告的{a_person}",
      "Báo cáo tình hình chung, điểm tốt và một vấn đề cần hỗ trợ; dùng đủ 4 mẫu câu của bài",
      "您好，您有时间吗？我想告诉您这周的情况。"
    ]
  },
  {
    "title": "请问{person}能否提供更多资源给{class}？",
    "words": [
      [
        "设备",
        "shè bèi",
        "n",
        "dụng cụ"
      ],
      [
        "共享",
        "gòng xiǎng",
        "v",
        "chia sẻ"
      ],
      [
        "预算",
        "yù suàn",
        "n",
        "ngân sách"
      ],
      [
        "借用",
        "jiè yòng",
        "v",
        "mượn"
      ],
      [
        "今日时间",
        "shí jiān",
        "n",
        "thời gian"
      ]
    ],
    "frames": [
      {
        "en": "你看起来很忙。请问…",
        "vi": "Bạn trông có vẻ bận. Xin hỏi …",
        "structure": "你看起来很忙。请问 + 需要什么",
        "usage": "用来礼貌地询问对方的需求。请问 + 需要 + 事项."
      },
      {
        "en": "能否为…提供更多的…？",
        "vi": "Có thể cung cấp thêm… cho… không?",
        "structure": "能否为 + 项目 + 提供更多的 + 资源",
        "usage": "用来请求额外的资源。能否为 + 项目 + 提供更多的 + 资源."
      },
      {
        "en": "目前我们只有…，所以…",
        "vi": "Hiện tại chúng tôi chỉ có…, vì vậy…",
        "structure": "目前我们只有 + 数量 + ，所以 + 原因",
        "usage": "用来解释现状和需求。目前我们只有 + 数量 + ，所以 + 原因."
      },
      {
        "en": "如果这很困难，我们可以…吗？",
        "vi": "Nếu điều này khó khăn, chúng ta có thể… không?",
        "structure": "如果这很困难，我们可以 + 替代方案 + 吗？",
        "usage": "用来提出替代方案。 如果这很困难，我们可以 + 替代方案 + 吗？"
      }
    ],
    "dialogue": [
      "您好。您看起来很忙。请问有什么需要帮助的吗？",
      "今日时间。你看起来很忙。请问具体情况",
      "当然可以。您需要什么设备？",
      "共享。能否为今天提供更多的今天？",
      "我明白。这个月的预算很紧。",
      "目前我们只有一下，所以一下",
      "好的，我们可以看看是否有其他的设备可以借用。",
      "如果这很困难，我们可以很快吗？"
    ],
    "roleplay": [
      "作为{person}，询问额外的设备",
      "Đề nghị thêm dụng cụ, nêu lý do và đưa phương án thay thế; dùng đủ 4 mẫu câu của bài",
      "您好，您看起来很忙。我想问一下，能否为{class}提供更多的设备？"
    ]
  },
  {
    "title": "别担心，我可以替{person}上课",
    "words": [
      [
        "替代",
        "tì dài",
        "v",
        "thay thế"
      ],
      [
        "课程",
        "kè chéng",
        "n",
        "bài học"
      ],
      [
        "进度",
        "jìn dù",
        "n",
        "tiến độ"
      ],
      [
        "材料说明",
        "cái liào",
        "n",
        "tài liệu"
      ],
      [
        "注意说明",
        "zhù yì",
        "v",
        "chú ý"
      ]
    ],
    "frames": [
      {
        "en": "别担心，我可以替你…",
        "vi": "Đừng lo, tôi có thể thay bạn …",
        "structure": "别担心，我可以替 + bạn + …",
        "usage": "Câu khẳng định khi nhận thay việc cho ai đó."
      },
      {
        "en": "我们在课程计划中…",
        "vi": "Chúng ta đang ở trong kế hoạch bài học …",
        "structure": "我们在 + 课程计划 + 中 + …",
        "usage": "Câu hỏi về tiến độ bài học."
      },
      {
        "en": "我应该从…开始，对吗？",
        "vi": "Tôi nên bắt đầu với …, đúng không?",
        "structure": "我应该从 + … + 开始， + 对吗？",
        "usage": "Câu hỏi để xác nhận nội dung bắt đầu."
      },
      {
        "en": "还有什么我应该知道的…吗？",
        "vi": "Còn điều gì tôi nên biết về … không?",
        "structure": "还有什么我应该知道的 + … + 吗？",
        "usage": "Câu hỏi về các lưu ý cần biết."
      }
    ],
    "dialogue": [
      "我觉得不舒服。你能替我上{class}吗？",
      "注意说明。替代。别担心，我可以替你具体情况",
      "九点到十一点。和往常一样的教室。",
      "好的。我们在课程计划中进度如何？",
      "我们完成了第二部分。",
      "我应该从一下开始，对吗？",
      "是的。材料说明在我的桌子上。",
      "谢谢。还有什么我应该知道的关于小组吗？祝你早日康复！"
    ],
    "roleplay": [
      "一位生病的{person}请求帮助",
      "Nhận làm thay, hỏi giờ, tiến độ và lưu ý quan trọng; dùng đủ 4 mẫu câu của bài",
      "你好，我真的生病了。你能帮我明天吗？"
    ]
  },
  {
    "title": "好消息{person}在{project}中取得了进展",
    "words": [
      [
        "习惯",
        "xí guàn",
        "n",
        "thói quen"
      ],
      [
        "解决",
        "jiě jué",
        "v",
        "giải quyết"
      ],
      [
        "进展说明",
        "jìn zhǎn",
        "n",
        "tiến bộ"
      ],
      [
        "担心",
        "dān xīn",
        "v",
        "lo ngại"
      ],
      [
        "建议说明",
        "jiàn yì",
        "n",
        "đề xuất"
      ]
    ],
    "frames": [
      {
        "en": "好消息：…在{unit}中取得了进展说明。",
        "vi": "Tin tốt: … đang có tiến bộ trong {unit}.",
        "structure": "好消息：+ tên học sinh + 在 + môn học + 中取得了进展说明。",
        "usage": "用来向家长报告学生的进展。"
      },
      {
        "en": "我有点担心…",
        "vi": "Tôi có chút lo ngại về…",
        "structure": "我有点担心 + 事情。",
        "usage": "用来表达对学生的担忧。"
      },
      {
        "en": "你觉得我们一起…怎么样？",
        "vi": "Bạn nghĩ nếu chúng ta cùng… thì sao?",
        "structure": "你觉得我们一起 + 解决问题 + 怎么样？",
        "usage": "用来提议共同解决问题。"
      },
      {
        "en": "我们再检查一下…好吗？",
        "vi": "Chúng ta kiểm tra lại… nhé?",
        "structure": "我们再检查一下 + 时间 + 好吗？",
        "usage": "用来建议下次回访的时间。"
      }
    ],
    "dialogue": [
      "您好。我的女儿在{project}中进展说明如何？",
      "建议说明。好消息：莉莉在{unit}中取得了进展说明。",
      "太好了，还有其他吗？",
      "我有点担心她的习惯。她经常迟到。",
      "哦，抱歉。早上的交通很糟糕。",
      "我明白了。你觉得我们一起解决这个问题怎么样？也许她可以提前十分钟出发。",
      "是的，我同意。我们可以试试。",
      "谢谢。我们再检查一下在两周后好吗？"
    ],
    "roleplay": [
      "{a_person}与您会面",
      "Báo tiến bộ, nêu một lo ngại, cùng tìm giải pháp và hẹn kiểm tra lại; dùng đủ 4 mẫu câu của bài",
      "您好，感谢您与我见面。我的孩子在{home}的情况如何？"
    ]
  },
  {
    "title": "解释{person}的规则和安全",
    "words": [
      [
        "规则",
        "guī zé",
        "n",
        "quy tắc"
      ],
      [
        "安全",
        "ān quán",
        "n",
        "an toàn"
      ],
      [
        "尊重",
        "zūn zhòng",
        "v",
        "tôn trọng"
      ],
      [
        "专注",
        "zhuān zhù",
        "v",
        "tập trung"
      ],
      [
        "今日问题",
        "wèn tí",
        "n",
        "vấn đề"
      ]
    ],
    "frames": [
      {
        "en": "这里有…规则。首先，你必须…",
        "vi": "Ở đây có … quy tắc. Đầu tiên, bạn phải …",
        "structure": "这里有 + số + 规则。首先，你必须 + 动词",
        "usage": "用来介绍规则，强调必须做的事情。"
      },
      {
        "en": "你必须不…，因为…",
        "vi": "Bạn không được …, vì …",
        "structure": "你必须不 + 动词， 因为 + 原因",
        "usage": "用来说明禁止的行为及其原因。"
      },
      {
        "en": "为了你的安全，请…",
        "vi": "Để đảm bảo an toàn cho bạn, xin hãy …",
        "structure": "为了你的安全，请 + 动词",
        "usage": "用来强调安全注意事项。"
      },
      {
        "en": "最后一个规则是…",
        "vi": "Quy tắc cuối cùng là …",
        "structure": "最后一个规则是 + 内容",
        "usage": "用来总结最后的规则。"
      }
    ],
    "dialogue": [
      "这里有三条规则。首先，你必须提前五分钟到达{place}。",
      "这里有具体情况规则。首先，你必须具体情况",
      "你必须不使用手机，因为这会影响你的专注。",
      "你必须不今天，因为今天",
      "为了你的安全，请告诉我如果你感到任何今日问题。",
      "尊重。为了你的安全，请一下",
      "我们希望这里是一个友好的地方。",
      "最后一个规则是很快"
    ],
    "roleplay": [
      "询问规则的新{person}",
      "Giải thích 3 quy tắc, lý do và lưu ý an toàn; dùng đủ 4 mẫu câu của bài",
      "您好，这是我第一次来。请问我需要知道哪些规则？"
    ]
  },
  {
    "title": "鼓励{a_person}不要放弃",
    "words": [
      [
        "沮丧",
        "jǔ sàng",
        "adj",
        "nản lòng"
      ],
      [
        "比较",
        "bǐ jiào",
        "v",
        "so sánh"
      ],
      [
        "缓慢",
        "huǎn màn",
        "adj",
        "chậm chạp"
      ],
      [
        "记得",
        "jì dé",
        "v",
        "nhớ"
      ],
      [
        "目标",
        "mù biāo",
        "n",
        "mục tiêu"
      ]
    ],
    "frames": [
      {
        "en": "我理解。感觉…是正常的。",
        "vi": "Tôi hiểu. Cảm thấy … là điều bình thường.",
        "structure": "我理解。感觉 + tính từ + 是正常的。",
        "usage": "用来表达同理心，安慰对方的感受。"
      },
      {
        "en": "尽量不要和…比较。",
        "vi": "Cố gắng đừng so sánh với …",
        "structure": "尽量不要和 + người khác + 比较。",
        "usage": "用来提醒对方每个人都是独特的。"
      },
      {
        "en": "记得你开始的时候吗？…",
        "vi": "Nhớ khi bạn bắt đầu không?",
        "structure": "记得 + 你 + 动词 + 吗？",
        "usage": "用来引导对方回忆起自己的进步。"
      },
      {
        "en": "我们设定一个小目标：…",
        "vi": "Chúng ta hãy đặt một mục tiêu nhỏ: …",
        "structure": "我们设定一个小目标： + 动词 + 一段时间。",
        "usage": "用来鼓励对方设定可实现的小目标。"
      }
    ],
    "dialogue": [
      "我想放弃。我没有进展。",
      "沮丧。我理解。感觉具体情况是正常的。",
      "但是每个人都比我好。",
      "尽量不要和别人比较。每个人都是不同的。",
      "也许。但我还是觉得缓慢。",
      "记得你开始的时候吗？你当时连一半都做不到。",
      "那倒是，我想是的。",
      "我们设定一个小目标：这周练习三次。一步一步来。"
    ],
    "roleplay": [
      "{a_person}想要放弃",
      "Đồng cảm, nhắc lại tiến bộ và cùng đặt mục tiêu nhỏ; dùng đủ 4 mẫu câu của bài",
      "我觉得我应该停止。我就是不够好。"
    ]
  },
  {
    "title": "今天是技能检查吗？",
    "words": [
      [
        "部分说明",
        "bù fèn",
        "n",
        "phần"
      ],
      [
        "分钟",
        "fēn zhōng",
        "n",
        "phút"
      ],
      [
        "安静说明",
        "ān jìng",
        "adj",
        "yên tĩnh"
      ],
      [
        "结果说明",
        "jié guǒ",
        "n",
        "kết quả"
      ],
      [
        "反馈",
        "fǎn kuì",
        "n",
        "phản hồi"
      ]
    ],
    "frames": [
      {
        "en": "技能检查有…部分说明，你们会有…分钟。",
        "vi": "Bài kiểm tra kỹ năng có … phần, và các bạn sẽ có … phút.",
        "structure": "技能检查有 + số lượng + 部分说明， 你们会有 + số lượng + 分钟。",
        "usage": "Mô tả số phần và thời gian cho bài kiểm tra."
      },
      {
        "en": "在检查期间，请…",
        "vi": "Trong quá trình kiểm tra, xin vui lòng …",
        "structure": "在检查期间，请 + động từ.",
        "usage": "Hướng dẫn hành động trong quá trình kiểm tra."
      },
      {
        "en": "时间到了，请…",
        "vi": "Khi hết thời gian, xin vui lòng …",
        "structure": "时间到了，请 + động từ.",
        "usage": "Hướng dẫn hành động khi hết thời gian."
      },
      {
        "en": "我会在…之后给你们…",
        "vi": "Tôi sẽ cho các bạn … sau khi …",
        "structure": "我会在 + thời gian + 之后给你们 + danh từ.",
        "usage": "Thông báo thời gian nhận kết quả và phản hồi."
      }
    ],
    "dialogue": [
      "今天是技能检查吗？我很紧张。",
      "技能检查有具体情况部分说明，你们会有具体情况分钟。",
      "我可以请我的伙伴帮忙吗？",
      "在检查期间，请今天",
      "我们完成后会发生什么？",
      "安静说明。时间到了，请一下",
      "我们什么时候能看到结果说明？",
      "我会在休息之后给你们反馈。"
    ],
    "roleplay": [
      "一个紧张的{person}在技能检查前",
      "Giải thích thời gian, cách làm, quy định và khi nào có kết quả; dùng đủ 4 mẫu câu của bài",
      "今天是技能检查吗？我很紧张。我们需要做什么？"
    ]
  },
  {
    "title": "抱歉，{person}在{place}不满意",
    "words": [
      [
        "关注",
        "guān zhù",
        "v",
        "quan tâm"
      ],
      [
        "解决说明",
        "jiě jué",
        "v",
        "giải quyết"
      ],
      [
        "建议事项",
        "jiàn yì",
        "n",
        "đề xuất"
      ],
      [
        "时间流程",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "更新",
        "gēng xīn",
        "v",
        "cập nhật"
      ]
    ],
    "frames": [
      {
        "en": "我很抱歉…",
        "vi": "Tôi rất xin lỗi …",
        "structure": "我很抱歉 + 事情",
        "usage": "表达对某事的歉意。"
      },
      {
        "en": "我理解你的担忧。从现在开始，我会在每个…检查他。",
        "vi": "Tôi hiểu mối quan tâm của bạn. Từ bây giờ, tôi sẽ kiểm tra anh ấy trong mỗi …",
        "structure": "我理解 + 担忧 + 从现在开始 + 检查 + 他",
        "usage": "表达理解和承诺采取行动。"
      },
      {
        "en": "我会确保他得到…的时间流程。",
        "vi": "Tôi sẽ đảm bảo rằng anh ấy có … thời gian.",
        "structure": "我会确保 + 他 + 得到 + 时间流程",
        "usage": "承诺提供特定的帮助。"
      },
      {
        "en": "我会每个…通过信息更新你。",
        "vi": "Tôi sẽ cập nhật cho bạn mỗi … qua tin nhắn.",
        "structure": "我会 + 每个 + 更新 + 你",
        "usage": "承诺定期反馈。"
      }
    ],
    "dialogue": [
      "您好。我很不满意。我的孩子说他得不到足够的关注。",
      "我很抱歉他有这样的感觉。谢谢你告诉我。",
      "小组里有太多孩子了。",
      "解决说明。我理解你的担忧。从现在开始，我会在每个今天检查他。",
      "他会得到更多的帮助吗？",
      "建议事项。我会确保他得到一下的时间流程。",
      "好的。但我怎么知道他的情况？",
      "我会每个星期五通过信息更新你。"
    ],
    "roleplay": [
      "一个不满意的{person}",
      "Lắng nghe, xin lỗi, đề xuất giải pháp và hẹn cập nhật; dùng đủ 4 mẫu câu của bài",
      "我需要和你谈谈。我对事情的发展不满意。"
    ]
  },
  {
    "title": "通知{person}关于{class}的时间变更",
    "words": [
      [
        "重新安排",
        "chóngxīn ānpái",
        "v",
        "sắp xếp lại"
      ],
      [
        "确认说明",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "星期一",
        "xīngqī yī",
        "n",
        "thứ hai"
      ],
      [
        "星期三",
        "xīngqī sān",
        "n",
        "thứ tư"
      ],
      [
        "四点半",
        "sì diǎn bàn",
        "n",
        "bốn giờ rưỡi"
      ]
    ],
    "frames": [
      {
        "en": "我很抱歉，我们需要重新安排…",
        "vi": "Tôi rất tiếc, chúng ta cần sắp xếp lại …",
        "structure": "我很抱歉，我们需要重新安排 + 课程",
        "usage": "用于通知课程变更的开场白。"
      },
      {
        "en": "它将移到…",
        "vi": "Nó sẽ được chuyển đến …",
        "structure": "它将移到 + 新时间",
        "usage": "用于说明新时间。"
      },
      {
        "en": "我们将在…开始，而不是…",
        "vi": "Chúng ta sẽ bắt đầu vào … thay vì …",
        "structure": "我们将在 + 新时间 + 开始，而不是 + 旧时间",
        "usage": "用于说明新的开始时间。"
      },
      {
        "en": "你能确认说明…吗？",
        "vi": "Bạn có thể xác nhận … không?",
        "structure": "你能确认说明 + 新时间 + 吗？",
        "usage": "用于请求确认新时间。"
      }
    ],
    "dialogue": [
      "你好。下周有什么消息吗？",
      "我很抱歉，我们需要重新安排具体情况",
      "哦。那它会在什么时候？",
      "它将移到星期三。",
      "在同一时间吗？",
      "星期一。我们将在一下开始，而不是一下",
      "好的，星期三四点半。",
      "没错。你能确认说明这个新时间对你有效吗？"
    ],
    "roleplay": [
      "{a_person}听到时间变更的消息",
      "Thông báo đổi lịch, nói rõ ngày giờ mới và xin xác nhận; dùng đủ 4 mẫu câu của bài",
      "你好？我收到关于时间变更的消息。有什么变化？"
    ]
  },
  {
    "title": "在会议上分享想法{person}和{person_vi}",
    "words": [
      [
        "视频",
        "shì pín",
        "n",
        "video"
      ],
      [
        "理由",
        "lǐ yóu",
        "n",
        "lý do"
      ],
      [
        "相关时间",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "试验",
        "shì yàn",
        "v",
        "thử nghiệm"
      ],
      [
        "今日步骤",
        "bù zhòu",
        "n",
        "bước"
      ]
    ],
    "frames": [
      {
        "en": "我想建议…",
        "vi": "Tôi muốn đề xuất …",
        "structure": "我想建议 + 内容",
        "usage": "用于提出建议的句型。建议 + 内容."
      },
      {
        "en": "原因是…",
        "vi": "Lý do là …",
        "structure": "原因是 + 内容",
        "usage": "用于解释原因的句型。原因是 + 内容."
      },
      {
        "en": "这不会花很多相关时间，因为…",
        "vi": "Điều này sẽ không tốn nhiều thời gian, vì …",
        "structure": "这不会花很多相关时间，因为 + 内容",
        "usage": "用于说明时间的句型。不会花时间 + 原因."
      },
      {
        "en": "我们试试…，看看效果如何。",
        "vi": "Chúng ta thử… và xem kết quả ra sao.",
        "structure": "我们试试 + 内容 +，看看效果如何。",
        "usage": "用于提出试验的句型。试试 + 内容 + 结果."
      }
    ],
    "dialogue": [
      "大家有没有新的想法？",
      "今日步骤。我想建议短视频来帮助{home}练习。",
      "为什么选择视频？",
      "理由。原因是今天",
      "有很多工作吗？",
      "这不会花很多相关时间，因为一下",
      "我们怎么开始？",
      "试验。我们试试一个月，看看效果如何。"
    ],
    "roleplay": [
      "你的{person}在会议上",
      "Đề xuất một ý tưởng, nêu lý do, công sức cần và cách thử nghiệm; dùng đủ 4 mẫu câu của bài",
      "大家好，欢迎分享新的想法。谁想开始？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "规则说明",
        "guī zé",
        "n",
        "quy tắc"
      ],
      [
        "抱怨",
        "bào yuàn",
        "v",
        "phàn nàn"
      ],
      [
        "动机",
        "dòng jī",
        "n",
        "động lực"
      ],
      [
        "完成事项",
        "wán chéng",
        "v",
        "hoàn thành"
      ],
      [
        "讨论",
        "tǎo lùn",
        "v",
        "thảo luận"
      ]
    ],
    "frames": [
      {
        "en": "我听到你说…",
        "vi": "Tôi nghe bạn nói …",
        "structure": "我听到你说 + nội dung phàn nàn",
        "usage": "Dùng để thể hiện sự lắng nghe và hiểu biết về phàn nàn của người học."
      },
      {
        "en": "这很公平。从今天起，你可以…",
        "vi": "Điều này là công bằng. Từ hôm nay, bạn có thể …",
        "structure": "这很公平。从今天起，你可以 + điều chỉnh quy tắc",
        "usage": "Dùng để đưa ra sự điều chỉnh quy tắc hợp lý cho người học."
      },
      {
        "en": "坚持一下。我们先…",
        "vi": "Hãy kiên trì một chút. Chúng ta hãy先 …",
        "structure": "坚持一下。我们先 + hoàn thành một nhiệm vụ",
        "usage": "Dùng để động viên người học tiếp tục cố gắng."
      },
      {
        "en": "那…听起来怎么样？",
        "vi": "Vậy… nghe có hợp lý không?",
        "structure": "那…听起来怎么样？",
        "usage": "Dùng để mở ra cuộc thảo luận về các bước tiếp theo."
      }
    ],
    "dialogue": [
      "这太难了。规则说明太严格了。",
      "我听到你说…这很困难。",
      "我不能用手机。我需要它来记笔记。",
      "抱怨。这很公平。从今天起，你可以今天",
      "好的。但我还是想退出。",
      "动机。坚持一下。我们先一下",
      "嗯。然后呢？",
      "完成事项。那…听起来怎么样？我们再讨论一下。"
    ],
    "roleplay": [
      "{a_person}对规则不满，想要退出",
      "Lắng nghe, điều chỉnh quy tắc hợp lý và động viên bằng một bước nhỏ; dùng đủ 4 mẫu câu của bài",
      "老实说，我不喜欢这个。规则太严格了，太难了。"
    ]
  },
  {
    "title": "欢迎{Person}在{place}感到不适",
    "words": [
      [
        "头晕",
        "tóu yūn",
        "adj",
        "chóng mặt"
      ],
      [
        "水",
        "shuǐ",
        "n",
        "nước"
      ],
      [
        "家",
        "jiā",
        "n",
        "nhà"
      ],
      [
        "急救箱",
        "jí jiù xiāng",
        "n",
        "hộp sơ cứu"
      ],
      [
        "联系",
        "lián xì",
        "v",
        "liên lạc"
      ]
    ],
    "frames": [
      {
        "en": "请…并休息一下。",
        "vi": "Xin hãy… và nghỉ ngơi một chút.",
        "structure": "请 + động từ + … + 并 + động từ",
        "usage": "用来给 người học chỉ dẫn an toàn."
      },
      {
        "en": "如果…请告诉我。",
        "vi": "Nếu… xin hãy cho tôi biết.",
        "structure": "如果 + tình trạng + 请 + động từ",
        "usage": "用来询问 tình trạng của người học."
      },
      {
        "en": "我会为你…",
        "vi": "Tôi sẽ… cho bạn.",
        "structure": "我会 + 动词 + …",
        "usage": "用来表示 hành động hỗ trợ."
      },
      {
        "en": "我现在要联系…",
        "vi": "Tôi bây giờ sẽ liên lạc với…",
        "structure": "我现在要 + 动词 + …",
        "usage": "用来 thông báo hành động liên lạc."
      }
    ],
    "dialogue": [
      "我不太舒服。我感到头晕。",
      "请坐在这里并休息一下。",
      "谢谢。我头痛。",
      "喝一点水。如果情况变得更糟，请告诉我。",
      "现在有点更糟了。",
      "我会为你拿急救箱。",
      "我想我需要回家。",
      "好的。我现在要联系你的家人。请和我待在这里。"
    ],
    "roleplay": [
      "{a_person}在{class}中突然感到不适",
      "Bình tĩnh hỏi tình trạng, hướng dẫn nghỉ, lấy đồ sơ cứu và gọi người hỗ trợ; dùng đủ 4 mẫu câu của bài",
      "对不起，我可以停一下吗？我感觉真的很奇怪。"
    ]
  },
  {
    "title": "欢迎{person}来到{place}",
    "words": [
      [
        "计划说明",
        "jì huà",
        "n",
        "kế hoạch"
      ],
      [
        "今日任务",
        "rèn wu",
        "n",
        "nhiệm vụ"
      ],
      [
        "反馈说明",
        "fǎn kuì",
        "n",
        "phản hồi"
      ],
      [
        "自信说明",
        "zì xìn",
        "adj",
        "tự tin"
      ],
      [
        "相关练习",
        "liàn xí",
        "v",
        "luyện tập"
      ]
    ],
    "frames": [
      {
        "en": "今天的计划说明是…",
        "vi": "Kế hoạch hôm nay là …",
        "structure": "今天的计划说明是 + 今日任务",
        "usage": "用来介绍今天的安排。"
      },
      {
        "en": "很好。只需在第二个今日任务上…",
        "vi": "Rất tốt. Chỉ cần đi chậm hơn một chút trong nhiệm vụ thứ hai …",
        "structure": "很好。只需在 + 今日任务 + 上 …",
        "usage": "用来给出反馈。"
      },
      {
        "en": "总体来说，你变得更加…",
        "vi": "Nói chung, bạn đã trở nên …",
        "structure": "总体来说，你变得更加 + 形容词",
        "usage": "用来总结学习进展。"
      },
      {
        "en": "在下次之前，你能…吗？",
        "vi": "Trước lần tiếp theo, bạn có thể … không?",
        "structure": "在下次之前，你能 + 动词 + 吗？",
        "usage": "用来提出家庭作业。"
      }
    ],
    "dialogue": [
      "你好！我准备好了。今天的计划说明是什么？",
      "相关练习。很好。今天的计划说明是…我们先热身，然后做两个今日任务。",
      "完成了。这样可以吗？",
      "很好。只需在第二个今日任务上今天",
      "好的。我在总体上做得怎么样？",
      "反馈说明。总体来说，你变得更加一下",
      "谢谢！在家有什么要做的吗？",
      "自信说明。在下次之前，你能很快吗？"
    ],
    "roleplay": [
      "{a_person}在与您进行完整的会议",
      "Dẫn trọn buổi: mở đầu, sửa lỗi, nhận xét và giao bài; dùng đủ 4 mẫu câu của bài",
      "你好！我在这里。我们开始吧。今天我们要做什么？"
    ]
  }
]
;

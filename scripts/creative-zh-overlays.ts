/** Mandarin learnable content for cluster (30 days). Metadata from English creative.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = 
[
  {
    "title": "你好，{person}，我是{a_person}，来自{place}",
    "words": [
      [
        "背景",
        "bèi jǐng",
        "n",
        "bối cảnh"
      ],
      [
        "专长",
        "zhuān cháng",
        "n",
        "chuyên môn"
      ],
      [
        "作品",
        "zuò pǐn",
        "n",
        "tác phẩm"
      ],
      [
        "期待",
        "qī dài",
        "v",
        "mong đợi"
      ],
      [
        "合作",
        "hé zuò",
        "v",
        "hợp tác"
      ]
    ],
    "frames": [
      {
        "en": "你好，我是…来自…",
        "vi": "Chào, tôi là … đến từ …",
        "structure": "你好，我是 + tên + 来自 + địa điểm",
        "usage": "Câu chào đầu tiên khi giới thiệu bản thân."
      },
      {
        "en": "我专长于…",
        "vi": "Tôi chuyên về …",
        "structure": "我专长于 + chuyên môn",
        "usage": "Nói về chuyên môn của bản thân."
      },
      {
        "en": "你可以在…看到我的作品。",
        "vi": "Bạn có thể xem tác phẩm của tôi ở …",
        "structure": "你可以在 + địa điểm + 看到我的作品",
        "usage": "Giới thiệu nơi có thể xem tác phẩm của mình."
      },
      {
        "en": "我期待与您在…合作。",
        "vi": "Tôi mong đợi hợp tác với bạn trong …",
        "structure": "我期待与您在 + dự án + 合作",
        "usage": "Nói về mong muốn hợp tác trong dự án."
      }
    ],
    "dialogue": [
      "你好，我是Sarah，来自Blue Studio。",
      "你好，我是具体情况来自具体情况",
      "你能告诉我一些你的背景吗？",
      "我专长于设计，专注于小品牌的工作。",
      "太好了！我能看看你之前的作品吗？",
      "你可以在我的在线作品集看到我的作品。",
      "完美！我觉得我们会很好地合作。",
      "谢谢。我期待与您在{project}合作。"
    ],
    "roleplay": [
      "{a_person}在第一次项目会议上",
      "Giới thiệu tên, chuyên môn, mời xem portfolio và dùng đủ 4 mẫu câu của bài",
      "你好，我是{a_person}，来自{place}。我专长于…"
    ]
  },
  {
    "title": "感谢{person}发送{project}的简报",
    "words": [
      [
        "目标",
        "mù biāo",
        "n",
        "mục tiêu"
      ],
      [
        "对象",
        "duì xiàng",
        "n",
        "đối tượng"
      ],
      [
        "风格",
        "fēng gé",
        "n",
        "phong cách"
      ],
      [
        "信息",
        "xìn xī",
        "n",
        "thông tin"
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
        "en": "谢谢你发送的…",
        "vi": "Cảm ơn bạn đã gửi …",
        "structure": "谢谢你发送的 + 简报",
        "usage": "用于感谢对方发送简报时的开场白。谢谢 + 你 + 发送 + 的 + 名词."
      },
      {
        "en": "这个项目的目标是…",
        "vi": "Mục tiêu của dự án này là …",
        "structure": "这个项目的目标是 + 名词",
        "usage": "用于询问项目的目标。这个项目的目标是 + 名词."
      },
      {
        "en": "请问这个项目的对象是…",
        "vi": "Xin hỏi đối tượng của dự án này là …",
        "structure": "请问这个项目的对象是 + 名词",
        "usage": "用于询问项目的目标受众。请问 + 名词 + 的对象是."
      },
      {
        "en": "你希望这个项目的风格是…",
        "vi": "Bạn mong muốn phong cách của dự án này là …",
        "structure": "你希望这个项目的风格是 + 形容词",
        "usage": "用于询问项目的风格。你希望 + 名词 + 的风格是."
      }
    ],
    "dialogue": [
      "您好，我已经发送了{project}的简报。",
      "反馈。谢谢你发送的简报。我有几个问题想问…",
      "当然，请问。",
      "这个项目的目标是…谁是目标对象？",
      "目标对象是年轻的办公室工作人员。",
      "我明白了。请问这个项目的对象是…？",
      "主要是二十到三十岁的年轻人。",
      "信息。好的。你希望这个项目的风格是…？"
    ],
    "roleplay": [
      "{a_person}给你发送新的简报",
      "Cảm ơn, hỏi mục tiêu, đối tượng và phong cách mong muốn, dùng đủ 4 mẫu câu của bài",
      "您好，我刚刚发送了{project}的简报。请问有什么问题吗？"
    ]
  },
  {
    "title": "描述{person}的工作流程",
    "words": [
      [
        "调研",
        "diào yán",
        "v",
        "nghiên cứu"
      ],
      [
        "灵感板",
        "líng gǎn bǎn",
        "n",
        "bảng cảm hứng"
      ],
      [
        "草图",
        "cǎo tú",
        "n",
        "bản phác thảo"
      ],
      [
        "完善",
        "wán shàn",
        "v",
        "hoàn thiện"
      ],
      [
        "过程",
        "guò chéng",
        "n",
        "quá trình"
      ]
    ],
    "frames": [
      {
        "en": "首先，我会进行一些调研，了解…",
        "vi": "Đầu tiên, tôi sẽ thực hiện một số nghiên cứu về …",
        "structure": "首先，我会进行一些调研，了解 + thương hiệu và thị trường",
        "usage": "Câu mở đầu mô tả bước đầu tiên trong quy trình làm việc."
      },
      {
        "en": "接下来，我会创建一个灵感板，展示…",
        "vi": "Tiếp theo, tôi sẽ tạo một bảng cảm hứng để trình bày …",
        "structure": "接下来，我会创建一个灵感板，展示 + màu sắc và phong cách",
        "usage": "Câu mô tả bước thứ hai trong quy trình làm việc."
      },
      {
        "en": "然后，我会制作一个草图。一旦你对草图满意，我会…",
        "vi": "Sau đó, tôi sẽ làm một bản phác thảo. Khi bạn hài lòng với phác thảo, tôi sẽ …",
        "structure": "然后，我会制作一个草图。一旦你对草图满意，我会 + 完善细节",
        "usage": "Câu mô tả bước thứ ba trong quy trình làm việc."
      },
      {
        "en": "整个过程通常需要…",
        "vi": "Toàn bộ quá trình thường mất …",
        "structure": "整个过程通常需要 + thời gian",
        "usage": "Câu mô tả thời gian cần thiết cho toàn bộ quy trình."
      }
    ],
    "dialogue": [
      "你好！你通常是如何处理新项目的？",
      "首先，我会进行一些调研，了解具体情况",
      "那我什么时候能看到一些东西？",
      "接下来，我会创建一个灵感板，展示今天",
      "灵感板之后呢？",
      "然后，我会制作一个草图。一旦你对草图满意，我会一下",
      "这个过程需要多长时间？",
      "完善。整个过程通常需要大约两周。"
    ],
    "roleplay": [
      "{a_person}想了解你的工作流程",
      "Mô tả các bước từ tìm hiểu đến hoàn thiện, nói tổng thời gian và dùng đủ 4 mẫu câu của bài",
      "你好，我想了解你的工作流程。你通常是如何处理新项目的？"
    ]
  },
  {
    "title": "确认{person}的{project}截止日期",
    "words": [
      [
        "草案",
        "cǎo àn",
        "n",
        "bản nháp"
      ],
      [
        "版本",
        "bǎn běn",
        "n",
        "phiên bản"
      ],
      [
        "时间表",
        "shí jiān biǎo",
        "n",
        "thời gian biểu"
      ],
      [
        "紧迫",
        "jǐn pò",
        "adj",
        "cấp bách"
      ],
      [
        "合理",
        "hé lǐ",
        "adj",
        "hợp lý"
      ]
    ],
    "frames": [
      {
        "en": "我可以在…之前给你发送草案。",
        "vi": "Tôi có thể gửi bản nháp cho bạn trước …",
        "structure": "我可以在 + thời gian + 给你发送 + danh từ",
        "usage": "Câu dùng để thông báo thời gian gửi tài liệu."
      },
      {
        "en": "下周三的版本可以吗？…",
        "vi": "Phiên bản vào thứ Tư tuần sau có được không?",
        "structure": "下周 + 星期 + 的 + danh từ + 可以吗？",
        "usage": "Hỏi về thời gian cho phiên bản cuối."
      },
      {
        "en": "能在…之前完成吗？",
        "vi": "Bạn có thể hoàn thành trước … không?",
        "structure": "能在 + thời gian + 之前 + động từ + 吗？",
        "usage": "Hỏi về khả năng hoàn thành công việc."
      },
      {
        "en": "我们能把截止日期定在…吗？",
        "vi": "Chúng ta có thể đặt hạn chót vào … không?",
        "structure": "我们能把 + danh từ + 定在 + thời gian + 吗？",
        "usage": "Đề xuất một thời hạn cụ thể."
      }
    ],
    "dialogue": [
      "你好。我们需要确认{project}的截止日期。",
      "我可以在星期五之前给你发送草案。",
      "很好。那么最终版本呢？",
      "下周三的版本可以吗？",
      "你能在星期一之前完成吗？我们的时间表很紧迫。",
      "能在一下之前完成吗？",
      "我明白了。那么星期三听起来更合理。",
      "谢谢。我们能把截止日期定在十号星期三吗？"
    ],
    "roleplay": [
      "{a_person}想要快速完成工作",
      "Đưa mốc bản nháp, bản cuối, từ chối mốc quá gấp và chốt deadline bằng đủ 4 mẫu câu của bài",
      "我们需要尽快完成。什么时候可以看到初稿和最终版本？"
    ]
  },
  {
    "title": "展示{work}的第一想法给{person}",
    "words": [
      [
        "概念",
        "gài niàn",
        "n",
        "khái niệm"
      ],
      [
        "灵感",
        "líng gǎn",
        "n",
        "nguồn cảm hứng"
      ],
      [
        "情绪",
        "qíng xù",
        "n",
        "cảm xúc"
      ],
      [
        "简单",
        "jiǎn dān",
        "adj",
        "đơn giản"
      ],
      [
        "品牌",
        "pǐn pái",
        "n",
        "thương hiệu"
      ]
    ],
    "frames": [
      {
        "en": "我的主要想法是…",
        "vi": "Ý tưởng chính của tôi là …",
        "structure": "我的主要想法是 + 主要内容",
        "usage": "用于介绍主要想法。主要想法 + 是 + 具体内容。"
      },
      {
        "en": "这个概念来自于…",
        "vi": "Khái niệm này đến từ …",
        "structure": "这个概念来自于 + 灵感来源",
        "usage": "用于解释灵感来源。这个概念 + 来自于 + 灵感来源。"
      },
      {
        "en": "我们希望人们感到…",
        "vi": "Chúng tôi muốn mọi người cảm thấy …",
        "structure": "我们希望人们感到 + 情绪",
        "usage": "用于表达想要传达的情绪。我们希望人们 + 感到 + 情绪。"
      },
      {
        "en": "这将帮助…脱颖而出。",
        "vi": "Điều này sẽ giúp … nổi bật.",
        "structure": "这将帮助 + 品牌 + 脱颖而出",
        "usage": "用于说明品牌的优势。这将帮助 + 品牌 + 脱颖而出。"
      }
    ],
    "dialogue": [
      "你好，你的想法是什么？",
      "我的主要想法是一个快乐的家庭早晨。",
      "很好。这个概念来自于哪里？",
      "灵感。这个概念来自于越南的街头生活。",
      "你想要什么样的情绪？",
      "我们希望人们感到温暖和友好。",
      "为什么这个想法会有效？",
      "简单。这将帮助品牌在其他品牌中脱颖而出。"
    ],
    "roleplay": [
      "{a_person} 听你的第一想法",
      "Trình bày ý tưởng, nguồn cảm hứng, cảm xúc và lợi ích bằng đủ 4 mẫu câu của bài",
      "你好，我们准备好了。告诉我们你的主要想法。这个概念来自于哪里？"
    ]
  },
  {
    "title": "请{a_person}帮忙看一下{project}",
    "words": [
      [
        "草稿",
        "cǎo gǎo",
        "n",
        "bản nháp"
      ],
      [
        "颜色",
        "yán sè",
        "n",
        "màu sắc"
      ],
      [
        "布局",
        "bù jú",
        "n",
        "bố cục"
      ],
      [
        "评论",
        "píng lùn",
        "n",
        "nhận xét"
      ],
      [
        "标题",
        "biāo tí",
        "n",
        "tiêu đề"
      ]
    ],
    "frames": [
      {
        "en": "你好。你有时间看一下…吗？",
        "vi": "Chào bạn. Bạn có thời gian xem… không?",
        "structure": "你好。你有时间看一下 + 事物 + 吗？",
        "usage": "用来礼貌地询问对方是否有时间查看某个内容。"
      },
      {
        "en": "我很想听听你对…的真实评论。",
        "vi": "Tôi rất muốn nghe ý kiến thật sự của bạn về…",
        "structure": "我很想听听你对 + 事物 + 的真实评论。",
        "usage": "用来表达希望得到对某事的真实反馈。"
      },
      {
        "en": "在…方面你有什么建议吗？",
        "vi": "Bạn có đề xuất gì về… không?",
        "structure": "在 + 事物 + 方面你有什么建议吗？",
        "usage": "用来询问对某方面的建议。"
      },
      {
        "en": "谢谢，我真的很感激…",
        "vi": "Cảm ơn, tôi thật sự rất trân trọng…",
        "structure": "谢谢，我真的很感激 + 事物。",
        "usage": "用来表达对帮助的感激之情。"
      }
    ],
    "dialogue": [
      "你好，{person}。这个项目进展得怎么样？",
      "草稿。你好。你有时间看一下具体情况吗？",
      "当然可以。请发给我，我现在就看。",
      "谢谢。我很想听听你对颜色和布局的真实评论。",
      "好的。整体来说，我觉得还不错。",
      "太好了。在布局方面你有什么建议吗？",
      "也许把标题做得更大一点。这是我唯一的评论。",
      "谢谢，我真的很感激很快"
    ],
    "roleplay": [
      "忙碌的{person}",
      "Nhờ xem bản nháp, xin góp ý cụ thể và cảm ơn, dùng đủ 4 mẫu câu của bài",
      "你好，我只有一分钟。你需要什么？"
    ]
  },
  {
    "title": "审查{project}的简要信息",
    "words": [
      [
        "要求",
        "yāo qiú",
        "n",
        "yêu cầu"
      ],
      [
        "方向",
        "fāng xiàng",
        "n",
        "hướng đi"
      ],
      [
        "样本",
        "yàng běn",
        "n",
        "mẫu"
      ],
      [
        "预算",
        "yù suàn",
        "n",
        "ngân sách"
      ],
      [
        "页面",
        "yè miàn",
        "n",
        "trang"
      ]
    ],
    "frames": [
      {
        "en": "谢谢。只是想确认一下，主要要求是…",
        "vi": "Cảm ơn. Chỉ muốn xác nhận rằng, yêu cầu chính là …",
        "structure": "谢谢。只是想确认一下，主要要求是 + nội dung",
        "usage": "Dùng để xác nhận yêu cầu chính trong cuộc trao đổi."
      },
      {
        "en": "对于这个项目，我建议…",
        "vi": "Đối với dự án này, tôi đề xuất …",
        "structure": "对于这个项目，我建议 + nội dung",
        "usage": "Dùng để đưa ra đề xuất cho dự án."
      },
      {
        "en": "我会在…之前分享…给你。",
        "vi": "Tôi sẽ chia sẻ… với bạn trước …",
        "structure": "我会在 + thời gian + 之前分享 + nội dung + 给你",
        "usage": "Dùng để hẹn thời gian gửi mẫu cho người khác."
      },
      {
        "en": "在我开始之前，你能确认一下…吗？",
        "vi": "Trước khi tôi bắt đầu, bạn có thể xác nhận… không?",
        "structure": "在我开始之前，你能确认一下 + nội dung + 吗？",
        "usage": "Dùng để yêu cầu xác nhận thông tin trước khi bắt đầu."
      }
    ],
    "dialogue": [
      "这是项目的简要信息。你有任何问题吗？",
      "页面。谢谢。只是想确认一下，主要要求是具体情况",
      "是的，这就是我们的主要要求。",
      "方向。对于这个项目，我建议今天",
      "听起来不错。什么时候我能看到一些样本？",
      "我会在星期四之前分享两个样本给你。",
      "太好了。接下来我需要做什么？",
      "预算。在我开始之前，你能确认一下很快吗？"
    ],
    "roleplay": [
      "{a_person}开始一个新项目",
      "Kiểm tra yêu cầu, đề xuất hướng làm, hẹn ngày gửi mẫu và xác nhận ngân sách, dùng đủ 4 mẫu câu của bài",
      "你好！这是一个新项目的简要信息。你有任何问题吗？"
    ]
  },
  {
    "title": "关于{work}的反馈",
    "words": [
      [
        "草稿说明",
        "cǎo gǎo",
        "n",
        "bản nháp"
      ],
      [
        "细节",
        "xì jié",
        "n",
        "chi tiết"
      ],
      [
        "颜色说明",
        "yán sè",
        "n",
        "màu sắc"
      ],
      [
        "背景说明",
        "bèi jǐng",
        "n",
        "nền"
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
        "en": "我看了…的草稿说明，感觉有点不对。",
        "vi": "Tôi đã xem bản nháp của …, cảm thấy có gì đó không đúng.",
        "structure": "我看了 + … + 的草稿说明，感觉有点不对。",
        "usage": "用来表达对草稿的初步印象。"
      },
      {
        "en": "所以你想要…，对吗？",
        "vi": "Vậy bạn muốn …, đúng không?",
        "structure": "所以你想要 + … + ，对吗？",
        "usage": "用来确认对方的需求。"
      },
      {
        "en": "你是指…还是…？",
        "vi": "Bạn đang nói đến … hay …?",
        "structure": "你是指 + … + 还是 + … + ？",
        "usage": "用来澄清具体的内容。"
      },
      {
        "en": "让我重复一下，以确保：…",
        "vi": "Để tôi nhắc lại, để chắc chắn: …",
        "structure": "让我重复一下，以确保： + …",
        "usage": "用来确认对方的反馈。"
      }
    ],
    "dialogue": [
      "您好。我看了{work}的草稿说明，感觉有点不对。",
      "确认。我看了具体情况的草稿说明，感觉有点不对。",
      "第一部分。它感觉太杂乱了。",
      "我明白了。所以你想要更少的细节，对吗？",
      "是的，确切地说。另外，颜色说明也很奇怪。",
      "你是指背景说明颜色说明还是文字颜色说明？",
      "背景说明。太暗了。",
      "让我重复一下，以确保：很快"
    ],
    "roleplay": [
      "{a_person}对{work}的反馈不明确",
      "Hỏi phần nào cần sửa, xác nhận lại ý, đưa lựa chọn và tóm tắt góp ý, dùng đủ 4 mẫu câu của bài",
      "您好。我看了{work}的草稿，感觉有点不对。"
    ]
  },
  {
    "title": "解释{person}在{work}中的变化",
    "words": [
      [
        "修订",
        "xiū dìng",
        "n",
        "bản sửa đổi"
      ],
      [
        "部分",
        "bù fen",
        "n",
        "phần"
      ],
      [
        "小细节",
        "xiǎo xì jié",
        "n",
        "chi tiết nhỏ"
      ],
      [
        "主旨",
        "zhǔ zhǐ",
        "n",
        "ý chính"
      ],
      [
        "版本说明",
        "bǎn běn",
        "n",
        "phiên bản"
      ]
    ],
    "frames": [
      {
        "en": "你好。我收到了修订。有什么不同吗？…",
        "vi": "Chào bạn. Tôi đã nhận được bản sửa đổi. Có gì khác không?",
        "structure": "你好。我收到了 + 修订 + 。有什么不同吗？",
        "usage": "用来询问对方关于修订的内容和变化。"
      },
      {
        "en": "根据您的要求，我把第一部分缩短了。…",
        "vi": "Theo yêu cầu của bạn, tôi đã rút ngắn phần đầu tiên.",
        "structure": "根据您的要求，我把 + 部分 + 缩短了。",
        "usage": "用来说明根据对方的要求所做的修改。"
      },
      {
        "en": "我去掉了一些小细节。我还把深色背景换成了浅色。…",
        "vi": "Tôi đã bỏ một số chi tiết nhỏ. Tôi cũng đã thay nền tối bằng nền sáng.",
        "structure": "我去掉了 + 小细节 + 。我还把 + 深色背景 + 换成了 + 浅色 + 。",
        "usage": "用来说明所做的具体修改和替换。"
      },
      {
        "en": "我保留了主旨，因为您喜欢它。…",
        "vi": "Tôi đã giữ lại ý chính vì bạn thích nó.",
        "structure": "我保留了 + 主旨 + ，因为 + 原因 + 。",
        "usage": "用来解释为什么保留某个部分。"
      }
    ],
    "dialogue": [
      "你好。我收到了修订。有什么不同吗？",
      "你好。我收到了修订。有什么不同吗？",
      "我去掉了一些小细节。我还把深色背景换成了浅色。",
      "根据您的要求，我把第一部分缩短了。",
      "没有，我保留了主旨，因为您喜欢它。",
      "我去掉了一些小细节。我还把深色背景换成了浅色。",
      "谢谢。如果这个版本说明对您有效，请告诉我。",
      "我保留了主旨，因为您喜欢它。"
    ],
    "roleplay": [
      "{a_person}在阅读您的修订",
      "Giải thích đã đổi gì, thay gì, giữ gì và vì sao, dùng đủ 4 mẫu câu của bài",
      "你好。我收到了修订。有什么不同吗？"
    ]
  },
  {
    "title": "拒绝{a_person}的额外工作请求",
    "words": [
      [
        "范围",
        "fàn wéi",
        "n",
        "phạm vi"
      ],
      [
        "解释",
        "jiě shì",
        "v",
        "giải thích"
      ],
      [
        "选项",
        "xuǎn xiàng",
        "n",
        "lựa chọn"
      ],
      [
        "成本",
        "chéng běn",
        "n",
        "chi phí"
      ],
      [
        "报价",
        "bào jià",
        "n",
        "báo giá"
      ]
    ],
    "frames": [
      {
        "en": "我怕…不在我们商定的范围内。",
        "vi": "Tôi sợ rằng… không nằm trong phạm vi đã thống nhất.",
        "structure": "我怕 + 内容 + 不在 + 范围内",
        "usage": "用来礼貌地拒绝额外请求。"
      },
      {
        "en": "这会需要…更多的时间来…",
        "vi": "Điều này sẽ cần… nhiều thời gian hơn để…",
        "structure": "这会需要 + 时间 + 来 + 动词",
        "usage": "用来解释需要更多时间的原因。"
      },
      {
        "en": "相反，我们可以…",
        "vi": "Thay vào đó, chúng ta có thể…",
        "structure": "相反，我们可以 + 动词",
        "usage": "用来提出替代方案。"
      },
      {
        "en": "如果您需要…，我可以今天给您一个单独的报价。",
        "vi": "Nếu bạn cần… tôi có thể gửi cho bạn một báo giá riêng hôm nay.",
        "structure": "如果您需要 + 内容 + ，我可以 + 动词",
        "usage": "用来提供报价的选项。"
      }
    ],
    "dialogue": [
      "您好。您能帮我做三个小版本吗？",
      "我怕这不在我们商定的范围内。",
      "哦。但是它们很小。",
      "解释。这会需要两天更多的时间来做好。",
      "嗯。那么我们可以做什么？",
      "选项。相反，我们可以一下",
      "好的。如果我们想要全部三个呢？",
      "成本。如果您需要全部三个，我可以今天给您一个单独的报价。"
    ],
    "roleplay": [
      "{a_person}要求额外工作",
      "Từ chối lịch sự, nêu lý do, đưa phương án khác và đề nghị báo giá riêng, dùng đủ 4 mẫu câu của bài",
      "您好，您能帮我做几个小版本吗？"
    ]
  },
  {
    "title": "给{a_person}的反馈",
    "words": [
      [
        "照片",
        "zhào piàn",
        "n",
        "hình ảnh"
      ],
      [
        "标题说明",
        "biāo tí",
        "n",
        "tiêu đề"
      ],
      [
        "颜色事项",
        "yán sè",
        "n",
        "màu sắc"
      ],
      [
        "字体",
        "zì tǐ",
        "n",
        "phông chữ"
      ],
      [
        "拼写",
        "pīn xiě",
        "v",
        "đánh vần"
      ]
    ],
    "frames": [
      {
        "en": "我很喜欢你使用的…",
        "vi": "Tôi rất thích cách bạn sử dụng …",
        "structure": "我很喜欢 + danh từ",
        "usage": "Dùng để khen ngợi một phần trong công việc."
      },
      {
        "en": "一个小建议：也许你可以…",
        "vi": "Một gợi ý nhỏ: có thể bạn nên …",
        "structure": "一个小建议：也许你可以 + động từ",
        "usage": "Dùng để đưa ra góp ý nhẹ nhàng."
      },
      {
        "en": "如果你试试…会怎么样？",
        "vi": "Nếu bạn thử … thì sẽ thế nào?",
        "structure": "如果你试试 + động từ + …，会怎么样？",
        "usage": "Dùng để đề xuất một ý tưởng mới."
      },
      {
        "en": "总体来说，它看起来…",
        "vi": "Tổng thể mà nói, nó trông …",
        "structure": "总体来说，它看起来 + tính từ",
        "usage": "Dùng để đưa ra nhận xét chung."
      }
    ],
    "dialogue": [
      "你好。你能在我发送之前检查一下我的部分吗？",
      "拼写。当然。我很喜欢你使用的照片，它很吸引人。",
      "谢谢。有什么需要改进的吗？",
      "标题说明。一个小建议：也许你可以今天",
      "好主意。确实有点长。颜色事项怎么样？",
      "它们很好。如果你试试更大的字体来显示价格，会怎么样？",
      "好的，我可以做到。还有其他建议吗？",
      "总体来说，它看起来很快"
    ],
    "roleplay": [
      "{a_person}想要你的意见",
      "Khen trước, góp ý 1–2 điểm nhẹ nhàng và kết bằng nhận xét chung, dùng đủ 4 mẫu câu của bài",
      "你好，你能在我发送之前检查一下我的部分吗？请诚实地告诉我。"
    ]
  },
  {
    "title": "关于{project}的进展，{person}，我需要更多时间",
    "words": [
      [
        "延迟",
        "yán chí",
        "n",
        "sự chậm trễ"
      ],
      [
        "细节说明",
        "xì jié",
        "n",
        "chi tiết"
      ],
      [
        "问题",
        "wèn tí",
        "n",
        "vấn đề"
      ],
      [
        "质量",
        "zhì liàng",
        "n",
        "chất lượng"
      ],
      [
        "变化",
        "biàn huà",
        "n",
        "sự thay đổi"
      ]
    ],
    "frames": [
      {
        "en": "您好。我想提前告诉您关于…",
        "vi": "Xin chào. Tôi muốn báo trước về …",
        "structure": "您好。我想提前告诉您关于 + nội dung",
        "usage": "Câu mở đầu để thông báo trước về một vấn đề."
      },
      {
        "en": "我需要…更多天来…",
        "vi": "Tôi cần… thêm vài ngày để…",
        "structure": "我需要 + số lượng + 天来 + động từ",
        "usage": "Câu để yêu cầu thêm thời gian."
      },
      {
        "en": "原因是…",
        "vi": "Lý do là…",
        "structure": "原因是 + lý do",
        "usage": "Câu để giải thích lý do."
      },
      {
        "en": "可以改到…吗？",
        "vi": "Có thể chuyển sang… không?",
        "structure": "可以改到 + ngày + 吗？",
        "usage": "Câu để đề xuất ngày mới."
      }
    ],
    "dialogue": [
      "您好。我们要确认{project}的进展。",
      "延迟。您好。我想提前告诉您关于具体情况",
      "哦。发生了什么问题？",
      "我需要两天更多天来完成最后的细节说明。",
      "为什么？有什么问题吗？",
      "原因是新的变化花了更长时间。我不想失去质量。",
      "我明白了。您什么时候可以发送？",
      "可以改到星期一吗？"
    ],
    "roleplay": [
      "{a_person}在询问工作进展",
      "Báo trước, xin thêm thời gian, nêu lý do và đề xuất ngày mới, dùng đủ 4 mẫu câu của bài",
      "您好，刚在检查。{project}的进展如何？"
    ]
  },
  {
    "title": "下次会议在{place}吗？",
    "words": [
      [
        "会议",
        "huì yì",
        "n",
        "cuộc họp"
      ],
      [
        "人数",
        "rén shù",
        "n",
        "số người"
      ],
      [
        "清楚",
        "qīng chǔ",
        "adj",
        "rõ ràng"
      ],
      [
        "半",
        "bàn",
        "adj",
        "nửa"
      ],
      [
        "三十",
        "sān shí",
        "n",
        "ba mươi"
      ]
    ],
    "frames": [
      {
        "en": "我们可以在…见面吗？",
        "vi": "Chúng ta có thể gặp nhau ở… không?",
        "structure": "我们可以在 + địa điểm + 见面吗？",
        "usage": "Hỏi về việc gặp nhau tại một địa điểm cụ thể."
      },
      {
        "en": "对不起，我说的是…",
        "vi": "Xin lỗi, tôi đã nói là…",
        "structure": "对不起，我说的是 + số + ，不是 + số。",
        "usage": "Sửa lại thông tin đã nói khi có sự nhầm lẫn."
      },
      {
        "en": "会议上会有…人。",
        "vi": "Sẽ có… người tại cuộc họp.",
        "structure": "会议上会有 + số + 人。",
        "usage": "Thông báo số lượng người tham dự cuộc họp."
      },
      {
        "en": "为了更清楚，这是…",
        "vi": "Để rõ hơn, đây là…",
        "structure": "为了更清楚，这是 + số + ，不是 + số。",
        "usage": "Làm rõ thông tin đã nói trước đó."
      }
    ],
    "dialogue": [
      "您好。下次会议在{place}吗？",
      "我们可以在{place}见面吗？我想在十三号九点半见面。",
      "对不起，我说的是三十号吗？",
      "人数。对不起，我说的是今天",
      "好的。那么会议上会有多少人？",
      "会议上会有十五人。",
      "十五？那是一个大房间。",
      "为了更清楚，这是很快"
    ],
    "roleplay": [
      "{a_person}在电话中",
      "Nói rõ ngày, giờ, số người và sửa lại khi bị nghe nhầm, dùng đủ 4 mẫu câu của bài",
      "您好，抱歉，电话有点不好。请问会议在什么时候，多少人参加？"
    ]
  },
  {
    "title": "反馈关于{project}的{unit}",
    "words": [
      [
        "评论说明",
        "píng lùn",
        "n",
        "nhận xét"
      ],
      [
        "问题说明",
        "wèn tí",
        "n",
        "vấn đề"
      ],
      [
        "结尾",
        "jié wěi",
        "n",
        "kết thúc"
      ],
      [
        "更改",
        "gēng gǎi",
        "v",
        "chỉnh sửa"
      ],
      [
        "小调整",
        "xiǎo tiáo zhěng",
        "n",
        "điều chỉnh nhỏ"
      ]
    ],
    "frames": [
      {
        "en": "我有一些关于新版本的…",
        "vi": "Tôi có một số… về phiên bản mới.",
        "structure": "我有一些关于 + danh từ + 的 + nội dung",
        "usage": "Câu mở đầu để giới thiệu nhận xét về một sản phẩm."
      },
      {
        "en": "在这个版本中，我已经…",
        "vi": "Trong phiên bản này, tôi đã…",
        "structure": "在这个版本中，我已经 + động từ + nội dung",
        "usage": "Câu để giải thích những gì đã thay đổi trong phiên bản."
      },
      {
        "en": "我可以…，但我需要…",
        "vi": "Tôi có thể… nhưng tôi cần…",
        "structure": "我可以 + động từ + ，但我需要 + nội dung",
        "usage": "Câu để nêu khả năng và điều kiện cần thiết."
      },
      {
        "en": "我会在…之前把更新的…发给你。",
        "vi": "Tôi sẽ gửi bản cập nhật… cho bạn trước…",
        "structure": "我会在 + thời gian + 之前把 + danh từ + 发给你",
        "usage": "Câu để hẹn thời gian gửi bản cập nhật."
      }
    ],
    "dialogue": [
      "您好。我有一些关于新版本的评论说明。",
      "我有一些关于新版本的具体情况",
      "结尾太长了，感觉有点慢。",
      "在这个版本中，我已经今天",
      "是的，那部分好一些。您能更改结尾吗？",
      "当然。我可以更改结尾，但我需要一天时间。",
      "没问题说明。只是小调整，不是大变化。",
      "明白了。我会在星期四之前把更新的版本发给你。"
    ],
    "roleplay": [
      "{a_person}关于新版本的评论",
      "Hỏi rõ góp ý, nói đã sửa gì, nêu điều kiện và hẹn ngày gửi bản mới, dùng đủ 4 mẫu câu của bài",
      "您好，感谢您提供新版本。我还有一些评论。"
    ]
  },
  {
    "title": "给{a_person}的简报",
    "words": [
      [
        "照片说明",
        "zhào piàn",
        "n",
        "ảnh"
      ],
      [
        "技术",
        "jì shù",
        "n",
        "kỹ thuật"
      ],
      [
        "风格说明",
        "fēng gé",
        "n",
        "phong cách"
      ],
      [
        "文件",
        "wén jiàn",
        "n",
        "tài liệu"
      ],
      [
        "链接",
        "liàn jiē",
        "n",
        "liên kết"
      ]
    ],
    "frames": [
      {
        "en": "我们需要…为…到…",
        "vi": "Chúng tôi cần … cho … trước …",
        "structure": "我们需要 + 需求 + 为 + 项目 + 到 + 截止日期",
        "usage": "用于明确需要的内容和截止日期。"
      },
      {
        "en": "请确保文件是…",
        "vi": "Xin hãy đảm bảo rằng tài liệu là …",
        "structure": "请确保 + 文件 + 是 + 具体要求",
        "usage": "用于要求技术细节。"
      },
      {
        "en": "您可以在…找到…",
        "vi": "Bạn có thể tìm thấy … trong …",
        "structure": "您可以在 + 文件 + 找到 + 参考资料",
        "usage": "用于指引参考资料的位置。"
      },
      {
        "en": "请上传…到…",
        "vi": "Xin hãy tải … lên …",
        "structure": "请上传 + 文件 + 到 + 共享文件夹",
        "usage": "用于指导文件的提交方式。"
      }
    ],
    "dialogue": [
      "您好，您需要什么？",
      "你好。我们需要二十张照片说明为新网站到星期一。",
      "没问题。有什么技术要求吗？",
      "是的，请确保文件是高分辨率和JPG格式。",
      "好的。您有风格说明的例子吗？",
      "您可以在简报中找到一些参考照片说明。",
      "太好了。如何发送最终的照片说明？",
      "请上传它们到我们的共享文件夹，并给我发链接。"
    ],
    "roleplay": [
      "{a_person}开始为您准备任务",
      "Giao việc rõ: cần gì, yêu cầu kỹ thuật, tài liệu tham khảo và cách gửi lại, dùng đủ 4 mẫu câu của bài",
      "您好，我准备好了。您具体需要我做什么？"
    ]
  },
  {
    "title": "与{person}一起讨论{project}的想法",
    "words": [
      [
        "创意",
        "chuàng yì",
        "n",
        "ý tưởng"
      ],
      [
        "艺术家",
        "yì shù jiā",
        "n",
        "nghệ sĩ"
      ],
      [
        "视频",
        "shì pín",
        "n",
        "video"
      ],
      [
        "比赛",
        "bǐ sài",
        "n",
        "cuộc thi"
      ],
      [
        "选择",
        "xuǎn zé",
        "v",
        "chọn"
      ]
    ],
    "frames": [
      {
        "en": "我们需要创意来…",
        "vi": "Chúng ta cần ý tưởng để …",
        "structure": "我们需要创意来 + 目的",
        "usage": "用于引入讨论的句子。需要 + 名词 + 来 + 动词."
      },
      {
        "en": "我觉得…会是个好主意，因为…",
        "vi": "Tôi nghĩ … sẽ là một ý tưởng tốt vì …",
        "structure": "我觉得 + 名词 + 会是个好主意，因为 + 理由",
        "usage": "用于表达个人观点。觉得 + 名词 + 会是 + 形容词."
      },
      {
        "en": "另外一个选择是…",
        "vi": "Một lựa chọn khác là …",
        "structure": "另外一个选择是 + 名词",
        "usage": "用于提出另一个建议。选择 + 是 + 名词."
      },
      {
        "en": "我们来投票选择…",
        "vi": "Chúng ta sẽ bỏ phiếu chọn …",
        "structure": "我们来投票选择 + 名词",
        "usage": "用于决定选择的方式。投票选择 + 名词."
      }
    ],
    "dialogue": [
      "我们需要创意来讨论{project}。你们有什么想法？",
      "我们需要创意来具体情况",
      "好主意。兰上周提到过一个比赛。",
      "我觉得今天会是个好主意，因为今天",
      "很好。还有其他想法吗？",
      "视频。另外一个选择是与一位当地艺术家合作。",
      "好的。我们来投票选择哪个主意？",
      "我们来投票选择很快"
    ],
    "roleplay": [
      "你的{person}在一个头脑风暴会议上",
      "Đưa ít nhất 2 ý tưởng, phát triển ý người khác và chọn ý tốt nhất, dùng đủ 4 mẫu câu của bài",
      "好的，我们需要新项目的创意。你们有什么想法？"
    ]
  },
  {
    "title": "更新{person}的{project}进度",
    "words": [
      [
        "部分说明",
        "bù fèn",
        "n",
        "phần"
      ],
      [
        "细节事项",
        "xì jié",
        "n",
        "chi tiết"
      ],
      [
        "文本",
        "wén běn",
        "n",
        "văn bản"
      ],
      [
        "团队",
        "tuán duì",
        "n",
        "nhóm"
      ],
      [
        "进度",
        "jìn dù",
        "n",
        "tiến độ"
      ]
    ],
    "frames": [
      {
        "en": "你好。关于…的进度，我已经完成了…",
        "vi": "Xin chào. Về tiến độ của …, tôi đã hoàn thành …",
        "structure": "你好。关于 + 项目 + 的进度，我已经完成了 + 部分说明",
        "usage": "用于更新项目进度，说明完成的部分。"
      },
      {
        "en": "现在我正在处理…",
        "vi": "Hiện tại tôi đang xử lý …",
        "structure": "现在我正在处理 + 细节事项",
        "usage": "用于说明当前正在进行的工作。"
      },
      {
        "en": "还缺什么吗？…",
        "vi": "Còn thiếu gì không?",
        "structure": "还缺 + 文本 + 吗？",
        "usage": "用于询问是否还有遗漏的部分。"
      },
      {
        "en": "我们按计划…",
        "vi": "Chúng tôi theo kế hoạch …",
        "structure": "我们按计划 + 完成 + 目标",
        "usage": "用于确认项目进度是否符合预期。"
      }
    ],
    "dialogue": [
      "您好。关于{project}的进度，我已经完成了第一部分说明。",
      "你好。关于具体情况的进度，我已经完成了具体情况",
      "还有缺什么吗？",
      "细节事项。现在我正在处理今天",
      "一切会按时准备好吗？",
      "文本。还缺什么吗？",
      "谢谢你的更新。",
      "团队。我们按计划很快"
    ],
    "roleplay": [
      "{a_person}询问{person}的{project}进度",
      "Cập nhật phần đã xong, phần đang làm và mốc hoàn thành, dùng đủ 4 mẫu câu của bài",
      "你好，快速检查一下。{project}的进度怎么样？你完成了什么？"
    ]
  },
  {
    "title": "处理{a_person}的最后一分钟请求",
    "words": [
      [
        "请求",
        "qǐng qiú",
        "n",
        "yêu cầu"
      ],
      [
        "影响",
        "yǐng xiǎng",
        "v",
        "ảnh hưởng"
      ],
      [
        "优先",
        "yōu xiān",
        "adj",
        "ưu tiên"
      ],
      [
        "变更",
        "biàn gēng",
        "v",
        "thay đổi"
      ],
      [
        "重要",
        "zhòng yào",
        "adj",
        "quan trọng"
      ]
    ],
    "frames": [
      {
        "en": "没问题。让我检查一下…是否可能。",
        "vi": "Không vấn đề gì. Để tôi kiểm tra xem … có khả thi không.",
        "structure": "没问题。让我检查一下 + 事情 + 是否可能。",
        "usage": "用来表示接受请求并检查可行性。"
      },
      {
        "en": "我理解。这次变更会影响…",
        "vi": "Tôi hiểu. Thay đổi này sẽ ảnh hưởng đến …",
        "structure": "我理解。这次变更会影响 + 事情。",
        "usage": "用来说明变更的影响。"
      },
      {
        "en": "如果我们…，我们可能需要…",
        "vi": "Nếu chúng ta …, chúng ta có thể cần …",
        "structure": "如果我们 + 事情 + ，我们可能需要 + 事情。",
        "usage": "用来提出可能的后果和需求。"
      },
      {
        "en": "好的。我会把…作为优先事项，并…",
        "vi": "Được rồi. Tôi sẽ把 … làm ưu tiên và …",
        "structure": "好的。我会把 + 事情 + 作为优先事项，并 + 事情。",
        "usage": "用来确认优先处理的事项。"
      }
    ],
    "dialogue": [
      "抱歉，这是一个最后一分钟的请求。我们想要变更主要信息。",
      "没问题。让我检查一下具体情况是否可能。",
      "我们明天早上还需要所有内容。",
      "我理解。这次变更会影响今天",
      "这会是个大问题吗？",
      "如果我们变更所有内容，我们可能需要推迟截止日期。",
      "你能先做最重要的部分吗？",
      "好的。我会把很快作为优先事项，并很快"
    ],
    "roleplay": [
      "{a_person}的突然变更",
      "Bình tĩnh tiếp nhận, nêu ảnh hưởng, hậu quả và việc ưu tiên, dùng đủ 4 mẫu câu của bài",
      "抱歉，我们需要变更主要信息，我们明天还需要所有内容。"
    ]
  },
  {
    "title": "展示最终版本给{person}",
    "words": [
      [
        "版本事项",
        "bǎn běn",
        "n",
        "phiên bản"
      ],
      [
        "亮点",
        "liàng diǎn",
        "n",
        "điểm nổi bật"
      ],
      [
        "一致",
        "yī zhì",
        "adj",
        "nhất quán"
      ],
      [
        "清晰",
        "qīng xī",
        "adj",
        "rõ ràng"
      ],
      [
        "准备",
        "zhǔn bèi",
        "v",
        "chuẩn bị"
      ]
    ],
    "frames": [
      {
        "en": "谢谢。这里是…的最终版本事项。",
        "vi": "Cảm ơn. Đây là phiên bản cuối cùng của …",
        "structure": "谢谢。这里是 + … + 的最终版本事项",
        "usage": "Sử dụng khi giới thiệu phiên bản cuối cùng của một dự án."
      },
      {
        "en": "是的。我们一致认为…",
        "vi": "Vâng. Chúng ta đã thống nhất rằng …",
        "structure": "是的。我们一致认为 + …",
        "usage": "Dùng để nhắc lại điều đã thống nhất trong cuộc họp."
      },
      {
        "en": "一个亮点是…",
        "vi": "Một điểm nổi bật là …",
        "structure": "一个亮点是 + …",
        "usage": "Dùng để chỉ ra điểm nổi bật trong một sản phẩm."
      },
      {
        "en": "总结一下，…",
        "vi": "Tóm tắt lại, …",
        "structure": "总结一下， + …",
        "usage": "Dùng để tóm tắt các điểm chính của cuộc thảo luận."
      }
    ],
    "dialogue": [
      "我们准备好了。请展示给我们。",
      "谢谢。这里是具体情况的最终版本事项。",
      "看起来和草稿不一样。",
      "是的。我们一致认为今天",
      "你最喜欢它的什么？",
      "一个亮点是新的色彩搭配，感觉新鲜而现代。",
      "我喜欢这个。还有什么我们需要知道的吗？",
      "总结一下，它清晰、一致，并且准备好了。"
    ],
    "roleplay": [
      "{a_person}在最终演示中",
      "Giới thiệu bản cuối, nhắc điều đã thống nhất, nêu điểm nổi bật và tóm tắt, dùng đủ 4 mẫu câu của bài",
      "大家都在。让我们看看最终版本。"
    ]
  },
  {
    "title": "关于{person}的{project}预算",
    "words": [
      [
        "费用",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "包括",
        "bāo kuò",
        "v",
        "bao gồm"
      ],
      [
        "额外",
        "é wài",
        "adj",
        "phát sinh"
      ],
      [
        "支付",
        "zhī fù",
        "v",
        "thanh toán"
      ],
      [
        "定金",
        "dìng jīn",
        "n",
        "tiền cọc"
      ]
    ],
    "frames": [
      {
        "en": "这个项目的总费用是…",
        "vi": "Chi phí tổng cho dự án này là …",
        "structure": "这个项目的总费用是 + 数字 + 单位",
        "usage": "用来询问项目的总费用。"
      },
      {
        "en": "这包括…",
        "vi": "Điều này bao gồm …",
        "structure": "这包括 + 列表",
        "usage": "用来说明费用包含的内容。"
      },
      {
        "en": "每个额外的…费用是…",
        "vi": "Mỗi khoản phát sinh … có giá là …",
        "structure": "每个额外的 + 项目 + 费用是 + 数字 + 单位",
        "usage": "用来说明额外费用的情况。"
      },
      {
        "en": "我们通常在开始之前要求…",
        "vi": "Chúng tôi thường yêu cầu … trước khi bắt đầu.",
        "structure": "我们通常在开始之前要求 + 数字 + 百分比 + 定金",
        "usage": "用来说明支付定金的要求。"
      }
    ],
    "dialogue": [
      "您好。这个项目的总费用是多少？",
      "这个项目的总费用是两千美元。",
      "这包括什么？",
      "这包括三个设计和两轮修改。",
      "如果我们需要更多的修改呢？",
      "每个额外的修改费用是一百美元。",
      "好的。我们如何支付？",
      "我们通常在开始之前要求三十的定金。"
    ],
    "roleplay": [
      "{a_person}询问{person_vi}的项目费用",
      "Báo tổng chi phí, những gì bao gồm, chi phí thêm và tiền cọc, dùng đủ 4 mẫu câu của bài",
      "您好，关于{project}的费用，我想知道总费用是多少？"
    ]
  },
  {
    "title": "更新{person}的{project}进度",
    "words": [
      [
        "状态",
        "zhuàng tài",
        "n",
        "trạng thái"
      ],
      [
        "部分事项",
        "bù fèn",
        "n",
        "phần"
      ],
      [
        "想法",
        "xiǎng fǎ",
        "n",
        "ý tưởng"
      ],
      [
        "时间表说明",
        "shí jiān biǎo",
        "n",
        "thời gian biểu"
      ],
      [
        "结束",
        "jié shù",
        "n",
        "kết thúc"
      ]
    ],
    "frames": [
      {
        "en": "这是一个快速更新：…",
        "vi": "Đây là một cập nhật nhanh: …",
        "structure": "这是一个快速更新： + 状态",
        "usage": "用来提供项目的最新状态。"
      },
      {
        "en": "我们应该在…之前准备好。",
        "vi": "Chúng ta nên sẵn sàng trước khi …",
        "structure": "我们应该在 + 时间 + 之前准备好。",
        "usage": "用来确认时间表。"
      },
      {
        "en": "这听起来可行，但我需要先检查…",
        "vi": "Điều đó nghe có vẻ khả thi, nhưng tôi cần kiểm tra …",
        "structure": "这听起来可行，但我需要先检查 + 时间表说明。",
        "usage": "用来处理额外的请求。"
      },
      {
        "en": "我会在…之前回复你。",
        "vi": "Tôi sẽ phản hồi bạn trước khi …",
        "structure": "我会在 + 结束 + 之前回复你。",
        "usage": "用来确认回复的时间。"
      }
    ],
    "dialogue": [
      "你好，你能告诉我{project}的状态吗？",
      "这是一个快速更新：第二部分事项快完成了。",
      "我们还在时间内吗？",
      "是的，我们应该在下周二之前准备好。",
      "很好。我们可以添加一个小想法吗？",
      "这听起来可行，但我需要先检查一下",
      "好的。你什么时候能知道？",
      "时间表说明。我会在今天结束之前回复你。"
    ],
    "roleplay": [
      "{a_person}询问{project}的更新",
      "Cập nhật nhanh, khẳng định mốc, xử lý yêu cầu thêm và hẹn phản hồi, dùng đủ 4 mẫu câu của bài",
      "你好，{person}，{project}的状态怎么样？我还有一个新想法。"
    ]
  },
  {
    "title": "解释'极简风格'给{person}听",
    "words": [
      [
        "极简",
        "jí jiǎn",
        "adj",
        "tối giản"
      ],
      [
        "空间",
        "kōng jiān",
        "n",
        "không gian"
      ],
      [
        "主要",
        "zhǔ yào",
        "adj",
        "chính"
      ],
      [
        "整洁",
        "zhěng jié",
        "adj",
        "gọn gàng"
      ],
      [
        "广告",
        "guǎng gào",
        "n",
        "quảng cáo"
      ]
    ],
    "frames": [
      {
        "en": "在简单的词汇中，极简意味着…",
        "vi": "Trong từ ngữ đơn giản, tối giản có nghĩa là …",
        "structure": "在简单的词汇中，极简意味着 + 定义",
        "usage": "用来解释术语的简单定义。极简 + 意味着 + 定义."
      },
      {
        "en": "它帮助人们…",
        "vi": "Nó giúp mọi người …",
        "structure": "它帮助人们 + 解释的好处",
        "usage": "用来说明术语的好处。它帮助人们 + 解释的好处."
      },
      {
        "en": "它类似于…",
        "vi": "Nó giống như …",
        "structure": "它类似于 + 比较对象",
        "usage": "用来进行比较。它类似于 + 比较对象."
      },
      {
        "en": "例如，想想…",
        "vi": "Ví dụ, hãy nghĩ đến …",
        "structure": "例如，想想 + 示例",
        "usage": "用来给出例子。比如，想想 + 示例."
      }
    ],
    "dialogue": [
      "你好。你说的'极简风格'是什么意思？",
      "广告。在简单的词汇中，极简意味着具体情况",
      "为什么这样好呢？",
      "空间。它帮助人们快速看到主要信息。",
      "我还是不太明白。这和我知道的有什么相似之处吗？",
      "它类似于一个整洁的房间。每样东西都有自己的地方。",
      "你能给我一个真实的例子吗？",
      "例如，想想很快"
    ],
    "roleplay": [
      "{a_person}不懂创意术语",
      "Giải thích một thuật ngữ bằng lời đơn giản, nêu lợi ích, so sánh và cho ví dụ, dùng đủ 4 mẫu câu của bài",
      "你好，抱歉，我不是一个创意的人。'极简风格'是什么意思？"
    ]
  },
  {
    "title": "对不起，{person}，我理解你的感受",
    "words": [
      [
        "失望",
        "shī wàng",
        "n",
        "thất vọng"
      ],
      [
        "品牌说明",
        "pǐn pái",
        "n",
        "thương hiệu"
      ],
      [
        "风格事项",
        "fēng gé",
        "n",
        "phong cách"
      ],
      [
        "问题事项",
        "wèn tí",
        "n",
        "vấn đề"
      ],
      [
        "选项说明",
        "xuǎn xiàng",
        "n",
        "lựa chọn"
      ]
    ],
    "frames": [
      {
        "en": "对不起，我知道…",
        "vi": "Xin lỗi, tôi biết rằng …",
        "structure": "对不起，我知道 + 主要问题事项",
        "usage": "用来表达对对方感受的理解。对不起 + 主要问题."
      },
      {
        "en": "你最担心的问题事项是什么…?",
        "vi": "Vấn đề bạn lo lắng nhất là gì…?",
        "structure": "你最担心的问题事项是什么 + 主要问题事项",
        "usage": "用来询问对方的主要问题。你最担心的问题是什么 + 主要问题."
      },
      {
        "en": "我们试试…怎么样?",
        "vi": "Chúng ta thử… thế nào?",
        "structure": "我们试试 + 新的建议 + 怎么样?",
        "usage": "用来提出新建议。我们试试 + 新的建议 + 怎么样?"
      },
      {
        "en": "你明天早上会有…",
        "vi": "Bạn sẽ có… vào sáng mai.",
        "structure": "你明天早上会有 + 新的选项说明 + 具体时间",
        "usage": "用来确认时间。你明天早上会有 + 新的选项 + 具体时间."
      }
    ],
    "dialogue": [
      "我很失望。这不是我期待的。",
      "对不起，我知道具体情况",
      "这感觉和我们的品牌说明不符。",
      "我理解。你最担心的问题事项是什么？",
      "感觉太严肃了。",
      "好的。我们试试更轻松、更有趣的风格事项怎么样？",
      "也许可以。我能尽快看到一些吗？",
      "是的。你明天早上会有两个新的选项说明。"
    ],
    "roleplay": [
      "一位不满意的{person}",
      "Xin lỗi, hỏi vấn đề chính, đề xuất hướng sửa và hẹn thời gian, dùng đủ 4 mẫu câu của bài",
      "我必须诚实。我很失望。我一点也不喜欢这个。"
    ]
  },
  {
    "title": "请{person}审核最终稿",
    "words": [
      [
        "确认说明",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "修改",
        "xiūgǎi",
        "v",
        "chỉnh sửa"
      ],
      [
        "记录",
        "jìlù",
        "n",
        "biên bản"
      ],
      [
        "文件说明",
        "wénjiàn",
        "n",
        "tài liệu"
      ],
      [
        "发送",
        "fāsòng",
        "v",
        "gửi đi"
      ]
    ],
    "frames": [
      {
        "en": "你觉得…快完成了吗？",
        "vi": "Bạn nghĩ rằng … gần hoàn thành chưa?",
        "structure": "你觉得 + 项目 + 快完成了吗？",
        "usage": "用来询问项目的完成状态。"
      },
      {
        "en": "如果一切看起来不错，能否…？",
        "vi": "Nếu mọi thứ đều ổn, bạn có thể … không?",
        "structure": "如果一切看起来不错，能否 + 动词 + ？",
        "usage": "用来请求对方的批准或确认。"
      },
      {
        "en": "你能否通过电子邮件…确认说明吗？",
        "vi": "Bạn có thể … xác nhận qua email không?",
        "structure": "你能否通过电子邮件 + 动词 + 吗？",
        "usage": "用来请求书面确认。"
      },
      {
        "en": "一旦我得到你的批准，我会…",
        "vi": "Một khi tôi nhận được sự phê duyệt của bạn, tôi sẽ …",
        "structure": "一旦我得到你的批准，我会 + 动词 + …",
        "usage": "用来说明下一步的行动。"
      }
    ],
    "dialogue": [
      "我觉得这个项目快完成了吗？",
      "发送。你觉得{project}…快完成了吗？",
      "是的，我很满意。",
      "修改。如果一切看起来不错，能否今天？",
      "当然。你需要我提供什么吗？",
      "记录。你能否通过电子邮件一下确认说明吗？",
      "当然。为什么要书面确认说明？",
      "文件说明。一旦我得到你的批准，我会很快"
    ],
    "roleplay": [
      "{a_person}几乎满意的",
      "Hỏi chỉnh sửa cuối, xin duyệt, xin xác nhận bằng văn bản và nói bước tiếp theo, dùng đủ 4 mẫu câu của bài",
      "看起来不错。我觉得我们快完成了。"
    ]
  },
  {
    "title": "交接{project}给{person}",
    "words": [
      [
        "文件事项",
        "wén jiàn",
        "n",
        "tệp tin"
      ],
      [
        "链接说明",
        "liàn jiē",
        "n",
        "liên kết"
      ],
      [
        "今日版本",
        "bǎn běn",
        "n",
        "phiên bản"
      ],
      [
        "支持",
        "zhī chí",
        "v",
        "hỗ trợ"
      ],
      [
        "下载",
        "xià zǎi",
        "v",
        "tải về"
      ]
    ],
    "frames": [
      {
        "en": "我很高兴今天能交接…",
        "vi": "Tôi rất vui khi hôm nay có thể bàn giao …",
        "structure": "我很高兴今天能交接 + 工作",
        "usage": "用来表达交接工作的愉快心情。"
      },
      {
        "en": "您可以从…下载所有文件事项。",
        "vi": "Bạn có thể tải tất cả tệp từ …",
        "structure": "您可以从 + 链接说明 + 下载所有文件事项。",
        "usage": "用来指示下载文件的来源。"
      },
      {
        "en": "请使用…今日版本进行打印。",
        "vi": "Vui lòng sử dụng phiên bản … để in.",
        "structure": "请使用 + 今日版本 + 进行打印。",
        "usage": "用来指导使用特定版本的文件。"
      },
      {
        "en": "如果您需要任何更改，请…",
        "vi": "Nếu bạn cần bất kỳ thay đổi nào, hãy …",
        "structure": "如果您需要任何更改，请 + 发送邮件。",
        "usage": "用来提供后续支持的联系方式。"
      }
    ],
    "dialogue": [
      "一切准备好了吗？",
      "我很高兴今天能交接{project}给{person}。",
      "太好了。我们可以在哪里找到它？",
      "您可以从这个链接说明下载所有文件事项。",
      "文件事项很多。我们应该使用哪个？",
      "请使用大今日版本进行打印和小今日版本用于社交媒体。",
      "谢谢。如果我们需要更改怎么办？",
      "支持。如果您需要任何更改，请很快"
    ],
    "roleplay": [
      "{a_person}接收最终工作",
      "Bàn giao, chỉ chỗ tải tệp, hướng dẫn dùng phiên bản và hỗ trợ sau, dùng đủ 4 mẫu câu của bài",
      "你好！那么，所有东西都完成了吗？我可以在哪里找到所有文件？"
    ]
  },
  {
    "title": "欢迎{a_person}来到展览",
    "words": [
      [
        "艺术家说明",
        "yì shù jiā",
        "n",
        "nghệ sĩ"
      ],
      [
        "名片",
        "míng piàn",
        "n",
        "danh thiếp"
      ],
      [
        "画作",
        "huà zuò",
        "n",
        "bức tranh"
      ],
      [
        "工作室",
        "gōng zuò shì",
        "n",
        "xưởng"
      ],
      [
        "活动",
        "huó dòng",
        "n",
        "sự kiện"
      ]
    ],
    "frames": [
      {
        "en": "你好！这个展览真不错，您来…",
        "vi": "Chào bạn! Triển lãm này thật tuyệt, bạn đến …",
        "structure": "你好！这个展览真不错，您来 + sự kiện",
        "usage": "Dùng để bắt chuyện tại sự kiện. 你来 + sự kiện."
      },
      {
        "en": "我在…工作，作为…",
        "vi": "Tôi làm việc tại …, với vai trò …",
        "structure": "我在 + 工作地点 + 工作，作为 + nghề nghiệp",
        "usage": "Giới thiệu nghề nghiệp của bạn. 我在 + nơi làm việc + 工作."
      },
      {
        "en": "您见过…吗？",
        "vi": "Bạn đã thấy … chưa?",
        "structure": "您见过 + 事物 + 吗？",
        "usage": "Hỏi về một thứ gì đó tại sự kiện. 您见过 + thứ + 吗？"
      },
      {
        "en": "我们保持联系吧。这是我的…",
        "vi": "Chúng ta giữ liên lạc nhé. Đây là … của tôi.",
        "structure": "我们保持联系吧。这是我的 + danh thiếp",
        "usage": "Xin thông tin liên lạc. 这是我的 + danh thiếp."
      }
    ],
    "dialogue": [
      "您好！这个展览真不错，您来{place}是为了什么？",
      "活动。艺术家说明。你好！这个展览真不错，您来具体情况",
      "真不错！您见过楼上的画作吗？",
      "名片。我在今天工作，作为今天",
      "很高兴和您聊天！",
      "您见过一下吗？",
      "谢谢！期待再次见面。",
      "工作室。我们保持联系吧。这是我的很快"
    ],
    "roleplay": [
      "在展览上与{person}交谈的友好者",
      "Bắt chuyện, giới thiệu nghề, hỏi về triển lãm và xin liên lạc, dùng đủ 4 mẫu câu của bài",
      "您好！这个展览真不错，您来这里是为了什么？"
    ]
  },
  {
    "title": "谈谈{person}的项目经历",
    "words": [
      [
        "活动说明",
        "huó dòng",
        "n",
        "chiến dịch"
      ],
      [
        "挑战",
        "tiǎo zhàn",
        "n",
        "thách thức"
      ],
      [
        "解决",
        "jiě jué",
        "v",
        "giải quyết"
      ],
      [
        "结果",
        "jié guǒ",
        "n",
        "kết quả"
      ],
      [
        "销售",
        "xiāo shòu",
        "n",
        "doanh số"
      ]
    ],
    "frames": [
      {
        "en": "一个我引以为傲的项目是…",
        "vi": "Một dự án mà tôi tự hào là …",
        "structure": "一个我引以为傲的项目是 + 项目描述",
        "usage": "用来介绍过去的项目，强调自豪感。"
      },
      {
        "en": "最大的挑战是…",
        "vi": "Thách thức lớn nhất là …",
        "structure": "最大的挑战是 + 描述挑战",
        "usage": "用来描述项目中遇到的主要困难。"
      },
      {
        "en": "为了解决这个问题，我们…",
        "vi": "Để giải quyết vấn đề này, chúng tôi …",
        "structure": "为了解决这个问题，我们 + 描述解决方案",
        "usage": "用来说明如何应对挑战。"
      },
      {
        "en": "结果是…",
        "vi": "Kết quả là …",
        "structure": "结果是 + 描述结果",
        "usage": "用来总结项目的成果。"
      }
    ],
    "dialogue": [
      "您好，{person}。请告诉我您做过的一个项目。",
      "一个我引以为傲的项目是去年的一个咖啡品牌活动说明。",
      "这个项目有什么困难吗？",
      "最大的挑战是时间非常紧迫。我们只有一周的时间。",
      "哇，您是怎么管理的？",
      "为了解决这个问题，我们一下",
      "结果怎么样？",
      "结果是我们按时推出，销售额增长了百分之二十。"
    ],
    "roleplay": [
      "{a_person}想了解您的项目经历",
      "Kể một dự án: làm gì, khó khăn, cách giải quyết và kết quả, dùng đủ 4 mẫu câu của bài",
      "您好，我看到您的作品集。请告诉我您做过的一个项目。"
    ]
  },
  {
    "title": "感谢{person}的努力在{project}",
    "words": [
      [
        "选择说明",
        "xuǎn zé",
        "n",
        "lựa chọn"
      ],
      [
        "简单说明",
        "jiǎn dān",
        "adj",
        "đơn giản"
      ],
      [
        "准备说明",
        "zhǔn bèi",
        "v",
        "chuẩn bị"
      ],
      [
        "项目",
        "xiàng mù",
        "n",
        "dự án"
      ],
      [
        "感谢",
        "gǎn xiè",
        "v",
        "cảm ơn"
      ]
    ],
    "frames": [
      {
        "en": "我选择说明了…因为…",
        "vi": "Tôi đã chọn … vì …",
        "structure": "我选择说明了 + 选择说明 + 因为 + 理由",
        "usage": "用来解释选择的原因。"
      },
      {
        "en": "在我们结束之前，有什么…吗？",
        "vi": "Trước khi chúng ta kết thúc, có điều gì… không?",
        "structure": "在我们结束之前，有什么 + 事情 + 吗？",
        "usage": "用来询问是否有需要 thay đổi. "
      },
      {
        "en": "我会在…后发送…",
        "vi": "Tôi sẽ gửi … ngay sau khi …",
        "structure": "我会在 + 时间 + 后发送 + 文件",
        "usage": "用来告知 gửi tài liệu. "
      },
      {
        "en": "谢谢你在这个项目上的…",
        "vi": "Cảm ơn bạn đã… trong dự án này.",
        "structure": "谢谢你在 + 项目 + 上的 + 贡献",
        "usage": "用来表达 cảm ơn. "
      }
    ],
    "dialogue": [
      "我不太确定这个新版本。为什么这么简单说明？",
      "我选择说明了简单说明的风格，因为它更容易记住。",
      "好的，这样说我明白了。我现在喜欢它。",
      "在我们结束之前，有什么今天吗？",
      "没有。它已经准备说明好了。",
      "完美。我会在你通过电子邮件批准后发送最终文件。",
      "我今天下午会处理。感谢你在这个项目上的努力。",
      "谢谢你在这个项目上的合作。很高兴与你一起工作。"
    ],
    "roleplay": [
      "{a_person}在项目结束时",
      "Giải thích lựa chọn, hỏi chỉnh sửa cuối, hẹn gửi tệp và cảm ơn, dùng đủ 4 mẫu câu của bài",
      "我已经看过最终版本了。但为什么这么简单？"
    ]
  },
  {
    "title": "关于{project}的反馈，{person}，我们只剩两天了",
    "words": [
      [
        "担忧",
        "dān yōu",
        "n",
        "lo ngại"
      ],
      [
        "信息说明",
        "xìn xī",
        "n",
        "thông tin"
      ],
      [
        "长度",
        "cháng dù",
        "n",
        "độ dài"
      ],
      [
        "解决说明",
        "jiě jué",
        "v",
        "giải quyết"
      ],
      [
        "步骤",
        "bù zhòu",
        "n",
        "bước"
      ]
    ],
    "frames": [
      {
        "en": "我理解。你现在对…有什么担忧？",
        "vi": "Tôi hiểu. Bạn hiện đang lo ngại điều gì về …?",
        "structure": "我理解。你现在对 + 事情 + 有什么担忧？",
        "usage": "用来询问对当前情况的主要担忧。"
      },
      {
        "en": "在接下来的两天里，我们可以…",
        "vi": "Trong hai ngày tới, chúng ta có thể …",
        "structure": "在接下来的两天里，我们可以 + 解决说明方案。",
        "usage": "用来提出解决方案或计划。"
      },
      {
        "en": "我们先专注于…，然后…",
        "vi": "Chúng ta hãy tập trung vào … trước, và …",
        "structure": "我们先专注于 + 优先事项 +，然后 + 其他事项。",
        "usage": "用来确定优先事项和计划。"
      },
      {
        "en": "我会每…跟进你，这样…",
        "vi": "Tôi sẽ kiểm tra bạn mỗi …, để …",
        "structure": "我会每 + 时间 + 跟进你，这样 + 你就知道进展。",
        "usage": "用来设定检查进度的时间表。"
      }
    ],
    "dialogue": [
      "第二版还是不对，我们在两天内要发布。",
      "步骤。我理解。你现在对具体情况有什么担忧？",
      "信息说明不清晰，长度也是个问题，太长了。",
      "在接下来的两天里，我们可以今天",
      "那其他的小变化呢？",
      "我们先专注于这两个问题，然后下周再做小变化。",
      "好的，但我真的很担心。",
      "解决说明。我会每很快跟进你，这样很快"
    ],
    "roleplay": [
      "在发布前两天感到压力的{person}",
      "Hỏi lo ngại chính, đưa kế hoạch 2 ngày, sắp xếp ưu tiên và hẹn cập nhật, dùng đủ 4 mẫu câu của bài",
      "我们有一个大问题。发布在两天内，而这个还不行。"
    ]
  },
  {
    "title": "感谢{a_person}来到{place}",
    "words": [
      [
        "客户",
        "kè hù",
        "n",
        "khách hàng"
      ],
      [
        "故事",
        "gù shì",
        "n",
        "câu chuyện"
      ],
      [
        "建议",
        "jiàn yì",
        "v",
        "đề xuất"
      ],
      [
        "担忧说明",
        "dān yōu",
        "n",
        "lo lắng"
      ],
      [
        "样本说明",
        "yàng běn",
        "n",
        "bản mẫu"
      ]
    ],
    "frames": [
      {
        "en": "在我们开始之前，您能告诉我…吗？",
        "vi": "Trước khi chúng ta bắt đầu, bạn có thể cho tôi biết… không?",
        "structure": "在我们开始之前，您能告诉我 + 事情吗？",
        "usage": "用来询问对方的信息，结构清晰。"
      },
      {
        "en": "我的建议是…",
        "vi": "Đề xuất của tôi là…",
        "structure": "我的建议是 + 提出建议",
        "usage": "用来表达自己的想法或建议。"
      },
      {
        "en": "您最担忧说明的部分是…？",
        "vi": "Bạn lo lắng phần nào nhất?",
        "structure": "您最担忧说明的部分是 + 询问具体部分",
        "usage": "用来询问对方的担忧，促进讨论。"
      },
      {
        "en": "我会在…之前准备好…",
        "vi": "Tôi sẽ chuẩn bị… trước…",
        "structure": "我会在 + 时间 + 之前准备好 + 事情",
        "usage": "用来承诺在特定时间前完成某事。"
      }
    ],
    "dialogue": [
      "谢谢您来参加会议。我们需要启动一个新的客户活动。",
      "在我们开始之前，您能告诉我具体情况吗？",
      "主要是大城市的年轻父母。",
      "我明白了。我的建议是使用忙碌家庭的短故事。",
      "我喜欢这个，但有一个部分让我担忧说明。",
      "好的。您最担忧说明的部分是哪个？",
      "故事可能对在线广告来说太长了。我们需要尽快的东西。",
      "好点子。我会把它们缩短。我会在周五之前准备好样本说明。"
    ],
    "roleplay": [
      "{a_person}与{person_vi}的真实项目讨论",
      "Dẫn dắt trọn cuộc trao đổi: hỏi brief, đề xuất ý tưởng, xử lý băn khoăn, chốt mốc gửi bản mẫu, dùng đủ 4 mẫu câu của bài",
      "您好。我们需要启动一个新项目，我们没有太多时间。我们从哪里开始？"
    ]
  }
]
;

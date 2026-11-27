/** Mandarin learnable content for cluster (30 days). Metadata from English engineering.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = 
[
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "安全",
        "ān quán",
        "n",
        "an toàn"
      ],
      [
        "团队",
        "tuán duì",
        "n",
        "đội"
      ],
      [
        "工作",
        "gōng zuò",
        "v",
        "làm việc"
      ],
      [
        "早上",
        "zǎo shang",
        "n",
        "buổi sáng"
      ],
      [
        "介绍",
        "jiè shào",
        "v",
        "giới thiệu"
      ]
    ],
    "frames": [
      {
        "en": "你好。我想介绍一下…",
        "vi": "Xin chào. Tôi muốn giới thiệu về …",
        "structure": "你好。我想介绍一下 + tên",
        "usage": "Câu giới thiệu bản thân. 我想介绍一下 + tên."
      },
      {
        "en": "你在哪个班组工作？…",
        "vi": "Bạn làm việc ở nhóm nào?",
        "structure": "你在 + nhóm + 工作？",
        "usage": "Hỏi về nhóm làm việc. 你在 + nhóm + 工作？"
      },
      {
        "en": "我在早班工作。…",
        "vi": "Tôi làm việc ca sáng.",
        "structure": "我在 + ca + 工作。",
        "usage": "Nói về ca làm việc. 我在 + ca + 工作。"
      },
      {
        "en": "你能告诉我谁负责安全吗？…",
        "vi": "Bạn có thể cho tôi biết ai phụ trách an toàn không?",
        "structure": "你能告诉我 + ai + 吗？",
        "usage": "Hỏi về người phụ trách. 你能告诉我 + ai + 吗？"
      }
    ],
    "dialogue": [
      "你好。我想介绍一下…我是新来的{job}。",
      "你好。我想介绍一下具体情况",
      "我在{unit}工作。今天是我的第一天。",
      "团队。你在哪个班组工作？",
      "是的。我在早班工作。",
      "我在早班工作。",
      "问我或者小梅。我可以在休息后带你参观。",
      "早上。你能告诉我谁负责安全吗？"
    ],
    "roleplay": [
      "在{place}的{a_person}与您见面",
      "Giới thiệu tên, công việc, ca làm, hỏi người phụ trách an toàn và chào thân thiện; dùng đủ 4 mẫu câu của bài",
      "你好。我没有见过你。你是新来的吗？"
    ]
  },
  {
    "title": "早上好。今天的任务是{person}的工作。",
    "words": [
      [
        "设备",
        "shè bèi",
        "n",
        "thiết bị"
      ],
      [
        "清理",
        "qīng lǐ",
        "v",
        "dọn dẹp"
      ],
      [
        "区域",
        "qū yù",
        "n",
        "khu vực"
      ],
      [
        "截止日期",
        "jié zhǐ rì qī",
        "n",
        "thời hạn"
      ],
      [
        "顺序",
        "shùn xù",
        "n",
        "thứ tự"
      ]
    ],
    "frames": [
      {
        "en": "早上好。今天的任务是…",
        "vi": "Chào buổi sáng. Công việc hôm nay là …",
        "structure": "早上好。今天的任务是 + công việc",
        "usage": "Câu chào đầu khi giao việc. 今天的任务是 + công việc."
      },
      {
        "en": "那么，我先…，然后…",
        "vi": "Vậy thì, trước tiên tôi sẽ …, sau đó …",
        "structure": "那么，我先 + động từ + ，然后 + 动词",
        "usage": "Câu nhắc lại thứ tự công việc. 我先 + động từ + ，然后 + động từ."
      },
      {
        "en": "请问…的截止日期是什么？",
        "vi": "Xin hỏi, thời hạn cho … là gì?",
        "structure": "请问 + công việc + 的截止日期是什么？",
        "usage": "Câu hỏi về thời hạn. 的截止日期是什么？"
      },
      {
        "en": "让我重复一下：…",
        "vi": "Để tôi nhắc lại: …",
        "structure": "让我重复一下： + thứ tự công việc",
        "usage": "Câu nhắc lại thứ tự công việc đã được giao."
      }
    ],
    "dialogue": [
      "您好。今天的任务是检查{equipment}和清理工作区域。",
      "设备。早上好。今天的任务是具体情况",
      "好的。接下来，帮图安搬箱子。",
      "那么，我先今天，然后今天",
      "十一点，请在中午之前完成。",
      "请问一下的截止日期是什么？",
      "不需要。只需按顺序完成所有任务。",
      "明白了。让我重复一下：检查，清理，然后在十一点前帮图安。"
    ],
    "roleplay": [
      "你的{person}在早上分配任务",
      "Nghe việc được giao, nhắc lại thứ tự, hỏi hạn chót và tóm tắt lại; dùng đủ 4 mẫu câu của bài",
      "早上好。今天的任务是检查{equipment}和清理工作区域。"
    ]
  },
  {
    "title": "问{person}关于{place}的工具和保护装备",
    "words": [
      [
        "头盔",
        "tóu kuī",
        "n",
        "mũ bảo hộ"
      ],
      [
        "耳塞",
        "ěr sāi",
        "n",
        "bịt tai"
      ],
      [
        "手套",
        "shǒu tào",
        "n",
        "găng tay"
      ],
      [
        "工具箱",
        "gōng jù xiāng",
        "n",
        "hộp dụng cụ"
      ],
      [
        "蓝色盒子",
        "lán sè hé zi",
        "n",
        "hộp màu xanh"
      ]
    ],
    "frames": [
      {
        "en": "我需要…吗？",
        "vi": "Tôi cần … không?",
        "structure": "我需要 + 工具/装备 + 吗？",
        "usage": "用来询问是否需要某种工具或装备。"
      },
      {
        "en": "我可以在哪里找到…？",
        "vi": "Tôi có thể tìm thấy … ở đâu?",
        "structure": "我可以在哪里找到 + 工具/装备 + ？",
        "usage": "用来询问某物的位置。"
      },
      {
        "en": "我可以借用你的…吗？",
        "vi": "Tôi có thể mượn … của bạn không?",
        "structure": "我可以借用你的 + 工具/装备 + 吗？",
        "usage": "用来请求借用某物。"
      },
      {
        "en": "我会把…放回…",
        "vi": "Tôi sẽ để … lại vào …",
        "structure": "我会把 + 工具 + 放回 + 地点",
        "usage": "用来承诺将物品放回原处。"
      }
    ],
    "dialogue": [
      "你准备好开始了吗？",
      "差不多。我需要头盔吗？",
      "是的，还需要耳塞。这里很吵，所以要戴上耳塞。",
      "好的。我可以在哪里找到手套和耳塞？",
      "在门口附近的蓝色盒子里。",
      "谢谢。我可以借用你的工具箱吗？",
      "当然。完成后请把它带回来。",
      "没问题。我会把工具放回盒子里。"
    ],
    "roleplay": [
      "{a_person}帮助你准备",
      "Hỏi về đồ bảo hộ, nơi để đồ, mượn hộp dụng cụ và hứa trả lại; dùng đủ 4 mẫu câu của bài",
      "你好，准备好了吗？你需要什么工具吗？"
    ]
  },
  {
    "title": "安全规则在{place}",
    "words": [
      [
        "鞋子",
        "xié zi",
        "n",
        "giày"
      ],
      [
        "手机",
        "shǒu jī",
        "n",
        "điện thoại"
      ],
      [
        "吸烟",
        "xī yān",
        "v",
        "hút thuốc"
      ],
      [
        "出口",
        "chū kǒu",
        "n",
        "cửa ra"
      ],
      [
        "墙壁",
        "qiáng bì",
        "n",
        "bức tường"
      ]
    ],
    "frames": [
      {
        "en": "我们必须在任何时候…",
        "vi": "Chúng ta phải … vào mọi lúc",
        "structure": "我们必须在任何时候 + hành động",
        "usage": "Câu khẳng định về quy định an toàn. 我们必须 + làm gì đó."
      },
      {
        "en": "我们不可以在…附近…",
        "vi": "Chúng ta không được … gần …",
        "structure": "我们不可以在 + địa điểm + 附近 + hành động",
        "usage": "Câu khẳng định về điều không được phép. 我们不可以在 + nơi nào đó + gần + hành động."
      },
      {
        "en": "我们可以在…吗？",
        "vi": "Chúng ta có thể … ở … không?",
        "structure": "我们可以在 + địa điểm + 吗？",
        "usage": "Câu hỏi về điều được phép. 我们可以在 + nơi nào đó + 吗？"
      },
      {
        "en": "如果…我应该怎么办？",
        "vi": "Nếu … tôi nên làm gì?",
        "structure": "如果 + tình huống + 我应该怎么办？",
        "usage": "Câu hỏi về cách xử lý tình huống. 如果 + tình huống + 我应该怎么办？"
      }
    ],
    "dialogue": [
      "您好。让我们回顾一下安全规则。首先，任何时候都要穿鞋子。",
      "我们必须在任何时候穿鞋子，对吗？",
      "对。而且不可以在设备附近使用手机。",
      "我明白了。我们不可以在设备附近使用手机。",
      "正确。吸烟也不允许在里面。",
      "我们可以在大门外吸烟吗？",
      "可以，只能在吸烟区。每条安全规则都在墙壁上。",
      "谢谢。如果发生火灾，我应该怎么办？出口在哪里？"
    ],
    "roleplay": [
      "你的{person}解释安全规则",
      "Nhắc lại quy định phải và không được làm, hỏi điều được phép và cách xử lý khi có cháy; dùng đủ 4 mẫu câu của bài",
      "在开始之前，我需要解释安全规则。"
    ]
  },
  {
    "title": "请{person}再说一遍",
    "words": [
      [
        "箱子",
        "xiāng zi",
        "n",
        "hộp"
      ],
      [
        "搬",
        "bān",
        "v",
        "di chuyển"
      ],
      [
        "时间",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "确认",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "区域说明",
        "qūyù",
        "n",
        "khu vực"
      ]
    ],
    "frames": [
      {
        "en": "请再说一遍…",
        "vi": "Xin vui lòng nhắc lại …",
        "structure": "请再说一遍 + nội dung",
        "usage": "Dùng khi không nghe rõ và muốn người khác nhắc lại."
      },
      {
        "en": "请大声一点，我没听清…",
        "vi": "Xin nói to hơn một chút, tôi không nghe rõ …",
        "structure": "请大声一点，我没听清 + nội dung",
        "usage": "Dùng khi cần người khác nói to hơn."
      },
      {
        "en": "你是说…还是…？",
        "vi": "Bạn có ý nói … hay …?",
        "structure": "你是说 + lựa chọn 1 + 还是 + lựa chọn 2",
        "usage": "Dùng để xác nhận thông tin."
      },
      {
        "en": "只是确认，…",
        "vi": "Chỉ để xác nhận, …",
        "structure": "只是确认，+ nội dung",
        "usage": "Dùng để xác nhận thông tin đã nghe."
      }
    ],
    "dialogue": [
      "请把箱子搬到区域说明B，十点后。",
      "请再说一遍…这里太吵了。",
      "请把箱子搬到区域说明B。十点后。",
      "请大声一点，我没听清今天",
      "十点钟。区域说明B，装卸区。",
      "时间。你是说装卸区在门口还是在办公室后面？",
      "在办公室后面。",
      "只是确认，装卸区在办公室后面，十点后。谢谢。"
    ],
    "roleplay": [
      "{a_person}在嘈杂的地方说话很快",
      "Đề nghị nhắc lại, xin nói to hơn, hỏi lại chi tiết và xác nhận thông tin; dùng đủ 4 mẫu câu của bài",
      "请把这些搬到区域C，两个小时后回来。好吗？"
    ]
  },
  {
    "title": "发现问题与{person}沟通",
    "words": [
      [
        "漏油",
        "lòu yóu",
        "v",
        "rò rỉ dầu"
      ],
      [
        "检查",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ],
      [
        "电源",
        "diàn yuán",
        "n",
        "nguồn điện"
      ],
      [
        "地板",
        "dì bǎn",
        "n",
        "sàn nhà"
      ],
      [
        "噪音",
        "zào yīn",
        "n",
        "tiếng ồn"
      ]
    ],
    "frames": [
      {
        "en": "有问题…",
        "vi": "Có vấn đề với …",
        "structure": "有问题 + 设备",
        "usage": "用于报告设备的问题。"
      },
      {
        "en": "我注意到…",
        "vi": "Tôi nhận thấy …",
        "structure": "我注意到 + 现象",
        "usage": "用于描述观察到的现象。"
      },
      {
        "en": "我已经…",
        "vi": "Tôi đã …",
        "structure": "我已经 + 行动",
        "usage": "用于说明已采取的措施。"
      },
      {
        "en": "你能来…吗？",
        "vi": "Bạn có thể đến … không?",
        "structure": "你能来 + 地点 + 吗？",
        "usage": "用于请求某人来检查。"
      }
    ],
    "dialogue": [
      "你好，有什么问题吗？",
      "有问题{equipment}…",
      "什么问题？",
      "我注意到地板上漏油，当我开始工作时。",
      "有没有奇怪的噪音？你停工了吗？",
      "没有奇怪的噪音。我已经立刻关掉电源。",
      "很好。我现在很忙，但我十点可以来。",
      "好的。你能来检查得早一点吗？我们现在不能工作。"
    ],
    "roleplay": [
      "你的{person}在电话里",
      "Báo vấn đề, mô tả điều thấy được, nói việc đã làm và đề nghị đến kiểm tra; dùng đủ 4 mẫu câu của bài",
      "你好，我很忙。重要吗？"
    ]
  },
  {
    "title": "早上好，{person}，请检查{equipment}",
    "words": [
      [
        "提醒",
        "tí xǐng",
        "v",
        "nhắc nhở"
      ],
      [
        "电工",
        "diàn gōng",
        "n",
        "thợ điện"
      ],
      [
        "光线",
        "guāng xiàn",
        "n",
        "ánh sáng"
      ],
      [
        "区域事项",
        "qū yù",
        "n",
        "khu vực"
      ],
      [
        "暂时",
        "zàn shí",
        "adv",
        "tạm thời"
      ]
    ],
    "frames": [
      {
        "en": "早上好。我会检查…，然后清理…",
        "vi": "Chào buổi sáng. Tôi sẽ kiểm tra …, sau đó tôi sẽ dọn dẹp …",
        "structure": "早上好。我会检查 + 设备 + ，然后清理 + 区域事项",
        "usage": "Dùng để lên kế hoạch cho công việc trong ngày."
      },
      {
        "en": "抱歉，我没有听清楚…，你能再说一遍吗？",
        "vi": "Xin lỗi, tôi không nghe rõ …, bạn có thể nói lại không?",
        "structure": "抱歉，我没有听清楚 + 内容 + ，你能再说一遍吗？",
        "usage": "Dùng để yêu cầu người khác nhắc lại thông tin."
      },
      {
        "en": "顺便说一下，…不太正常。",
        "vi": "Nhân tiện, … không hoạt động bình thường.",
        "structure": "顺便说一下， + 问题 + 不太正常。",
        "usage": "Dùng để thông báo về vấn đề gặp phải."
      },
      {
        "en": "我现在应该…吗？",
        "vi": "Tôi có nên … bây giờ không?",
        "structure": "我现在应该 + 做 gì + 吗？",
        "usage": "Dùng để hỏi về hành động tạm thời."
      }
    ],
    "dialogue": [
      "早上好。请检查{equipment}，然后清理区域事项A。",
      "暂时。早上好。我会检查具体情况，然后清理具体情况",
      "很好。提醒一下：请佩戴手套和耳塞。",
      "抱歉，我没有听清楚今天，你能再说一遍吗？",
      "手套和耳塞。还有其他需要注意的吗？",
      "是的，顺便说一下，区域事项A的光线不太正常。它一直在闪烁。",
      "谢谢，我会叫电工。",
      "太好了。我现在应该在区域事项B工作吗？"
    ],
    "roleplay": [
      "你的{person}在班前会议上",
      "Nhận việc, nhắc lại, xin nhắc lại khi chưa nghe rõ, báo một vấn đề và hỏi cách làm tạm thời; dùng đủ 4 mẫu câu của bài",
      "早上好！准备好了吗？今天的计划是这样的。"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "检查说明",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ],
      [
        "步骤",
        "bù zhòu",
        "n",
        "bước"
      ],
      [
        "注意",
        "zhù yì",
        "v",
        "chú ý"
      ],
      [
        "边缘",
        "biān yuán",
        "n",
        "điểm cạnh"
      ],
      [
        "清单",
        "qīng dān",
        "n",
        "danh sách"
      ]
    ],
    "frames": [
      {
        "en": "让我告诉你怎么…",
        "vi": "Để tôi chỉ cho bạn cách …",
        "structure": "让我告诉你怎么 + 动作",
        "usage": "用来引入指导或说明的句子。"
      },
      {
        "en": "首先…，然后…",
        "vi": "Bắt đầu bằng …, và sau đó …",
        "structure": "首先 + 动作， 然后 + 动作",
        "usage": "用于描述步骤的连接词。"
      },
      {
        "en": "确保你…",
        "vi": "Hãy chắc chắn rằng bạn …",
        "structure": "确保你 + 动作",
        "usage": "用于提醒注意事项。"
      },
      {
        "en": "小心…，因为…",
        "vi": "Hãy cẩn thận với …, vì …",
        "structure": "小心 + 名词， 因为 + 原因",
        "usage": "用于提醒危险或注意事项。"
      }
    ],
    "dialogue": [
      "您好。我该怎么做这个{job}？",
      "没问题。让我告诉你怎么做…，一步一步来。",
      "谢谢。我从哪里开始？",
      "步骤。首先戴上手套，开始阅读清单，然后检查说明每个部分。",
      "好的。我怎么检查说明每个部分？",
      "注意。确保你像这样拿着，并查看两侧。",
      "这危险吗？",
      "小心边缘，因为它们可能会割伤你。"
    ],
    "roleplay": [
      "一位需要帮助的新{person}",
      "Hướng dẫn 3 bước có từ nối, nhấn mạnh điểm quan trọng và nhắc chú ý an toàn; dùng đủ 4 mẫu câu của bài",
      "您好，我是新来的。您能告诉我该做什么吗？"
    ]
  },
  {
    "title": "测量和温度给{person}的建议",
    "words": [
      [
        "测量",
        "cè liàng",
        "v",
        "đo lường"
      ],
      [
        "温度",
        "wēn dù",
        "n",
        "nhiệt độ"
      ],
      [
        "公斤",
        "gōng jīn",
        "n",
        "kilô"
      ],
      [
        "差别",
        "chā bié",
        "n",
        "sự khác biệt"
      ],
      [
        "数字",
        "shù zì",
        "n",
        "số"
      ]
    ],
    "frames": [
      {
        "en": "这个部件的长度是…",
        "vi": "Chiều dài của bộ phận này là …",
        "structure": "这个部件的长度是 + 数字",
        "usage": "用来询问部件的长度，后面接数字."
      },
      {
        "en": "现在的温度是…度。",
        "vi": "Nhiệt độ hiện tại là … độ.",
        "structure": "现在的温度是 + 数字 + 度",
        "usage": "用来报告当前的温度，后面接数字."
      },
      {
        "en": "你说箱子的重量是…公斤吗？",
        "vi": "Bạn nói trọng lượng của hộp là … kilô phải không?",
        "structure": "你说箱子的重量是 + 数字 + 公斤吗？",
        "usage": "用来确认重量，后面接数字."
      },
      {
        "en": "抱歉，我听错了。请再说一遍：…",
        "vi": "Xin lỗi, tôi đã nghe nhầm. Xin hãy nói lại: …",
        "structure": "抱歉，我听错了。请再说一遍： + 数字",
        "usage": "用来请求对方重复数字."
      }
    ],
    "dialogue": [
      "您好。这部分的测量是多少？",
      "数字。这个部件的长度是三点五米。",
      "现在的温度是多少？",
      "现在的温度是四十度。",
      "你说箱子的重量是五十公斤吗？",
      "你说箱子的重量是一下公斤吗？",
      "抱歉，听起来很难分辨。",
      "差别。抱歉，我听错了。请再说一遍：很快"
    ],
    "roleplay": [
      "{a_person}在工地上询问测量和温度",
      "Đọc rõ số đo, nhiệt độ, số lượng và sửa lại khi bị nghe nhầm; dùng đủ 4 mẫu câu của bài",
      "您好，工地上很吵。您说箱子的重量是多少公斤？"
    ]
  },
  {
    "title": "关于{project}的质量检查",
    "words": [
      [
        "样本",
        "yàng běn",
        "n",
        "mẫu"
      ],
      [
        "划痕",
        "huá hén",
        "n",
        "vết xước"
      ],
      [
        "标准",
        "biāo zhǔn",
        "n",
        "tiêu chuẩn"
      ],
      [
        "返工",
        "fǎn gōng",
        "v",
        "làm lại"
      ],
      [
        "报告",
        "bào gào",
        "n",
        "báo cáo"
      ]
    ],
    "frames": [
      {
        "en": "我们检查了…样本，…通过。",
        "vi": "Chúng tôi đã kiểm tra … mẫu, và … đạt.",
        "structure": "我们检查了 + 数量 + 样本，+ 数量 + 通过。",
        "usage": "用来报告检查结果，强调通过的样本数量。"
      },
      {
        "en": "…因为…",
        "vi": "… vì …",
        "structure": "…因为 + 原因。",
        "usage": "用来说明未通过的原因。"
      },
      {
        "en": "它们低于…，所以我们需要…",
        "vi": "Chúng thấp hơn …, vì vậy chúng ta cần …",
        "structure": "它们低于 + 标准 + ，所以我们需要 + 动作。",
        "usage": "用来说明需要采取的措施。"
      },
      {
        "en": "我会在…之前把…发给你。",
        "vi": "Tôi sẽ gửi … cho bạn trước …",
        "structure": "我会在 + 时间 + 之前把 + 报告 + 发给你。",
        "usage": "用来承诺发送报告的时间。"
      }
    ],
    "dialogue": [
      "你完成质量检查了吗？",
      "是的。我们检查了十个样本，八个通过。",
      "很好。那另外两个呢？",
      "两个样本因为划痕没有通过。",
      "这算大问题吗？",
      "不算大，但它们低于我们的标准，所以我们需要返工。",
      "好的。我可以看看结果吗？",
      "当然。我会在四点之前把完整的报告发给你。"
    ],
    "roleplay": [
      "{a_person}询问质量检查情况",
      "Báo số mẫu đạt, không đạt, lý do, việc cần làm và hẹn gửi báo cáo; dùng đủ 4 mẫu câu của bài",
      "您好，我需要质量结果。检查结果怎么样？"
    ]
  },
  {
    "title": "关于{project}的质量问题",
    "words": [
      [
        "缺陷",
        "quē xiàn",
        "n",
        "lỗi"
      ],
      [
        "批次",
        "pī cì",
        "n",
        "lô hàng"
      ],
      [
        "破裂",
        "pò liè",
        "v",
        "bị nứt"
      ],
      [
        "数量",
        "shù liàng",
        "n",
        "số lượng"
      ],
      [
        "照片",
        "zhào piàn",
        "n",
        "ảnh"
      ]
    ],
    "frames": [
      {
        "en": "我们发现…在…",
        "vi": "Chúng tôi phát hiện … trong …",
        "structure": "我们发现 + 问题 + 在 + 地点",
        "usage": "用来报告发现的问题。"
      },
      {
        "en": "关于…的数量是…",
        "vi": "Về số lượng … là …",
        "structure": "关于 + 问题 + 的数量是 + 数字",
        "usage": "用来说明数量。"
      },
      {
        "en": "它开始于…，在我们…之后。",
        "vi": "Nó bắt đầu từ …, sau khi chúng tôi …",
        "structure": "它开始于 + 时间 + ，在我们 + 动作 + 之后",
        "usage": "用来说明问题开始的时间。"
      },
      {
        "en": "我会给你…，这样你就可以…",
        "vi": "Tôi sẽ gửi cho bạn …, để bạn có thể …",
        "structure": "我会给你 + 物品 + ，这样你就可以 + 动作",
        "usage": "用来提议发送照片或文件。"
      }
    ],
    "dialogue": [
      "您好。您打电话是关于问题吗？",
      "是的。我们发现一些缺陷在{project}的最后批次。",
      "是什么样的缺陷？数量是多少？",
      "关于今天的数量是今天",
      "这是什么时候开始的？",
      "破裂。它开始于今天早上，在我们打开新批次之后。",
      "我明白了。您能给我看看吗？",
      "当然。我会给你一些照片，这样你就可以检查它们。"
    ],
    "roleplay": [
      "{a_person}需要报告质量问题",
      "Báo lỗi gì, số lượng, thời điểm bắt đầu và đề nghị gửi ảnh; dùng đủ 4 mẫu câu của bài",
      "您好，我收到了您的消息。批次有什么问题？"
    ]
  },
  {
    "title": "小心{person}，地板滑",
    "words": [
      [
        "滑",
        "huá",
        "adj",
        "trơn"
      ],
      [
        "表面",
        "biǎo miàn",
        "n",
        "bề mặt"
      ],
      [
        "安全说明",
        "ān quán",
        "n",
        "an toàn"
      ],
      [
        "左边",
        "zuǒ biān",
        "n",
        "bên trái"
      ],
      [
        "重",
        "zhòng",
        "adj",
        "nặng"
      ]
    ],
    "frames": [
      {
        "en": "小心！地板是…",
        "vi": "Cảnh báo! Sàn nhà thì …",
        "structure": "小心！地板是 + tính từ",
        "usage": "Câu cảnh báo về tình trạng của sàn nhà."
      },
      {
        "en": "不要靠近…因为…",
        "vi": "Đừng lại gần … vì …",
        "structure": "不要靠近 + danh từ + 因为 + lý do",
        "usage": "Câu chỉ dẫn về việc tránh xa một khu vực nguy hiểm."
      },
      {
        "en": "走左边会更安全说明。…",
        "vi": "Đi bên trái sẽ an toàn hơn.",
        "structure": "走 + bên + 会 + tính từ",
        "usage": "Câu chỉ dẫn về hướng đi an toàn."
      },
      {
        "en": "如果你需要帮助，请告诉我。…",
        "vi": "Nếu bạn cần giúp đỡ, hãy cho tôi biết.",
        "structure": "如果 + bạn + cần + danh từ + 请 + động từ",
        "usage": "Câu đề nghị giúp đỡ."
      }
    ],
    "dialogue": [
      "您好，我要去拿那边的工具。",
      "滑。小心！地板是具体情况",
      "哦，谢谢。我可以走过那个区域吗？",
      "不要靠近那个区域，因为有热表面。",
      "我不知道。哪条路是安全说明的？",
      "走左边会更安全说明。",
      "好的。不过工具很重。",
      "如果你需要帮助，请告诉我。"
    ],
    "roleplay": [
      "{a_person}没有看到危险",
      "Cảnh báo nhanh, nói lý do, chỉ đường an toàn và đề nghị giúp; dùng đủ 4 mẫu câu của bài",
      "我就快点走过去。"
    ]
  },
  {
    "title": "更新{person}在{place}的进度",
    "words": [
      [
        "延迟",
        "yán chí",
        "n",
        "sự chậm trễ"
      ],
      [
        "百分之八十",
        "bǎi fēn zhī bā shí",
        "n",
        "tám mươi phần trăm"
      ],
      [
        "进度",
        "jìn dù",
        "n",
        "tiến độ"
      ],
      [
        "解决",
        "jiě jué",
        "v",
        "giải quyết"
      ],
      [
        "确认说明",
        "quèrèn",
        "v",
        "xác nhận"
      ]
    ],
    "frames": [
      {
        "en": "你好。我们已经完成了…的工作。",
        "vi": "Chào bạn. Chúng tôi đã hoàn thành… công việc.",
        "structure": "你好。我们已经完成了 + 百分比 + 的工作。",
        "usage": "用于汇报工作进度，强调已完成的比例。"
      },
      {
        "en": "我们遇到了一个小…，但…",
        "vi": "Chúng tôi gặp một… nhỏ, nhưng…",
        "structure": "我们遇到了一个小 + 问题 + ，但 + 解决方案。",
        "usage": "用于描述遇到的问题和解决方案。"
      },
      {
        "en": "我们仍然按计划进行…",
        "vi": "Chúng tôi vẫn đang theo kế hoạch cho…",
        "structure": "我们仍然按计划进行 + 时间节点。",
        "usage": "用于确认进度是否按计划进行。"
      },
      {
        "en": "我们将在…之前完成剩余的工作。",
        "vi": "Chúng tôi sẽ hoàn thành phần còn lại trước…",
        "structure": "我们将在 + 时间 + 之前完成剩余的工作。",
        "usage": "用于说明完成剩余工作的时间。"
      }
    ],
    "dialogue": [
      "你好。我们需要更新进度。",
      "确认说明。你好。我们已经完成了具体情况的工作。",
      "很好。有问题吗？",
      "百分之八十。我们遇到了一个小延迟，但我们已经解决了。",
      "那么你们会按时完成吗？",
      "是的，我们仍然按计划进行星期五。",
      "太好了。最后一部分呢？",
      "我们将在星期四之前完成剩余的工作。"
    ],
    "roleplay": [
      "{a_person}在{home}检查进度",
      "Báo phần trăm đã xong, khó khăn nhỏ, xác nhận đúng tiến độ và hẹn hoàn thành phần còn lại; dùng đủ 4 mẫu câu của bài",
      "你好。我需要一个快速的更新。我们进展如何？"
    ]
  },
  {
    "title": "检查结果与{person}的进度",
    "words": [
      [
        "样本说明",
        "yàng běn",
        "n",
        "mẫu"
      ],
      [
        "缺陷说明",
        "quē xiàn",
        "n",
        "lỗi"
      ],
      [
        "批次说明",
        "pī cì",
        "n",
        "lô hàng"
      ],
      [
        "安全事项",
        "ān quán",
        "n",
        "an toàn"
      ],
      [
        "进度说明",
        "jìn dù",
        "n",
        "tiến độ"
      ]
    ],
    "frames": [
      {
        "en": "今天的检查结果是…",
        "vi": "Kết quả kiểm tra hôm nay là …",
        "structure": "今天的检查结果是 + 结果",
        "usage": "用于报告检查结果，后面跟具体内容。"
      },
      {
        "en": "所有的缺陷说明来自于…",
        "vi": "Tất cả các lỗi đều đến từ …",
        "structure": "所有的缺陷说明来自于 + 来源",
        "usage": "用于说明缺陷的来源。"
      },
      {
        "en": "我们在…有一个安全事项事故，但没有人受伤。",
        "vi": "Chúng tôi đã có một sự cố an toàn ở … nhưng không ai bị thương.",
        "structure": "我们在 + 地点 + 有一个安全事项事故，但没有人受伤。",
        "usage": "用于报告安全事故。"
      },
      {
        "en": "总体来说，我们的进度说明是…",
        "vi": "Tổng thể, tiến độ của chúng ta là …",
        "structure": "总体来说，我们的进度说明是 + 进度说明",
        "usage": "用于总结进度情况。"
      }
    ],
    "dialogue": [
      "今天的检查结果是？",
      "今天的检查结果是九十个样本说明通过，十个因为划痕被拒绝。",
      "十个？这很多。它们来自哪里？",
      "所有的缺陷说明来自于一个批次说明。我们已经把那个批次说明放到一边了。",
      "很好。有安全事项问题吗？",
      "我们在一下有一个安全事项事故，但没有人受伤。",
      "谢谢你告诉我。我们还在按时吗？",
      "总体来说，我们的进度说明是很快"
    ],
    "roleplay": [
      "你的{person}在一天结束时",
      "Báo kết quả kiểm tra, nguồn lỗi, sự cố an toàn và tiến độ chung; dùng đủ 4 mẫu câu của bài",
      "您好，今天的检查结果是什么？"
    ]
  },
  {
    "title": "订购{a_person}的材料",
    "words": [
      [
        "过滤器",
        "guò lǜ qì",
        "n",
        "bộ lọc"
      ],
      [
        "手套说明",
        "shǒu tào",
        "n",
        "găng tay"
      ],
      [
        "单位",
        "dān wèi",
        "n",
        "đơn vị"
      ],
      [
        "价格",
        "jià gé",
        "n",
        "giá"
      ],
      [
        "交货",
        "jiāo huò",
        "v",
        "giao hàng"
      ]
    ],
    "frames": [
      {
        "en": "您好。我想订购…，物品代码…",
        "vi": "Xin chào. Tôi muốn đặt hàng …, mã hàng …",
        "structure": "您好。我想订购 + 名称 + ，物品代码 + 代码",
        "usage": "用于表达订购请求，包含物品名称和代码。"
      },
      {
        "en": "请问您有…吗？",
        "vi": "Xin hỏi, bạn có … không?",
        "structure": "请问您有 + 名称 + 吗？",
        "usage": "用于询问库存情况。"
      },
      {
        "en": "请问…的单位价格是多少？",
        "vi": "Xin hỏi, … có đơn giá là bao nhiêu?",
        "structure": "请问 + 名称 + 的单位价格 + 是多少？",
        "usage": "用于询问价格。"
      },
      {
        "en": "能否把…交货到…？",
        "vi": "Bạn có thể giao … đến … không?",
        "structure": "能否把 + 名称 + 交货到 + 地点？",
        "usage": "用于请求交货地点。"
      }
    ],
    "dialogue": [
      "您好。欢迎来到Delta Supplies。有什么我可以帮助您的吗？",
      "过滤器。您好。我想订购具体情况，物品代码具体情况",
      "好的。还有其他需要吗？",
      "请问您有手套说明吗？",
      "是的，我们有很多。",
      "请问手套说明的单位价格是多少？",
      "每双两美元。我们可以在星期四交货。",
      "能否把所有东西交货到星期四早上在主门？"
    ],
    "roleplay": [
      "{a_person}在Delta Supplies下订单",
      "Đặt hàng có tên, mã, hỏi hàng có sẵn, hỏi đơn giá và yêu cầu nơi giao; dùng đủ 4 mẫu câu của bài",
      "您好，Delta Supplies。您今天需要什么？"
    ]
  },
  {
    "title": "关于{person}的交货延迟",
    "words": [
      [
        "过滤器说明",
        "guò lǜ qì",
        "n",
        "bộ lọc"
      ],
      [
        "问题",
        "wèn tí",
        "n",
        "vấn đề"
      ],
      [
        "卡车",
        "kǎ chē",
        "n",
        "xe tải"
      ],
      [
        "紧急",
        "jǐn jí",
        "adj",
        "khẩn cấp"
      ],
      [
        "确认事项",
        "quèrèn",
        "v",
        "xác nhận"
      ]
    ],
    "frames": [
      {
        "en": "我打电话是关于…",
        "vi": "Tôi gọi điện về …",
        "structure": "我打电话是关于 + 订单",
        "usage": "用于引入主题，说明打电话的原因。"
      },
      {
        "en": "我们预计…在…",
        "vi": "Chúng tôi dự kiến … vào …",
        "structure": "我们预计 + 货物 + 在 + 日期",
        "usage": "用于说明预期的交货时间。"
      },
      {
        "en": "这是紧急的，因为…",
        "vi": "Điều này rất khẩn cấp vì …",
        "structure": "这是紧急的，因为 + 原因",
        "usage": "用于强调事情的紧急性。"
      },
      {
        "en": "您能通过邮件确认事项…吗？",
        "vi": "Bạn có thể xác nhận … qua email không?",
        "structure": "您能通过邮件确认事项 + 交货时间 + 吗？",
        "usage": "用于请求确认信息。"
      }
    ],
    "dialogue": [
      "您好，德尔塔供应公司。",
      "我打电话是关于我们订单的过滤器说明…",
      "是的，有什么问题吗？",
      "我们预计过滤器说明在星期四到达…",
      "抱歉，我们的卡车出现了问题。",
      "这是紧急的，因为一下",
      "我们可以在明天下午交货。追踪号码是DS458。",
      "谢谢。您能通过邮件确认事项交货时间吗？"
    ],
    "roleplay": [
      "{a_person}的交货延迟",
      "Nêu lý do gọi, nhắc ngày hẹn giao, giải thích vì sao gấp và yêu cầu xác nhận; dùng đủ 4 mẫu câu của bài",
      "您好，德尔塔供应公司。哦，您好。这是关于您的订单吗？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "材料",
        "cái liào",
        "n",
        "vật liệu"
      ],
      [
        "存储",
        "cún chǔ",
        "n",
        "khu vực lưu trữ"
      ],
      [
        "质量",
        "zhì liàng",
        "n",
        "chất lượng"
      ],
      [
        "检查事项",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ],
      [
        "今日区域",
        "qū yù",
        "n",
        "khu vực"
      ]
    ],
    "frames": [
      {
        "en": "在我们开始之前，请佩戴…",
        "vi": "Trước khi bắt đầu, hãy đeo …",
        "structure": "在我们开始之前，请佩戴 + 名称",
        "usage": "用于提醒客人佩戴安全装备或证件。请佩戴 + 装备名称."
      },
      {
        "en": "这是…今日区域，我们…",
        "vi": "Đây là khu vực …, nơi chúng tôi …",
        "structure": "这是 + 名称 + 今日区域，我们 + 动词",
        "usage": "用于介绍特定区域及其功能。"
      },
      {
        "en": "那里可以看到…",
        "vi": "Ở đó bạn có thể thấy …",
        "structure": "那里可以看到 + 名称",
        "usage": "用于指示特定位置或设施。"
      },
      {
        "en": "如果您有任何问题，请随时问…",
        "vi": "Nếu bạn có bất kỳ câu hỏi nào, hãy thoải mái hỏi …",
        "structure": "如果您有任何问题，请随时问 + 人名",
        "usage": "用于鼓励提问和互动。"
      }
    ],
    "dialogue": [
      "谢谢你今天带我参观。",
      "材料。在我们开始之前，请佩戴具体情况",
      "好的。我们首先去哪里？",
      "存储。这是今天今日区域，我们今天",
      "这里很干净。那是什么？",
      "那里可以看到我们的质量检查事项室。",
      "这里有多少人工作？",
      "如果您有任何问题，请随时问很快"
    ],
    "roleplay": [
      "带着{person}参观{site}",
      "Dẫn khách tham quan, nhắc đeo thẻ, giới thiệu 2–3 khu vực và mời đặt câu hỏi; dùng đủ 4 mẫu câu của bài",
      "你好！这是我第一次来。你能带我参观吗？"
    ]
  },
  {
    "title": "抱歉，{person}在{place}的{project}进度延迟",
    "words": [
      [
        "延迟说明",
        "yán chí",
        "v",
        "trì hoãn"
      ],
      [
        "材料说明",
        "cái liào",
        "n",
        "vật liệu"
      ],
      [
        "额外",
        "é wài",
        "adj",
        "thêm"
      ],
      [
        "班次",
        "bān cì",
        "n",
        "ca làm"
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
        "en": "对不起，…因为材料说明延迟说明。",
        "vi": "Xin lỗi, … vì vật liệu bị trì hoãn.",
        "structure": "对不起，+ 解释原因",
        "usage": "用来表达歉意并说明延迟的原因。"
      },
      {
        "en": "我们需要大约…天来完成。",
        "vi": "Chúng tôi cần khoảng … ngày để hoàn thành.",
        "structure": "我们需要大约 + 具体天数 + 来 + 动词",
        "usage": "用来说明完成任务所需的时间。"
      },
      {
        "en": "我理解。我为…感到抱歉。",
        "vi": "Tôi hiểu. Tôi xin lỗi về …",
        "structure": "我理解。我为 + 事情 + 感到抱歉",
        "usage": "用来表示理解并再次道歉。"
      },
      {
        "en": "为了赶上进度，我们将…",
        "vi": "Để bắt kịp tiến độ, chúng tôi sẽ …",
        "structure": "为了赶上进度，我们将 + 采取措施",
        "usage": "用来说明补救措施。"
      }
    ],
    "dialogue": [
      "您觉得一切都按时吗？",
      "计划。对不起，{person}在{place}的{project}进度延迟说明，因为材料说明延迟说明。",
      "延迟说明多久？",
      "我们需要大约三天来完成。",
      "这对我们来说是个问题。",
      "额外。我理解。我为一下感到抱歉。",
      "那么你们打算怎么做？",
      "班次。为了赶上进度，我们将很快"
    ],
    "roleplay": [
      "{a_person}对延迟感到不满",
      "Xin lỗi, nêu lý do, số ngày cần thêm và kế hoạch bù tiến độ; dùng đủ 4 mẫu câu của bài",
      "我听说有延迟。发生了什么事？"
    ]
  },
  {
    "title": "交接班给{person}在{place}",
    "words": [
      [
        "完成",
        "wán chéng",
        "v",
        "hoàn thành"
      ],
      [
        "修理",
        "xiū lǐ",
        "n",
        "sửa chữa"
      ],
      [
        "注意说明",
        "zhù yì",
        "v",
        "chú ý"
      ],
      [
        "记录",
        "jì lù",
        "n",
        "biên bản"
      ],
      [
        "钥匙",
        "yào shi",
        "n",
        "chìa khóa"
      ]
    ],
    "frames": [
      {
        "en": "你好。我在这个班次中完成了…",
        "vi": "Chào bạn. Trong ca này, tôi đã hoàn thành …",
        "structure": "你好。我在这个班次中完成了 + 工作内容",
        "usage": "用于交接班时，说明已完成的工作。"
      },
      {
        "en": "还有一个工作：…",
        "vi": "Còn một công việc: …",
        "structure": "还有一个工作： + 工作内容",
        "usage": "用于说明未完成的工作。"
      },
      {
        "en": "请注意说明…",
        "vi": "Xin chú ý …",
        "structure": "请注意说明 + 事项",
        "usage": "用于提醒注意事项。"
      },
      {
        "en": "所有细节都在…",
        "vi": "Tất cả chi tiết đều ở …",
        "structure": "所有细节都在 + 文档",
        "usage": "用于指向记录细节的地方。"
      }
    ],
    "dialogue": [
      "您好。我在这个班次中完成了大部分工作。",
      "你好。我在这个班次中完成了具体情况",
      "是的，还有一个工作：修理在C区。",
      "还有一个工作：今天",
      "请注意说明温度。每两小时检查一次。",
      "请注意说明一下",
      "是的。让我把钥匙也交给你。",
      "记录。所有细节都在很快"
    ],
    "roleplay": [
      "{a_person}开始下一个班次",
      "Bàn giao việc đã xong, việc còn dang dở, điều cần chú ý và nơi ghi chép; dùng đủ 4 mẫu câu của bài",
      "你好，我接手了。有什么我需要知道的吗？"
    ]
  },
  {
    "title": "事故报告给{person}在{place}",
    "words": [
      [
        "受伤",
        "shòu shāng",
        "v",
        "bị thương"
      ],
      [
        "箱子说明",
        "xiāng zi",
        "n",
        "hộp"
      ],
      [
        "急救",
        "jí jiù",
        "n",
        "sơ cứu"
      ],
      [
        "医生",
        "yī shēng",
        "n",
        "bác sĩ"
      ],
      [
        "严重",
        "yán zhòng",
        "adj",
        "nghiêm trọng"
      ]
    ],
    "frames": [
      {
        "en": "发生事故在…",
        "vi": "Có một tai nạn xảy ra ở …",
        "structure": "发生事故在 + 地点",
        "usage": "用来报告事故发生的地点。"
      },
      {
        "en": "{person}受伤了，他在…的时候受伤。",
        "vi": "{person} bị thương, khi nào và làm gì.",
        "structure": "{person}受伤了，他在 + 事件 + 的时候受伤。",
        "usage": "描述受伤的人员和受伤的情况。"
      },
      {
        "en": "我们已经给他…",
        "vi": "Chúng tôi đã sơ cứu cho anh ấy …",
        "structure": "我们已经给他 + 处理",
        "usage": "说明已经采取的措施。"
      },
      {
        "en": "我认为我们不需要…，但是…",
        "vi": "Tôi không nghĩ chúng ta cần …, nhưng …",
        "structure": "我认为我们不需要 + 处理 + ，但是 + 建议",
        "usage": "表达对后续处理的看法。"
      }
    ],
    "dialogue": [
      "您好？发生了什么事？",
      "发生事故在{place}。",
      "哦，不。有人受伤了吗？",
      "箱子说明。{person}受伤了，他在今天的时候受伤。",
      "他流血了吗？你们做了什么？",
      "我们已经给他急救。",
      "这很严重吗？我需要叫医生吗？",
      "我认为我们不需要医生，但是他应该今天去看医生。"
    ],
    "roleplay": [
      "你的{person}在电话中",
      "Báo tai nạn: ở đâu, ai bị thương, thế nào, đã sơ cứu và đề xuất bước tiếp theo; dùng đủ 4 mẫu câu của bài",
      "您好，这里是办公室。发生了什么事？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "过滤器事项",
        "guò lǜ qì",
        "n",
        "bộ lọc"
      ],
      [
        "延迟事项",
        "yán chí",
        "n",
        "trễ"
      ],
      [
        "加班",
        "jiā bān",
        "v",
        "làm thêm giờ"
      ],
      [
        "计划说明",
        "jì huà",
        "n",
        "kế hoạch"
      ],
      [
        "麻烦",
        "má fan",
        "n",
        "phiền phức"
      ]
    ],
    "frames": [
      {
        "en": "我们昨天期待着…",
        "vi": "Chúng tôi đã mong đợi … hôm qua.",
        "structure": "我们昨天期待着 + hàng hóa",
        "usage": "Câu này dùng để thông báo về việc hàng hóa chưa đến."
      },
      {
        "en": "在我和你说话的时候，我可以再订购…吗？",
        "vi": "Trong khi tôi nói với bạn, tôi có thể đặt thêm … không?",
        "structure": "在我和你说话的时候，我可以再订购 + hàng hóa + 吗？",
        "usage": "Dùng để hỏi về việc đặt hàng thêm."
      },
      {
        "en": "我们有点落后，所以我们会…",
        "vi": "Chúng tôi hơi bị chậm tiến độ, vì vậy chúng tôi sẽ …",
        "structure": "我们有点落后，所以我们会 + hành động",
        "usage": "Dùng để thông báo về kế hoạch bù tiến độ."
      },
      {
        "en": "下次，你能提前告诉我们…吗？",
        "vi": "Lần sau, bạn có thể cho chúng tôi biết về … trước không?",
        "structure": "下次，你能提前告诉我们 + 事情 + 吗？",
        "usage": "Dùng để yêu cầu thông báo trước về các vấn đề."
      }
    ],
    "dialogue": [
      "您好，我能帮您什么吗？",
      "嗨，我是{person}。我们昨天期待着过滤器事项。",
      "抱歉，它们今天下午会到。",
      "在我和你说话的时候，我可以再订购今天吗？",
      "没问题。延迟事项给您带来了麻烦吗？",
      "加班。我们有点落后，所以我们会一下",
      "对此我非常抱歉。",
      "计划说明。下次，你能提前告诉我们很快吗？"
    ],
    "roleplay": [
      "{a_person}，你经常合作的同事",
      "Nhắc hàng trễ, đặt thêm hàng, nói kế hoạch bù tiến độ và góp ý cho lần sau; dùng đủ 4 mẫu câu của bài",
      "您好！很高兴听到您的消息。我今天能帮您什么？"
    ]
  },
  {
    "title": "安全使用{equipment}的步骤",
    "words": [
      [
        "标签",
        "biāo qiān",
        "n",
        "nhãn"
      ],
      [
        "指示",
        "zhǐ shì",
        "n",
        "hướng dẫn"
      ],
      [
        "按钮",
        "àn niǔ",
        "n",
        "nút bấm"
      ],
      [
        "警告灯",
        "jǐng gào dēng",
        "n",
        "đèn cảnh báo"
      ],
      [
        "眼镜",
        "yǎn jìng",
        "n",
        "kính"
      ]
    ],
    "frames": [
      {
        "en": "在开始之前，请阅读…",
        "vi": "Trước khi bắt đầu, hãy đọc …",
        "structure": "在开始之前，请阅读 + 标签和指示",
        "usage": "使用设备前的准备步骤。请阅读 + nhãn + 和 + hướng dẫn."
      },
      {
        "en": "接下来，按下…",
        "vi": "Tiếp theo, nhấn …",
        "structure": "接下来，按下 + 按钮并等待直到绿灯亮起",
        "usage": "操作设备的下一步。按下 + nút + 并等待 + cho đến khi + đèn sáng."
      },
      {
        "en": "如果…亮起，…",
        "vi": "Nếu … sáng, …",
        "structure": "如果 + 警告灯亮起，停止并立即打电话给我",
        "usage": "处理警告的步骤。若 + đèn cảnh báo + sáng, + dừng lại."
      },
      {
        "en": "最后，关闭电源。永远不要…",
        "vi": "Cuối cùng, tắt nguồn. Không bao giờ …",
        "structure": "最后，关闭电源。永远不要在没有 + 眼镜的情况下开始",
        "usage": "结束操作的步骤。永远不要在没有 + kính + 的情况下."
      }
    ],
    "dialogue": [
      "您好。您能告诉我如何使用{equipment}吗？",
      "眼镜。标签。在开始之前，请阅读具体情况",
      "好的，完成了。接下来呢？",
      "指示。接下来，按下今天",
      "如果有什么问题怎么办？",
      "按钮。如果警告灯亮起，停止并立即打电话给我。",
      "那我怎么结束呢？",
      "最后，关闭电源。永远不要很快"
    ],
    "roleplay": [
      "{a_person}第一次使用{equipment}",
      "Hướng dẫn các bước, cách xử lý khi có đèn cảnh báo và một quy tắc an toàn; dùng đủ 4 mẫu câu của bài",
      "您好，我从未使用过这个。您能帮我吗？"
    ]
  },
  {
    "title": "报告{person}关于{project}的故障",
    "words": [
      [
        "部件",
        "bù jiàn",
        "n",
        "phần"
      ],
      [
        "磨损",
        "mó sǔn",
        "v",
        "mòn"
      ],
      [
        "更换",
        "gēng huàn",
        "v",
        "thay thế"
      ],
      [
        "存储室",
        "cún chǔ shì",
        "n",
        "phòng lưu trữ"
      ],
      [
        "正常",
        "zhèng cháng",
        "adj",
        "bình thường"
      ]
    ],
    "frames": [
      {
        "en": "这个部件坏了，可能是因为…",
        "vi": "Phần này hỏng, có thể vì …",
        "structure": "这个部件坏了，可能是因为 + 原因",
        "usage": "用于报告故障的句型。坏了 + 部件 + 原因。"
      },
      {
        "en": "我们需要更换…，大约需要…",
        "vi": "Chúng ta cần thay thế …, và sẽ mất khoảng …",
        "structure": "我们需要更换 + 部件 + 时间",
        "usage": "用于说明修理时间的句型。需要 + 更换 + 部件 + 时间。"
      },
      {
        "en": "幸运的是，我们在…有…",
        "vi": "May mắn là, chúng ta có … ở …",
        "structure": "幸运的是，我们在 + 地点 + 有 + 部件",
        "usage": "用于确认备件是否可用的句型。幸运的是 + 地点 + 部件。"
      },
      {
        "en": "我们应该在…恢复正常。",
        "vi": "Chúng ta nên trở lại bình thường vào …",
        "structure": "我们应该在 + 时间 + 恢复正常",
        "usage": "用于说明恢复时间的句型。应该在 + 时间 + 恢复正常。"
      }
    ],
    "dialogue": [
      "为什么工作停止了？",
      "这个部件坏了，可能是因为具体情况",
      "你能修好吗？",
      "磨损。我们需要更换部件，大约需要三个小时。",
      "我们有备件吗？",
      "幸运的是，我们在一下有一下",
      "好的，我们什么时候可以重新开始？",
      "存储室。我们应该在下午两点恢复正常。"
    ],
    "roleplay": [
      "{a_person}询问工作为何停止",
      "Báo hỏng hóc, nguyên nhân có thể, cách sửa, phụ tùng có sẵn và giờ hoạt động lại; dùng đủ 4 mẫu câu của bài",
      "一切都停止了。发生了什么？"
    ]
  },
  {
    "title": "建议{person}在{place}的改进",
    "words": [
      [
        "布局",
        "bù jú",
        "n",
        "bố trí"
      ],
      [
        "工具",
        "gōng jù",
        "n",
        "công cụ"
      ],
      [
        "区域流程",
        "qū yù",
        "n",
        "khu vực"
      ],
      [
        "节省",
        "jié shěng",
        "v",
        "tiết kiệm"
      ],
      [
        "试用",
        "shì yòng",
        "v",
        "thử nghiệm"
      ]
    ],
    "frames": [
      {
        "en": "我建议我们改变布局，把工具放得更近一些，这样可以…",
        "vi": "Tôi đề xuất chúng ta thay đổi bố trí, đặt công cụ gần hơn một chút, như vậy có thể …",
        "structure": "我建议我们改变布局，把工具放得更近一些，这样可以 + lợi ích",
        "usage": "用来提出建议，说明改进的好处。"
      },
      {
        "en": "这样可以帮助我们节省时间，减少走动。…",
        "vi": "Điều này sẽ giúp chúng ta tiết kiệm thời gian, giảm bớt đi lại.",
        "structure": "这样可以帮助我们 + lợi ích",
        "usage": "用来说明改进的好处。"
      },
      {
        "en": "我们为什么不试用一周呢？…",
        "vi": "Tại sao chúng ta không thử nghiệm trong một tuần?",
        "structure": "我们为什么不 + đề xuất thử nghiệm",
        "usage": "用来建议进行试验。"
      },
      {
        "en": "如果有效，我们可以在其他区域流程也这样做。…",
        "vi": "Nếu nó hiệu quả, chúng ta có thể làm như vậy ở các khu vực khác.",
        "structure": "如果有效，我们可以 + bước tiếp theo",
        "usage": "用来说明下一步的计划。"
      }
    ],
    "dialogue": [
      "你有没有什么想法来改善我们的工作？",
      "我建议我们改变布局，把工具放得更近一些，这样可以具体情况",
      "为什么？有什么好处？",
      "这样可以帮助我们节省时间，减少走动。",
      "听起来不错。但这难吗？",
      "我们为什么不试用一周呢？",
      "好的。那之后呢？",
      "如果有效，我们可以在其他区域流程也这样做。"
    ],
    "roleplay": [
      "你的{person}在团队会议上",
      "Đề xuất một cải tiến, nêu lợi ích, đề nghị thử và nói bước tiếp theo; dùng đủ 4 mẫu câu của bài",
      "我们想更好地工作。你有什么想法吗？"
    ]
  },
  {
    "title": "欢迎{person}来到{place}",
    "words": [
      [
        "设备说明",
        "shè bèi",
        "n",
        "thiết bị"
      ],
      [
        "记录说明",
        "jì lù",
        "n",
        "hồ sơ"
      ],
      [
        "校准",
        "jiào zhǔn",
        "v",
        "hiệu chuẩn"
      ],
      [
        "安全标准",
        "ān quán biāo zhǔn",
        "n",
        "tiêu chuẩn an toàn"
      ],
      [
        "证书",
        "zhèng shū",
        "n",
        "giấy chứng nhận"
      ]
    ],
    "frames": [
      {
        "en": "早上好。我在这里检查…",
        "vi": "Chào buổi sáng. Tôi ở đây để kiểm tra …",
        "structure": "早上好。我在这里检查 + 设备说明",
        "usage": "Câu chào đầu khi bắt đầu kiểm tra. 在这里检查 + thiết bị."
      },
      {
        "en": "这是…的记录说明。",
        "vi": "Đây là hồ sơ cho …",
        "structure": "这是 + 记录说明 + 的 + 设备说明",
        "usage": "Câu dùng để giới thiệu hồ sơ. 记录 + 的 + thiết bị."
      },
      {
        "en": "我们上次…是在…",
        "vi": "Chúng tôi lần cuối … vào …",
        "structure": "我们上次 + 校准 + 是在 + 时间",
        "usage": "Câu dùng để nói về thời gian hiệu chuẩn. 上次 + 校准 + 是在 + thời gian."
      },
      {
        "en": "您可以在…上看到…",
        "vi": "Bạn có thể thấy … trên …",
        "structure": "您可以在 + 证书 + 上看到 + 安全标准",
        "usage": "Câu dùng để chỉ ra thông tin trên giấy chứng nhận. 在 + 证书 + 上看到 + thông tin."
      }
    ],
    "dialogue": [
      "您好。我在这里检查{equipment}。请问您多久检查一次？",
      "设备说明。早上好。我在这里检查具体情况",
      "您有记录说明吗？",
      "是的。这是{equipment}的记录说明。",
      "谢谢。您上次什么时候校准{equipment}？",
      "我们上次校准{equipment}是在三月。",
      "很好。您的工作符合安全标准吗？",
      "是的。您可以在这张证书上看到测试结果。"
    ],
    "roleplay": [
      "{a_person}进行检查",
      "Nghe câu hỏi kiểm tra, trả lời về tần suất, hồ sơ, lần hiệu chuẩn gần nhất và giấy chứng nhận; dùng đủ 4 mẫu câu của bài",
      "您好，早上好。我在这里检查。让我们开始。"
    ]
  },
  {
    "title": "明天{person}的工作计划",
    "words": [
      [
        "开始",
        "kāi shǐ",
        "v",
        "bắt đầu"
      ],
      [
        "相关区域",
        "qū yù",
        "n",
        "khu vực"
      ],
      [
        "人手",
        "rén shǒu",
        "n",
        "nhân lực"
      ],
      [
        "负责",
        "fù zé",
        "v",
        "chịu trách nhiệm"
      ],
      [
        "今日检查",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ]
    ],
    "frames": [
      {
        "en": "明天，我的团队将会…",
        "vi": "Ngày mai, đội của tôi sẽ …",
        "structure": "明天，我的团队将会 + động từ",
        "usage": "Dùng để nói về kế hoạch trong tương lai. 将会 + động từ."
      },
      {
        "en": "早上我们会…",
        "vi": "Sáng mai, chúng tôi sẽ …",
        "structure": "早上我们会 + động từ",
        "usage": "Dùng để chỉ hoạt động đầu tiên trong ngày. 我们会 + động từ."
      },
      {
        "en": "我们需要…更多人来…",
        "vi": "Chúng tôi cần… thêm người cho…",
        "structure": "我们需要 + số lượng + 更多人来 + khu vực",
        "usage": "Dùng để yêu cầu thêm nhân lực. 需要 + số lượng + 更多人来 + khu vực."
      },
      {
        "en": "谁负责…?",
        "vi": "Ai chịu trách nhiệm…?",
        "structure": "谁负责 + công việc?",
        "usage": "Dùng để hỏi về người phụ trách công việc. 谁负责 + công việc?"
      }
    ],
    "dialogue": [
      "在我们回家之前，让我们计划明天的工作。",
      "开始。明天，我的团队将会具体情况",
      "很好。你们第一件事会做什么？",
      "早上我们会今日检查{equipment}。然后我们会继续在相关区域C。",
      "你们有足够的人手吗？",
      "不太够。我们需要两个更多人来相关区域D。额外的人手会有帮助。",
      "我可以派Minh和Lan。",
      "谢谢。那谁负责明天的安全今日检查？"
    ],
    "roleplay": [
      "你的{person}在一天结束时",
      "Lên kế hoạch ngày mai: giờ bắt đầu, việc làm đầu tiên, nhân lực cần thêm và người phụ trách; dùng đủ 4 mẫu câu của bài",
      "在我们回家之前，让我们计划明天的工作。"
    ]
  },
  {
    "title": "今天的天气真热，{person}，在{place}工作要小心。",
    "words": [
      [
        "雷暴",
        "léi bào",
        "n",
        "bão sấm sét"
      ],
      [
        "阴影",
        "yīn yǐng",
        "n",
        "bóng râm"
      ],
      [
        "材料事项",
        "cái liào",
        "n",
        "vật liệu"
      ],
      [
        "推迟",
        "tuī chí",
        "v",
        "hoãn lại"
      ],
      [
        "热",
        "rè",
        "adj",
        "nóng"
      ]
    ],
    "frames": [
      {
        "en": "天气预报说…",
        "vi": "Dự báo thời tiết nói rằng …",
        "structure": "天气预报说 + 温度",
        "usage": "用来描述天气预报的信息。天气预报 + 说 + 内容。"
      },
      {
        "en": "我们应该…因为…",
        "vi": "Chúng ta nên … vì …",
        "structure": "我们应该 + 动作 + 因为 + 原因",
        "usage": "用来建议行动的句子。我们应该 + 动作 + 因为 + 原因。"
      },
      {
        "en": "我们应该…以防…",
        "vi": "Chúng ta nên … để phòng ngừa …",
        "structure": "我们应该 + 动作 + 以防 + 可能性",
        "usage": "用来建议预防措施的句子。我们应该 + 动作 + 以防 + 可能性。"
      },
      {
        "en": "如果天气变得更糟，我们可能需要…",
        "vi": "Nếu thời tiết xấu hơn, chúng ta có thể cần …",
        "structure": "如果 + 情况 + 我们可能需要 + 动作",
        "usage": "用来讨论可能的变化和应对措施。"
      }
    ],
    "dialogue": [
      "今天真热！",
      "是的。天气预报说下午三十八度。",
      "在外面工作很危险。",
      "我们应该在阴影下休息一下，因为热。",
      "好主意。明天怎么样？",
      "可能会有雷暴。我们应该把材料事项覆盖起来，以防下雨。",
      "如果天气变得更糟，我们可能需要推迟外面的工作。",
      "如果天气变得更糟，我们可能需要很快"
    ],
    "roleplay": [
      "{a_person}在休息时间",
      "Nói về dự báo thời tiết, đề xuất cách làm an toàn, cách phòng ngừa và phương án dự phòng; dùng đủ 4 mẫu câu của bài",
      "哎呀，这天气真疯狂。你怎么样？"
    ]
  },
  {
    "title": "设备故障报告与改进建议",
    "words": [
      [
        "过热",
        "guò rè",
        "adj",
        "quá nhiệt"
      ],
      [
        "修复",
        "xiū fù",
        "v",
        "sửa chữa"
      ],
      [
        "建议",
        "jiàn yì",
        "v",
        "đề xuất"
      ],
      [
        "维护",
        "wéi hù",
        "n",
        "bảo trì"
      ],
      [
        "计划事项",
        "jì huà",
        "n",
        "kế hoạch"
      ]
    ],
    "frames": [
      {
        "en": "根本原因似乎是…",
        "vi": "Nguyên nhân gốc dường như là …",
        "structure": "根本原因似乎是 + 原因",
        "usage": "用于说明故障的根本原因。"
      },
      {
        "en": "我们需要大约…来修复。",
        "vi": "Chúng ta cần khoảng … để sửa chữa.",
        "structure": "我们需要大约 + 时间 + 来修复",
        "usage": "用于估计修复所需的时间。"
      },
      {
        "en": "为了防止这种情况，我建议我们…",
        "vi": "Để ngăn chặn tình huống này, tôi đề xuất chúng ta …",
        "structure": "为了防止这种情况，我建议我们 + 建议",
        "usage": "用于提出预防措施。"
      },
      {
        "en": "我会写…并在…之前发送给你。",
        "vi": "Tôi sẽ viết … và gửi cho bạn trước …",
        "structure": "我会写 + 文档 + 并在 + 时间 + 之前发送给你",
        "usage": "用于承诺发送某个文件。"
      }
    ],
    "dialogue": [
      "工作又停了。这次出什么问题了？",
      "对不起。根本原因似乎是过热在一个旧部件。",
      "修复需要多长时间？",
      "我们需要大约两个小时来修复。",
      "这种情况发生得太频繁了。我们该怎么办？",
      "为了防止这种情况，我建议我们一下",
      "很好。你能把这个写下来吗？",
      "当然。我会写一个维护计划事项并在星期五之前发送给你。"
    ],
    "roleplay": [
      "{a_person}在第二次故障后",
      "Nêu nguyên nhân gốc, thời gian sửa, đề xuất cách phòng tránh và hẹn gửi kế hoạch bảo trì; dùng đủ 4 mẫu câu của bài",
      "这是本周第二次。请解释一下。"
    ]
  },
  {
    "title": "处理{project}的重大故障",
    "words": [
      [
        "设备事项",
        "shè bèi",
        "n",
        "thiết bị"
      ],
      [
        "影响",
        "yǐng xiǎng",
        "v",
        "ảnh hưởng"
      ],
      [
        "今日计划",
        "jì huà",
        "n",
        "kế hoạch"
      ],
      [
        "完成说明",
        "wán chéng",
        "v",
        "hoàn thành"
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
        "en": "我们遇到了一个严重的问题，关于…",
        "vi": "Chúng tôi gặp một vấn đề nghiêm trọng, về …",
        "structure": "我们遇到了一个严重的问题，关于 + 设备事项",
        "usage": "用来报告问题，后面可以接具体内容。"
      },
      {
        "en": "这将影响…大约…",
        "vi": "Điều này sẽ ảnh hưởng đến … khoảng …",
        "structure": "这将影响 + 工作 + 大约 + 时间",
        "usage": "用来描述影响的时间长度。"
      },
      {
        "en": "我们的今日计划是…",
        "vi": "Kế hoạch của chúng tôi là …",
        "structure": "我们的今日计划是 + 方案",
        "usage": "用来介绍解决方案。"
      },
      {
        "en": "我们会在…之前完成说明，并且我会每天…",
        "vi": "Chúng tôi sẽ hoàn thành trước … và tôi sẽ … mỗi ngày",
        "structure": "我们会在 + 时间 + 之前完成说明，并且我会 + 更新",
        "usage": "用来说明完成时间和更新频率。"
      }
    ],
    "dialogue": [
      "我听说发生了什么事。情况严重吗？",
      "更新。设备事项。我们遇到了一个严重的问题，关于具体情况",
      "这会影响截止日期吗？",
      "是的。这将影响我们的工作大约两天。",
      "两天？那很多。你们能做些什么？",
      "我们的今日计划是增加一个夜班，并且请来一个技术员。",
      "什么时候能完成说明所有工作？",
      "我们会在很快之前完成说明，并且我会每天很快"
    ],
    "roleplay": [
      "一个担心的{person}需要一个计划",
      "Báo sự cố, mức ảnh hưởng, kế hoạch xử lý và thời hạn cuối cùng; dùng đủ 4 mẫu câu của bài",
      "我刚听说了这个问题。情况有多糟？"
    ]
  },
  {
    "title": "总结与{person}的工作进展",
    "words": [
      [
        "今日设备",
        "shè bèi",
        "n",
        "thiết bị"
      ],
      [
        "停止",
        "tíng zhǐ",
        "v",
        "dừng lại"
      ],
      [
        "进度事项",
        "jìn dù",
        "n",
        "tiến độ"
      ],
      [
        "解决方案",
        "jiě jué fāng àn",
        "n",
        "giải pháp"
      ],
      [
        "检查流程",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ]
    ],
    "frames": [
      {
        "en": "早上好。让我给你一个关于…的快速概述。",
        "vi": "Chào buổi sáng. Để tôi tóm tắt nhanh về …",
        "structure": "早上好。让我给你一个关于 + 主题 + 的快速概述。",
        "usage": "用于开始汇报，提供主题概述。"
      },
      {
        "en": "为了安全，我们暂时…",
        "vi": "Vì lý do an toàn, chúng tôi đã tạm thời …",
        "structure": "为了安全，我们暂时 + 采取的措施。",
        "usage": "用于描述安全措施。"
      },
      {
        "en": "除此之外，我们的进度事项是…",
        "vi": "Ngoài ra, tiến độ của chúng ta là …",
        "structure": "除此之外，我们的进度事项是 + 时间。",
        "usage": "用于汇报进度情况。"
      },
      {
        "en": "总而言之，我建议我们…",
        "vi": "Tóm lại, tôi đề xuất chúng ta …",
        "structure": "总而言之，我建议我们 + 解决方案。",
        "usage": "用于总结建议。"
      }
    ],
    "dialogue": [
      "早上好。我们这一周的情况怎么样？",
      "检查流程。今日设备。早上好。让我给你一个关于具体情况的快速概述。",
      "当然。有任何问题吗？",
      "停止。为了安全，我们暂时今天",
      "我明白了。我们还会按时完成吗？",
      "除此之外，我们的进度事项是一下",
      "很好。你对这个问题有什么解决方案？",
      "总而言之，我建议我们很快"
    ],
    "roleplay": [
      "你的{person}在忙碌的一周结束时",
      "Hướng dẫn báo cáo tổng quan: vấn đề và biện pháp an toàn, tiến độ và đề xuất; sử dụng đủ 4 mẫu câu của bài",
      "你好。这是一 tuần忙碌。告诉我一切。"
    ]
  }
]
;

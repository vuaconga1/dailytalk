import type { Cluster } from "@/domain/curriculum/types";

export const researchZh: Cluster = {
  id: "research",
  label: "Nghiên cứu – khoa học",
  summary: "trình bày kết quả, thảo luận phương pháp, tham gia hội thảo và hợp tác nghiên cứu",
  people: {
    customers: [
      "客户",
      "khách hàng"
    ],
    partners: [
      "研究伙伴",
      "đối tác nghiên cứu"
    ],
    managers: [
      "课题组长",
      "trưởng nhóm nghiên cứu"
    ],
    colleagues: [
      "同事",
      "đồng nghiệp"
    ]
  },
  vars: {
    project: "研究"
  },
  days: [
    {
      title: "介绍自己和你的工作",
      situation: "Lần đầu gặp {person_vi}, bạn giới thiệu bản thân và lĩnh vực mình làm",
      skill: "reflex",
      focus: "Giới thiệu bản thân và công việc ngắn gọn",
      goal: "Giới thiệu tên, nơi làm việc và việc bạn đang làm trong 3 câu",
      with: [
        "partners",
        "customers",
        "colleagues"
      ],
      words: [
        [
          "化学",
          "huà xué",
          "n",
          "hóa học"
        ],
        [
          "食品安全",
          "shí pǐn ān quán",
          "n",
          "an toàn thực phẩm"
        ],
        [
          "实验室",
          "shí yàn shì",
          "n",
          "phòng thí nghiệm"
        ],
        [
          "项目",
          "xiàng mù",
          "n",
          "dự án"
        ],
        [
          "质量",
          "zhì liàng",
          "n",
          "chất lượng"
        ]
      ],
      frames: [
        {
          en: "你好，我在…工作。",
          vi: "Xin chào, tôi làm việc tại…",
          structure: "你好，我在 + nơi làm việc + 工作。",
          usage: "Câu giới thiệu về công việc hiện tại."
        },
        {
          en: "我目前正在做…",
          vi: "Hiện tại tôi đang làm…",
          structure: "我目前正在做 + dự án + 。",
          usage: "Câu giới thiệu về dự án hiện tại."
        },
        {
          en: "我的背景是…",
          vi: "Nền tảng của tôi là…",
          structure: "我的背景是 + chuyên môn + ，",
          usage: "Câu giới thiệu về nền tảng học vấn."
        },
        {
          en: "我想听更多关于…",
          vi: "Tôi muốn nghe thêm về…",
          structure: "我想听更多关于 + công việc + 的信息。",
          usage: "Câu hỏi để tìm hiểu thêm về công việc của người khác."
        }
      ],
      dialogue: [
        "你好，我是萨拉·威尔逊。我们第一次见面。",
        "你好，我在{project}工作。",
        "很高兴认识你，南。你最近在做什么？",
        "项目。食品安全。化学。我目前正在做早上",
        "听起来很有用。你学的是什么？",
        "我的背景是这一点",
        "我的公司专注于水质量，所以我们经常需要实验室测试。",
        "我想听更多关于图表"
      ],
      roleplay: [
        "第一次见面的{a_person}",
        "Giới thiệu tên, nơi làm, việc đang làm, nền tảng chuyên môn rồi hỏi thêm về công việc của họ; dùng đủ 4 mẫu câu của bài",
        "你好，我是萨拉。我想知道你在这里做什么？"
      ]
    },
    {
      title: "描述你的日常任务",
      situation: "Kể cho {person_vi} nghe một ngày làm việc bình thường của bạn",
      skill: "fluency",
      focus: "Thì hiện tại đơn và trạng từ tần suất",
      goal: "Mô tả 3–4 việc bạn làm hằng ngày theo thứ tự",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "邮件",
          "yóu jiàn",
          "n",
          "email"
        ],
        [
          "样品",
          "yàng pǐn",
          "n",
          "mẫu"
        ],
        [
          "结果",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "数据",
          "shù jù",
          "n",
          "dữ liệu"
        ],
        [
          "团队",
          "tuán duì",
          "n",
          "đội"
        ]
      ],
      frames: [
        {
          en: "我通常在早上…",
          vi: "Tôi thường bắt đầu buổi sáng bằng việc …",
          structure: "我通常在早上 + 动作",
          usage: "用来描述早上的常规活动。通常 + 在 + thời gian + 动作."
        },
        {
          en: "大多数情况下，我…",
          vi: "Trong hầu hết các trường hợp, tôi …",
          structure: "大多数情况下，我 + 动作",
          usage: "用来描述日常活动。大多数情况下 + 动作."
        },
        {
          en: "午餐后，我…",
          vi: "Sau bữa trưa, tôi …",
          structure: "午餐后，我 + 动作",
          usage: "用来描述午餐后的活动。午餐后 + 动作."
        },
        {
          en: "在我回家之前，我…",
          vi: "Trước khi về nhà, tôi …",
          structure: "在我回家之前，我 + 动作",
          usage: "用来描述回家前的活动。在我回家之前 + 动作."
        }
      ],
      dialogue: [
        "你好，{person}。你的一天通常是怎样的？",
        "我通常在早上{project}",
        "那你早上做些什么呢？",
        "团队。数据。结果。样品。邮件。大多数情况下，我早上",
        "这是一个忙碌的日程。你有午餐休息吗？",
        "午餐后，我这一点",
        "你在一天中会写下什么吗？",
        "在我回家之前，我图表"
      ],
      roleplay: [
        "{a_person}询问你的日常工作",
        "Kể một ngày làm việc theo thứ tự từ sáng đến lúc về; dùng đủ 4 mẫu câu của bài",
        "你好！我想了解一下你的工作。你的一天通常是怎么开始的？"
      ]
    },
    {
      title: "命名设备和材料",
      situation: "Chỉ cho {person_vi} vị trí các dụng cụ, vật liệu thường dùng trong phòng thí nghiệm",
      skill: "vocabulary",
      focus: "Từ vựng dụng cụ và vị trí",
      goal: "Gọi tên 5 dụng cụ và nói chúng ở đâu",
      with: [
        "colleagues"
      ],
      words: [
        [
          "手套",
          "shǒu tào",
          "n",
          "găng tay"
        ],
        [
          "试管",
          "shì guǎn",
          "n",
          "ống nghiệm"
        ],
        [
          "移液管",
          "yí yè guǎn",
          "n",
          "pipette"
        ],
        [
          "秤",
          "chèng",
          "n",
          "cân"
        ],
        [
          "冰箱",
          "bīng xiāng",
          "n",
          "tủ lạnh"
        ]
      ],
      frames: [
        {
          en: "手套在…",
          vi: "Găng tay ở …",
          structure: "手套在 + vị trí",
          usage: "Câu chỉ vị trí cho dụng cụ. Vị trí có thể là một danh từ chỉ nơi chốn."
        },
        {
          en: "你可以在…找到试管。",
          vi: "Bạn có thể tìm thấy ống nghiệm ở …",
          structure: "你可以在 + vị trí + 找到 + dụng cụ",
          usage: "Câu chỉ vị trí cho dụng cụ, dùng để hướng dẫn."
        },
        {
          en: "它们在…旁边。",
          vi: "Chúng ở bên cạnh …",
          structure: "它们在 + vị trí + 旁边",
          usage: "Câu chỉ vị trí cho dụng cụ, dùng để mô tả vị trí tương đối."
        },
        {
          en: "请把样品放回…。",
          vi: "Xin hãy để mẫu trở lại …",
          structure: "请把样品放回 + vị trí",
          usage: "Câu yêu cầu đặt lại dụng cụ về vị trí ban đầu."
        }
      ],
      dialogue: [
        "您好，您在找什么？",
        "手套在{project}",
        "谢谢。试管在哪里？",
        "冰箱。秤。你可以在早上找到试管。",
        "我看到了。移液管呢？",
        "它们在这一点旁边。",
        "很好。使用后样品应该放在哪里？",
        "请把样品放回图表。"
      ],
      roleplay: [
        "一个新的{person}在实验室寻找东西",
        "Chỉ vị trí ít nhất 4 dụng cụ, vật liệu và nhắc cất mẫu đúng chỗ; dùng đủ 4 mẫu câu của bài",
        "您好，我是新来的。请问手套在哪里？"
      ]
    },
    {
      title: "逐步解释一个程序",
      situation: "Hướng dẫn {person_vi} các bước của một quy trình thí nghiệm đơn giản",
      skill: "structure",
      focus: "Câu mệnh lệnh và từ chỉ thứ tự",
      goal: "Giải thích một quy trình 4 bước rõ ràng",
      with: [
        "colleagues"
      ],
      words: [
        [
          "步骤",
          "bù zhòu",
          "n",
          "bước"
        ],
        [
          "添加",
          "tiān jiā",
          "v",
          "thêm vào"
        ],
        [
          "混合",
          "hùn hé",
          "v",
          "trộn"
        ],
        [
          "等待",
          "děng dài",
          "v",
          "chờ đợi"
        ],
        [
          "记录",
          "jì lù",
          "v",
          "ghi chép"
        ]
      ],
      frames: [
        {
          en: "首先，你需要…",
          vi: "Đầu tiên, bạn cần …",
          structure: "首先，+ 动词 + …",
          usage: "用于引入步骤或指令。"
        },
        {
          en: "下一步是…",
          vi: "Bước tiếp theo là …",
          structure: "下一步是 + 动词 + …",
          usage: "用于描述流程中的下一个步骤。"
        },
        {
          en: "在…之前，请等待…",
          vi: "Trước khi…, hãy chờ …",
          structure: "在 + 时间 + 之前，请等待 + 时间",
          usage: "用于指示等待的时间。"
        },
        {
          en: "确保你…",
          vi: "Hãy chắc chắn rằng bạn …",
          structure: "确保你 + 动词 + …",
          usage: "用于强调重要的注意事项。"
        }
      ],
      dialogue: [
        "你能告诉我这个测试的步骤吗？",
        "首先，你需要{project}",
        "好的，完成了。接下来我该做什么？",
        "记录。混合。添加。下一步是早上",
        "这样吗？我需要等多久？",
        "在这一点之前，请等待这一点",
        "有什么重要的事情需要记住吗？",
        "确保你图表"
      ],
      roleplay: [
        "{a_person}学习一个新的步骤",
        "Giải thích quy trình 4 bước theo thứ tự và một lưu ý quan trọng; dùng đủ 4 mẫu câu của bài",
        "我从来没有做过这个测试。第一步是什么？"
      ]
    },
    {
      title: "清晰地说出数字和单位",
      situation: "Đọc số liệu, đơn vị và phần trăm cho {person_vi} khi báo kết quả",
      skill: "pronunciation",
      focus: "Phát âm số thập phân, đơn vị, phần trăm",
      goal: "Đọc đúng 5 con số có đơn vị và phần trăm",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "温度",
          "wēn dù",
          "n",
          "nhiệt độ"
        ],
        [
          "点",
          "diǎn",
          "n",
          "điểm"
        ],
        [
          "百分之",
          "bǎi fēn zhī",
          "phr",
          "phần trăm"
        ],
        [
          "平均",
          "píng jūn",
          "adj",
          "trung bình"
        ],
        [
          "毫升",
          "háo shēng",
          "n",
          "mililit"
        ]
      ],
      frames: [
        {
          en: "样品的温度是…度。",
          vi: "Nhiệt độ của mẫu là … độ.",
          structure: "样品的温度是 + số + 度",
          usage: "用来报告样品的温度。"
        },
        {
          en: "pH值是…点…",
          vi: "Giá trị pH là … điểm …",
          structure: "pH值是 + số + 点 + số",
          usage: "用来报告样品的pH值。"
        },
        {
          en: "大约…百分之的样品通过了测试。",
          vi: "Khoảng … phần trăm mẫu đã vượt qua kiểm tra.",
          structure: "大约 + số + 百分之 + 的样品通过了测试",
          usage: "用来报告样品通过测试的百分比。"
        },
        {
          en: "平均每个样品有…毫升。",
          vi: "Trung bình mỗi mẫu có … mililit.",
          structure: "平均每个样品有 + số + 毫升",
          usage: "用来报告样品的平均体积。"
        }
      ],
      dialogue: [
        "您好。我需要一些数字来报告。样品的温度是多少？",
        "样品的温度是{project}度。",
        "好的。那pH值呢？",
        "pH值是早上点早上",
        "很好。有多少样品通过了测试？",
        "大约这一点百分之的样品通过了测试。",
        "那体积呢？",
        "平均每个样品有图表毫升。"
      ],
      roleplay: [
        "你的{person}在询问数字",
        "Đọc rõ nhiệt độ, số thập phân, phần trăm và giá trị trung bình; dùng đủ 4 mẫu câu của bài",
        "您好，我需要数字。样品的温度是多少？"
      ]
    },
    {
      title: "请求帮助或澄清",
      situation: "Không chắc về một bước, bạn lịch sự nhờ {person_vi} giải thích lại",
      skill: "politeness",
      focus: "Hỏi lại lịch sự, xác nhận con số",
      goal: "Hỏi lại, xác nhận thông tin và cảm ơn",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "步骤说明",
          "bù zhòu",
          "n",
          "bước"
        ],
        [
          "确认说明",
          "quèrèn",
          "v",
          "xác nhận"
        ],
        [
          "数字",
          "shù zì",
          "n",
          "số"
        ],
        [
          "慢一点",
          "màn yī diǎn",
          "adv",
          "chậm một chút"
        ],
        [
          "感谢",
          "gǎn xiè",
          "v",
          "cảm ơn"
        ]
      ],
      frames: [
        {
          en: "对不起，您能再解释一下…吗？",
          vi: "Xin lỗi, bạn có thể giải thích lại … không?",
          structure: "对不起，您能再解释一下 + 内容 + 吗？",
          usage: "用来礼貌地请求解释某事。"
        },
        {
          en: "您是说…还是…？",
          vi: "Bạn có nói … hay …?",
          structure: "您是说 + 选项1 + 还是 + 选项2 + ？",
          usage: "用来确认信息。"
        },
        {
          en: "请您说得慢一点。…",
          vi: "Xin bạn nói chậm một chút.",
          structure: "请您说得 + 形容词 + 一点。",
          usage: "用来请求对方说话慢一点。"
        },
        {
          en: "我想确认说明一下…",
          vi: "Tôi muốn xác nhận lại …",
          structure: "我想确认说明一下 + 内容。",
          usage: "用来确认信息的准确性。"
        }
      ],
      dialogue: [
        "您好，有关{project}的步骤说明，您能再解释一下吗？",
        "对不起，您能再解释一下{project}吗？",
        "当然。加热样品到六十度，等待五分钟。",
        "感谢。数字。您是说早上还是早上？",
        "六十度，六，零。然后添加两滴蓝色液体。",
        "请您说得慢一点。这一点",
        "当然。添加两滴。然后等待三分钟。",
        "我想确认说明一下图表"
      ],
      roleplay: [
        "{person}在实验室里解释步骤",
        "Nhờ giải thích lại, xác nhận con số, nhờ nói chậm và tóm tắt lại; dùng đủ 4 mẫu câu của bài",
        "您好，关于{project}的步骤，您能再解释一下吗？"
      ]
    },
    {
      title: "回顾：谈论你的工作",
      situation: "Ôn tập: giới thiệu bản thân, mô tả công việc và giải thích một quy trình với {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 1",
      goal: "Giới thiệu, kể công việc hằng ngày và giải thích một quy trình ngắn",
      with: [
        "colleagues",
        "partners"
      ],
      words: [
        [
          "设备说明",
          "shè bèi",
          "n",
          "thiết bị"
        ],
        [
          "分析说明",
          "fēn xī",
          "v",
          "phân tích"
        ],
        [
          "过程",
          "guò chéng",
          "n",
          "quy trình"
        ],
        [
          "样本说明",
          "yàng běn",
          "n",
          "mẫu thử"
        ],
        [
          "测试说明",
          "cè shì",
          "v",
          "kiểm tra"
        ]
      ],
      frames: [
        {
          en: "你好，我是…，我在…工作。",
          vi: "Xin chào, tôi là… và tôi làm việc tại…",
          structure: "你好，我是 + tên + ，我在 + nơi làm việc + 工作。",
          usage: "Câu giới thiệu bản thân và công việc."
        },
        {
          en: "在一个普通的日子里，我…",
          vi: "Vào một ngày bình thường, tôi…",
          structure: "在一个普通的日子里，我 + hành động.",
          usage: "Câu mô tả công việc hàng ngày."
        },
        {
          en: "这个…是用来…的。",
          vi: "Cái này… dùng để…",
          structure: "这个 + thiết bị + 是用来 + mục đích + 的。",
          usage: "Câu giải thích về thiết bị."
        },
        {
          en: "很简单。跟我来，我可以一步一步给你演示…",
          vi: "Rất đơn giản. Đi theo tôi, tôi có thể hướng dẫn bạn… từng bước.",
          structure: "很简单。跟我来，我可以 + hành động + …。",
          usage: "Câu mời gọi hướng dẫn quy trình."
        }
      ],
      dialogue: [
        "您好。可以告诉我您在这里做什么吗？",
        "你好，我是{project}，我在{project}工作。",
        "很高兴认识你。你在普通的一天里做什么？",
        "样本说明。过程。分析说明。设备说明。在一个普通的日子里，我早上",
        "这个大机器是什么？",
        "这个这一点是用来这一点的。",
        "有趣。这个测试说明是怎么进行的？",
        "很简单。跟我来，我可以一步一步给你演示图表"
      ],
      roleplay: [
        "{a_person}参观你的实验室",
        "Giới thiệu bản thân, kể một ngày làm việc, giới thiệu thiết bị và đề nghị hướng dẫn quy trình; dùng đủ 4 mẫu câu của bài",
        "您好！很高兴来到这里。请告诉我您在这里做什么？"
      ]
    },
    {
      title: "给出进展更新",
      situation: "Cập nhật tiến độ {project} cho {person_vi} trong buổi họp tuần",
      skill: "structure",
      focus: "So far, on schedule, next week",
      goal: "Nói việc đã làm, tiến độ hiện tại và kế hoạch tuần sau",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "进展",
          "jìn zhǎn",
          "n",
          "tiến độ"
        ],
        [
          "计划",
          "jì huà",
          "n",
          "kế hoạch"
        ],
        [
          "样本事项",
          "yàng běn",
          "n",
          "mẫu"
        ],
        [
          "测试事项",
          "cè shì",
          "v",
          "kiểm tra"
        ],
        [
          "困难",
          "kùn nán",
          "adj",
          "khó khăn"
        ]
      ],
      frames: [
        {
          en: "到目前为止，我们已经…",
          vi: "Cho đến nay, chúng tôi đã …",
          structure: "到目前为止，我们已经 + 过去的工作",
          usage: "用于报告当前进展，表达已完成的工作。"
        },
        {
          en: "我们按计划进行，但…",
          vi: "Chúng tôi đang theo kế hoạch, nhưng …",
          structure: "我们按计划进行，但 + 说明困难",
          usage: "用于讨论进度中的问题或挑战。"
        },
        {
          en: "剩下的样本事项测试事项将需要…",
          vi: "Các mẫu còn lại sẽ cần …",
          structure: "剩下的样本事项测试事项将需要 + 时间",
          usage: "用于说明未来工作的时间安排。"
        },
        {
          en: "下周，我们计划…",
          vi: "Tuần sau, chúng tôi dự định …",
          structure: "下周，我们计划 + 未来的工作",
          usage: "用于介绍下周的工作计划。"
        }
      ],
      dialogue: [
        "您好。我们来更新{project}的进度。",
        "到目前为止，我们已经{project}",
        "很好。一切都按时吗？",
        "进展。我们按计划进行，但早上",
        "为什么比较困难？",
        "剩下的样本事项测试事项将需要这一点",
        "好的。下周有什么计划？",
        "下周，我们计划图表"
      ],
      roleplay: [
        "在会议上更新进度的{person}",
        "Cập nhật tiến độ hiện tại và kế hoạch tuần sau; dùng đủ 4 mẫu câu của bài",
        "您好。我们来更新{project}的进度。"
      ]
    },
    {
      title: "报告实验室中的问题",
      situation: "Thí nghiệm gặp sự cố, bạn báo cho {person_vi} và nêu nguyên nhân có thể",
      skill: "reflex",
      focus: "Mô tả sự cố và nguyên nhân",
      goal: "Báo sự cố, nêu nguyên nhân có thể và đề xuất bước tiếp theo",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "今日样本",
          "yàng běn",
          "n",
          "mẫu thử"
        ],
        [
          "温度说明",
          "wēn dù",
          "n",
          "nhiệt độ"
        ],
        [
          "怀疑",
          "huái yí",
          "v",
          "nghi ngờ"
        ],
        [
          "重复",
          "chóng fù",
          "v",
          "làm lại"
        ],
        [
          "影响",
          "yǐng xiǎng",
          "n",
          "ảnh hưởng"
        ]
      ],
      frames: [
        {
          en: "发生了问题，关于…",
          vi: "Có vấn đề xảy ra, về …",
          structure: "发生了问题，关于 + 问题",
          usage: "用来描述实验室中发生的问题，后面接具体内容。"
        },
        {
          en: "可能的原因是…",
          vi: "Nguyên nhân có thể là …",
          structure: "可能的原因是 + 原因",
          usage: "用来提出可能的原因，后面接具体原因。"
        },
        {
          en: "我认为…可能是…",
          vi: "Tôi nghĩ … có thể là …",
          structure: "我认为 + 事情 + 可能是 + 原因",
          usage: "用来表达个人的看法，后面接具体内容。"
        },
        {
          en: "我们需要尽快重复…",
          vi: "Chúng ta cần làm lại … càng sớm càng tốt.",
          structure: "我们需要尽快重复 + 行动",
          usage: "用来提出下一步的建议，后面接具体行动。"
        }
      ],
      dialogue: [
        "你看起来很担心。发生了什么事？",
        "发生了问题，关于{project}",
        "哦，不。问题是什么？",
        "影响。怀疑。温度说明。今日样本。可能的原因是早上",
        "冰箱坏了吗？",
        "我认为这一点可能是这一点",
        "我们还可以使用这些数据吗？",
        "我们需要尽快重复图表"
      ],
      roleplay: [
        "你的{person}听说了问题",
        "Báo sự cố, nêu nguyên nhân có thể, phỏng đoán ảnh hưởng và đề xuất làm lại; dùng đủ 4 mẫu câu của bài",
        "你好。我听说样本出现了问题。发生了什么事？"
      ]
    },
    {
      title: "讨论你的方法",
      situation: "{Person_vi} hỏi vì sao bạn chọn phương pháp này, bạn giải thích lý do",
      skill: "listening",
      focus: "Giải thích lý do với because",
      goal: "Giải thích phương pháp, lý do chọn và một điểm hạn chế",
      with: [
        "partners",
        "colleagues"
      ],
      words: [
        [
          "选择",
          "xuǎn zé",
          "v",
          "chọn lựa"
        ],
        [
          "快速",
          "kuài sù",
          "adj",
          "nhanh chóng"
        ],
        [
          "准确",
          "zhǔn què",
          "adj",
          "chính xác"
        ],
        [
          "比较",
          "bǐ jiào",
          "v",
          "so sánh"
        ],
        [
          "限制",
          "xiàn zhì",
          "n",
          "hạn chế"
        ]
      ],
      frames: [
        {
          en: "我们选择这个方法是因为…",
          vi: "Chúng tôi chọn phương pháp này vì …",
          structure: "我们选择这个方法是因为 + lý do",
          usage: "Giới thiệu lý do chọn phương pháp."
        },
        {
          en: "我们还尝试了其他方法，但…",
          vi: "Chúng tôi cũng đã thử các phương pháp khác, nhưng …",
          structure: "我们还尝试了其他方法，但 + lý do",
          usage: "Nói về các phương pháp đã thử và lý do không chọn."
        },
        {
          en: "与标准方法相比，我们的方法是…",
          vi: "So với phương pháp tiêu chuẩn, phương pháp của chúng tôi là …",
          structure: "与标准方法相比，我们的方法是 + so sánh",
          usage: "So sánh phương pháp của bạn với phương pháp khác."
        },
        {
          en: "一个限制是…",
          vi: "Một hạn chế là …",
          structure: "一个限制是 + lý do",
          usage: "Đề cập đến một hạn chế của phương pháp."
        }
      ],
      dialogue: [
        "您好，{person}。您为什么选择这个方法？",
        "我们选择这个方法是因为{project}",
        "您尝试了其他方法吗？",
        "比较。准确。快速。我们还尝试了其他方法，但早上",
        "这个方法比标准方法好吗？",
        "与标准方法相比，我们的方法是这一点",
        "有没有什么问题？",
        "一个限制是图表"
      ],
      roleplay: [
        "{a_person}询问您的方法",
        "Giải thích lý do chọn phương pháp, phương pháp đã thử, so sánh và một hạn chế; dùng đủ 4 mẫu câu của bài",
        "有趣的工作。但是，您为什么使用这个方法？"
      ]
    },
    {
      title: "描述一个图表",
      situation: "Mô tả biểu đồ kết quả cho {person_vi}: tăng, giảm, đạt đỉnh",
      skill: "vocabulary",
      focus: "Từ vựng mô tả xu hướng",
      goal: "Mô tả xu hướng của biểu đồ bằng 3–4 câu",
      with: [
        "colleagues",
        "managers",
        "partners"
      ],
      words: [
        [
          "趋势",
          "qū shì",
          "n",
          "xu hướng"
        ],
        [
          "增加",
          "zēng jiā",
          "v",
          "tăng"
        ],
        [
          "高峰",
          "gāo fēng",
          "n",
          "điểm cao nhất"
        ],
        [
          "稳定",
          "wěn dìng",
          "adj",
          "ổn định"
        ],
        [
          "下降",
          "xià jiàng",
          "v",
          "giảm"
        ]
      ],
      frames: [
        {
          en: "这个图表显示了…",
          vi: "Biểu đồ này cho thấy …",
          structure: "这个图表显示了 + 内容",
          usage: "用来描述图表的内容，通常是一个完整的句子。"
        },
        {
          en: "它从…增加到…",
          vi: "Nó đã tăng từ … đến …",
          structure: "它从 + 数字 + 增加到 + 数字",
          usage: "用来描述数据的增长趋势。"
        },
        {
          en: "它在…达到了高峰。",
          vi: "Nó đạt đỉnh vào …",
          structure: "它在 + 日期 + 达到了高峰",
          usage: "用来说明数据的最高点。"
        },
        {
          en: "然后，它保持在…",
          vi: "Sau đó, nó giữ ở …",
          structure: "然后，它保持在 + 数字",
          usage: "用来描述数据的稳定阶段。"
        }
      ],
      dialogue: [
        "这个图表显示了我们的结果。",
        "这个图表显示了{project}",
        "在第一周，它从二十增加到八十。",
        "稳定。趋势。它从早上增加到早上",
        "它在第八天达到了高峰，达到九十。",
        "它在这一点达到了高峰。",
        "然后，它在第九天下降。",
        "然后，它保持在图表"
      ],
      roleplay: [
        "{a_person}看着你的图表",
        "Mô tả biểu đồ: nội dung, mức tăng, điểm cao nhất và giai đoạn ổn định; dùng đủ 4 mẫu câu của bài",
        "您好，您能给我讲解一下这个图表吗？"
      ]
    },
    {
      title: "提醒同事注意安全",
      situation: "Nhắc {person_vi} tuân thủ quy định an toàn trong phòng thí nghiệm",
      skill: "politeness",
      focus: "Nhắc nhở lịch sự nhưng rõ ràng",
      goal: "Nhắc 2–3 quy định an toàn và giải thích lý do",
      with: [
        "colleagues"
      ],
      words: [
        [
          "眼镜",
          "yǎn jìng",
          "n",
          "kính bảo hộ"
        ],
        [
          "液体说明",
          "yè tǐ",
          "n",
          "chất lỏng"
        ],
        [
          "危险",
          "wēi xiǎn",
          "adj",
          "nguy hiểm"
        ],
        [
          "实验服",
          "shí yàn fú",
          "n",
          "áo choàng thí nghiệm"
        ],
        [
          "洗手",
          "xǐ shǒu",
          "v",
          "rửa tay"
        ]
      ],
      frames: [
        {
          en: "对不起，您需要戴上…",
          vi: "Xin lỗi, bạn cần đeo …",
          structure: "对不起，您需要戴上 + 名词",
          usage: "用来提醒对方遵守安全规定。戴上 + 物品."
        },
        {
          en: "这很危险，因为…",
          vi: "Điều này rất nguy hiểm vì …",
          structure: "这很危险，因为 + 原因",
          usage: "用来解释安全规定的重要性。因为 + 理由."
        },
        {
          en: "请不要在没有…的情况下…",
          vi: "Xin đừng … mà không có …",
          structure: "请不要在没有 + 物品 + 的情况下 + 动词",
          usage: "用来提醒对方在遵守规定的情况下进行操作。没有 + 物品 + 的情况下."
        },
        {
          en: "完成后请记得…",
          vi: "Khi hoàn thành, xin nhớ …",
          structure: "完成后请记得 + 动词",
          usage: "用来提醒对方完成工作后的步骤。记得 + 动词."
        }
      ],
      dialogue: [
        "您好，我只是快速做这个测试。",
        "对不起，您需要戴上{project}",
        "哦，只要一分钟。",
        "洗手。实验服。液体说明。眼镜。这很危险，因为早上",
        "好的，抱歉。我现在就去拿。",
        "请不要在没有这一点的情况下这一点",
        "明白了。还有其他吗？",
        "完成后请记得图表"
      ],
      roleplay: [
        "一个忙碌的{person}跳过安全规则",
        "Nhắc lịch sự 3 quy định an toàn và giải thích lý do; dùng đủ 4 mẫu câu của bài",
        "您好，我只是快速做这个测试，不用眼镜。没 vấn đề gì."
      ]
    },
    {
      title: "分享你对数据的看法",
      situation: "Thảo luận với {person_vi} xem dữ liệu đã đủ chắc chắn để kết luận chưa",
      skill: "fluency",
      focus: "Đưa ý kiến, đồng ý và chưa đồng ý",
      goal: "Nêu ý kiến về dữ liệu và đề xuất thêm bước kiểm tra",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "结论",
          "jié lùn",
          "n",
          "kết luận"
        ],
        [
          "趋势说明",
          "qū shì",
          "n",
          "xu hướng"
        ],
        [
          "样本流程",
          "yàng běn",
          "n",
          "mẫu thử"
        ],
        [
          "建议",
          "jiàn yì",
          "v",
          "đề xuất"
        ],
        [
          "条件",
          "tiáo jiàn",
          "n",
          "điều kiện"
        ]
      ],
      frames: [
        {
          en: "在我看来，我们可以…",
          vi: "Theo tôi, chúng ta có thể …",
          structure: "在我看来，我们可以 + 动词",
          usage: "用来表达个人观点，通常用于讨论或建议。"
        },
        {
          en: "我不确定数据是否显示…",
          vi: "Tôi không chắc dữ liệu có cho thấy …",
          structure: "我不确定数据是否显示 + 名词",
          usage: "用来表达对数据的怀疑或不确定性。"
        },
        {
          en: "我建议我们…",
          vi: "Tôi đề xuất rằng chúng ta …",
          structure: "我建议我们 + 动词",
          usage: "用来提出建议或行动方案。"
        },
        {
          en: "我们需要…在我们…之前。",
          vi: "Chúng ta cần … trước khi chúng ta …",
          structure: "我们需要 + 名词 + 在我们 + 动词 + 之前",
          usage: "用来强调在做某事之前需要做的事情。"
        }
      ],
      dialogue: [
        "您好。我们可以写结论吗？",
        "在我看来，我们可以{project}",
        "为什么？结果看起来很好。",
        "条件。样本流程。趋势说明。我不确定数据是否显示早上",
        "那我们应该怎么做？",
        "我建议我们这一点",
        "这需要多长时间？",
        "我们需要图表在我们图表之前。"
      ],
      roleplay: [
        "{a_person}想快速完成任务",
        "Nêu ý kiến rằng dữ liệu chưa đủ, đề xuất thử thêm mẫu và nói điều kiện trước khi kết luận; dùng đủ 4 mẫu câu của bài",
        "您好，结果看起来不错。我们可以写结论吗？"
      ]
    },
    {
      title: "回顾：更新、问题和数据",
      situation: "Ôn tập: cập nhật tiến độ, báo sự cố và nhận định dữ liệu với {person_vi}",
      skill: "fluency",
      focus: "Nối các mẫu câu tuần 2",
      goal: "Cập nhật tiến độ, báo một sự cố và nêu ý kiến về dữ liệu",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "机器",
          "jī qì",
          "n",
          "máy móc"
        ],
        [
          "正常",
          "zhèng cháng",
          "adj",
          "bình thường"
        ],
        [
          "进度",
          "jìn dù",
          "n",
          "tiến độ"
        ],
        [
          "结束",
          "jié shù",
          "v",
          "hoàn thành"
        ],
        [
          "技术员",
          "jì shù yuán",
          "n",
          "kỹ thuật viên"
        ]
      ],
      frames: [
        {
          en: "你好。我想更新…",
          vi: "Xin chào. Tôi muốn cập nhật …",
          structure: "你好。我想更新 + nội dung",
          usage: "Câu hỏi để yêu cầu cập nhật thông tin."
        },
        {
          en: "我们遇到了一个问题…",
          vi: "Chúng tôi đã gặp một sự cố …",
          structure: "我们遇到了一个问题 + mô tả sự cố",
          usage: "Câu thông báo về sự cố đã xảy ra."
        },
        {
          en: "我相信…",
          vi: "Tôi tin rằng …",
          structure: "我相信 + ý kiến",
          usage: "Câu diễn đạt niềm tin về tình hình hiện tại."
        },
        {
          en: "我们预计…",
          vi: "Chúng tôi dự kiến …",
          structure: "我们预计 + thời gian hoàn thành",
          usage: "Câu thông báo về thời gian dự kiến hoàn thành."
        }
      ],
      dialogue: [
        "您好。请更新我关于{project}的进度。",
        "你好。我想更新{project}",
        "很好。这周有什么问题吗？",
        "技术员。正常。机器。我们遇到了一个问题早上",
        "那会影响结果吗？",
        "我相信这一点",
        "很好。测试什么时候结束？",
        "我们预计图表"
      ],
      roleplay: [
        "你的{person}询问更新",
        "Cập nhật tiến độ, báo sự cố đã xử lý, nêu nhận định và mốc hoàn thành; dùng đủ 4 mẫu câu của bài",
        "你好，我有五分钟。我们的工作进展如何？"
      ]
    },
    {
      title: "展示你的结果",
      situation: "Trình bày ngắn kết quả chính của {project} cho {person_vi}",
      skill: "structure",
      focus: "Mở đầu, kết quả chính, kết luận",
      goal: "Trình bày 1 phút: mục tiêu, kết quả chính và kết luận",
      with: [
        "partners",
        "managers"
      ],
      words: [
        [
          "目标",
          "mù biāo",
          "n",
          "mục tiêu"
        ],
        [
          "发现",
          "fā xiàn",
          "n",
          "phát hiện"
        ],
        [
          "节省",
          "jié shěng",
          "v",
          "tiết kiệm"
        ],
        [
          "质量说明",
          "zhì liàng",
          "n",
          "chất lượng"
        ],
        [
          "结论说明",
          "jié lùn",
          "n",
          "kết luận"
        ]
      ],
      frames: [
        {
          en: "今天我想介绍我们的…",
          vi: "Hôm nay tôi muốn giới thiệu về …",
          structure: "今天我想介绍我们的 + 项目",
          usage: "用于介绍项目或研究的开场白。"
        },
        {
          en: "工作的目标是…",
          vi: "Mục tiêu của công việc là …",
          structure: "工作的目标是 + 目标",
          usage: "用于阐述研究或项目的目标。"
        },
        {
          en: "我们的主要发现是…",
          vi: "Phát hiện chính của chúng tôi là …",
          structure: "我们的主要发现是 + 发现",
          usage: "用于分享研究的主要发现。"
        },
        {
          en: "最后，…",
          vi: "Cuối cùng, …",
          structure: "最后， + 结论说明",
          usage: "用于总结研究或项目的结论。"
        }
      ],
      dialogue: [
        "请开始。我们准备好了。",
        "今天我想介绍我们的{project}",
        "很好。工作的目标是什么？",
        "结论说明。节省。工作的目标是早上",
        "你发现了什么？",
        "我们的主要发现是这一点",
        "它的质量说明和旧的测试一样吗？",
        "最后，图表"
      ],
      roleplay: [
        "{a_person}在听你的简短演讲",
        "Trình bày mục tiêu, phát hiện chính và kết luận trong 1 phút; dùng đủ 4 mẫu câu của bài",
        "大家都在这里。你可以开始你的演讲了。"
      ]
    },
    {
      title: "在演讲后回答问题",
      situation: "Sau bài trình bày, {person_vi} đặt câu hỏi, bạn trả lời hoặc hẹn bổ sung sau",
      skill: "listening",
      focus: "Đón câu hỏi, trả lời ngắn, thừa nhận giới hạn",
      goal: "Trả lời 2–3 câu hỏi, kể cả câu bạn chưa có câu trả lời",
      with: [
        "partners",
        "customers"
      ],
      words: [
        [
          "相关样本",
          "yàng běn",
          "n",
          "mẫu thử"
        ],
        [
          "温度事项",
          "wēn dù",
          "n",
          "nhiệt độ"
        ],
        [
          "步骤事项",
          "bù zhòu",
          "n",
          "bước"
        ],
        [
          "数据说明",
          "shù jù",
          "n",
          "dữ liệu"
        ],
        [
          "邮件说明",
          "yóu jiàn",
          "n",
          "thư điện tử"
        ]
      ],
      frames: [
        {
          en: "谢谢你的提问。我们使用了…",
          vi: "Cảm ơn câu hỏi của bạn. Chúng tôi đã sử dụng …",
          structure: "谢谢你的提问。我们使用了 + số lượng + mẫu",
          usage: "Câu trả lời cho câu hỏi về số lượng mẫu đã sử dụng."
        },
        {
          en: "我们还没有测试…",
          vi: "Chúng tôi vẫn chưa thử nghiệm …",
          structure: "我们还没有测试 + điều gì đó",
          usage: "Câu thừa nhận rằng một điều gì đó chưa được thử nghiệm."
        },
        {
          en: "这是我们的下一步。我们计划…",
          vi: "Đây là bước tiếp theo của chúng tôi. Chúng tôi dự định …",
          structure: "这是我们的下一步。我们计划 + hành động",
          usage: "Câu nêu bước tiếp theo trong quá trình nghiên cứu."
        },
        {
          en: "当然。我会在…跟进你。",
          vi: "Tất nhiên. Tôi sẽ theo dõi bạn vào …",
          structure: "当然。我会在 + thời gian + 跟进你",
          usage: "Câu hứa hẹn sẽ theo dõi thông tin qua email."
        }
      ],
      dialogue: [
        "谢谢你的提问。我们使用了两百个相关样本。",
        "谢谢你的提问。我们使用了{project}",
        "你们会测试吗？",
        "邮件说明。步骤事项。温度事项。我们还没有测试早上",
        "你能分享完整的数据说明吗？",
        "这是我们的下一步。我们计划这一点",
        "谢谢你的回答。",
        "当然。我会在图表跟进你。"
      ],
      roleplay: [
        "{a_person}在演讲后提问",
        "Đón câu hỏi, thừa nhận điều chưa thử, nêu bước tiếp theo và hẹn gửi thêm; dùng đủ 4 mẫu câu của bài",
        "谢谢你的演讲。我有几个问题，可以吗？"
      ]
    },
    {
      title: "在会议上建立联系",
      situation: "Trò chuyện với một {person_vi} tiềm năng trong giờ giải lao tại hội thảo",
      skill: "reflex",
      focus: "Bắt chuyện và hỏi về công việc của người khác",
      goal: "Bắt chuyện, hỏi về nghiên cứu của họ và trao đổi liên lạc",
      with: [
        "partners"
      ],
      words: [
        [
          "材料",
          "cái liào",
          "n",
          "vật liệu"
        ],
        [
          "能源",
          "néng yuán",
          "n",
          "năng lượng"
        ],
        [
          "会议",
          "huì yì",
          "n",
          "hội nghị"
        ],
        [
          "名片",
          "míng piàn",
          "n",
          "danh thiếp"
        ],
        [
          "研究",
          "yán jiū",
          "n",
          "nghiên cứu"
        ]
      ],
      frames: [
        {
          en: "你好。你喜欢关于…的会议吗？",
          vi: "Chào bạn. Bạn có thích hội nghị về … không?",
          structure: "你好。你喜欢关于 + chủ đề + 的会议吗？",
          usage: "Hỏi về sở thích của người khác trong hội nghị. 你喜欢 + chủ đề + 的会议吗？"
        },
        {
          en: "我叫…，来自…",
          vi: "Tôi tên là …, đến từ …",
          structure: "我叫 + tên + ，来自 + nơi",
          usage: "Giới thiệu bản thân. 我叫 + tên + ，来自 + nơi."
        },
        {
          en: "你目前在做…吗？",
          vi: "Bạn hiện đang làm… phải không?",
          structure: "你目前在做 + công việc + 吗？",
          usage: "Hỏi về công việc hiện tại của ai đó. 你目前在做 + công việc + 吗？"
        },
        {
          en: "我们保持联系吧。这是我的…",
          vi: "Chúng ta giữ liên lạc nhé. Đây là… của tôi",
          structure: "我们保持联系吧。这是我的 + danh thiếp",
          usage: "Đề nghị giữ liên lạc. 我们保持联系吧。这是我的 + danh thiếp."
        }
      ],
      dialogue: [
        "您好。这座位是空的吗？",
        "你好。你喜欢关于{project}的会议吗？",
        "是的，很棒。我叫肯，来自大阪大学。",
        "研究。名片。材料。我叫早上，来自早上",
        "很高兴认识你，林。这是你第一次来会议吗？",
        "你目前在做这一点吗？",
        "不，我在做清洁能源。这个领域现在很忙。",
        "我们保持联系吧。这是我的图表"
      ],
      roleplay: [
        "在会议休息时遇到的研究者{a_person}",
        "Bắt chuyện về một phiên hội thảo, tự giới thiệu, hỏi về nghiên cứu của họ và trao đổi liên lạc; dùng đủ 4 mẫu câu của bài",
        "你好！咖啡很好喝，是不是？你去参加早上的会议了吗？"
      ]
    },
    {
      title: "建议合作",
      situation: "Đề xuất với {person_vi} hợp tác nghiên cứu hoặc chia sẻ dữ liệu",
      skill: "politeness",
      focus: "Đề xuất lịch sự, nêu lợi ích hai bên",
      goal: "Đề xuất hợp tác, chia việc hai bên và hẹn bước tiếp theo",
      with: [
        "partners"
      ],
      words: [
        [
          "合作",
          "hé zuò",
          "v",
          "hợp tác"
        ],
        [
          "设备事项",
          "shè bèi",
          "n",
          "thiết bị"
        ],
        [
          "用语3号",
          "yàng běn",
          "n",
          "mẫu"
        ],
        [
          "分析事项",
          "fēn xī",
          "v",
          "phân tích"
        ],
        [
          "讨论",
          "tǎo lùn",
          "v",
          "thảo luận"
        ]
      ],
      frames: [
        {
          en: "您的工作与我们的…非常接近。",
          vi: "Công việc của bạn rất gần với …",
          structure: "您的工作与我们的 + 名词 + 非常接近。",
          usage: "用来表达对合作的兴趣，强调相似性。"
        },
        {
          en: "我们可以分享我们的用语3号，而你们可以进行…",
          vi: "Chúng tôi có thể chia sẻ mẫu của chúng tôi, và bạn có thể …",
          structure: "我们可以分享我们的 + 名词 + ，而你们可以进行 + 动词。",
          usage: "用来提出合作的具体建议。"
        },
        {
          en: "这对双方都有好处，因为我们有…而你们有…",
          vi: "Điều này có lợi cho cả hai bên vì chúng tôi có … và bạn có …",
          structure: "这对双方都有好处，因为我们有 + 名词 + 而你们有 + 名词。",
          usage: "用来说明合作的好处。"
        },
        {
          en: "我们下周可以安排一个电话会议来…",
          vi: "Chúng ta có thể sắp xếp một cuộc gọi vào tuần tới để …",
          structure: "我们下周可以安排一个电话会议来 + 动词。",
          usage: "用来提议下一步的行动。"
        }
      ],
      dialogue: [
        "您好。您的工作与我们的…非常接近。",
        "您的工作与我们的{project}非常接近。",
        "也许。您有什么想法？",
        "讨论。分析事项。设备事项。合作。我们可以分享我们的用语3号，而你们可以进行早上",
        "有趣。但是为什么是我们？",
        "这对双方都有好处，因为我们有这一点而你们有这一点",
        "那很有道理。接下来怎么办？",
        "我们下周可以安排一个电话会议来图表"
      ],
      roleplay: [
        "{a_person}来自另一所机构",
        "Đề xuất hợp tác, chia việc hai bên, nêu lợi ích chung và hẹn cuộc gọi; dùng đủ 4 mẫu câu của bài",
        "我非常喜欢您的演示。我们的实验室做的事情很相似。"
      ]
    },
    {
      title: "向{a_person}简单解释结果",
      situation: "Giải thích kết quả {project} cho {person_vi} không chuyên bằng lời đơn giản",
      skill: "vocabulary",
      focus: "Thay thuật ngữ bằng từ đơn giản",
      goal: "Giải thích kết quả, ý nghĩa và đưa khuyến nghị cho người không chuyên",
      with: [
        "customers"
      ],
      words: [
        [
          "报告",
          "bào gào",
          "n",
          "báo cáo"
        ],
        [
          "安全",
          "ān quán",
          "adj",
          "an toàn"
        ],
        [
          "标准",
          "biāo zhǔn",
          "n",
          "tiêu chuẩn"
        ],
        [
          "改变",
          "gǎi biàn",
          "v",
          "thay đổi"
        ],
        [
          "建议说明",
          "jiàn yì",
          "v",
          "khuyến nghị"
        ]
      ],
      frames: [
        {
          en: "在简单的话中，…",
          vi: "Trong lời đơn giản, …",
          structure: "在简单的话中，+ 解释内容",
          usage: "用简单的语言来解释复杂的内容。"
        },
        {
          en: "这意味着…",
          vi: "Điều này có nghĩa là …",
          structure: "这意味着 + 解释",
          usage: "用来解释某个术语或结果的含义。"
        },
        {
          en: "现在不需要…",
          vi: "Hiện tại không cần …",
          structure: "现在不需要 + 采取行动",
          usage: "用来表示当前不需要做某事。"
        },
        {
          en: "我们建议说明…",
          vi: "Chúng tôi khuyến nghị …",
          structure: "我们建议说明 + 行动",
          usage: "用来给出建议或推荐。"
        }
      ],
      dialogue: [
        "我看了报告，但我不明白。",
        "在简单的话中，{project}",
        "好的。但是“在标准范围内”是什么意思？",
        "安全。这意味着早上",
        "很好。那么我们需要改变什么吗？",
        "现在不需要这一点",
        "我们应该再测试一次吗？",
        "我们建议说明图表"
      ],
      roleplay: [
        "{a_person}不理解报告",
        "Giải thích kết quả bằng lời đơn giản, nói ý nghĩa, trấn an và đưa khuyến nghị; dùng đủ 4 mẫu câu của bài",
        "我收到你的报告。老实说，里面全是数字。是好还是坏？"
      ]
    },
    {
      title: "请求更多时间",
      situation: "Xin {person_vi} gia hạn thời gian nộp kết quả và giải thích lý do",
      skill: "pronunciation",
      focus: "Nói ngày và mốc thời gian rõ ràng",
      goal: "Xin gia hạn, nêu lý do và đề xuất hạn mới",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "延长",
          "yán cháng",
          "v",
          "kéo dài"
        ],
        [
          "截止日期",
          "jié zhǐ rì qī",
          "n",
          "hạn chót"
        ],
        [
          "材料说明",
          "cái liào",
          "n",
          "vật liệu"
        ],
        [
          "供应商",
          "gōng yìng shāng",
          "n",
          "nhà cung cấp"
        ],
        [
          "部分",
          "bù fèn",
          "n",
          "phần"
        ]
      ],
      frames: [
        {
          en: "能否把截止日期延长到…？",
          vi: "Có thể kéo dài hạn chót đến…?",
          structure: "能否把 + 截止日期 + 延长到 + 新日期",
          usage: "用来请求延长截止日期。"
        },
        {
          en: "原因是…",
          vi: "Lý do là…",
          structure: "原因是 + 说明",
          usage: "用来解释原因。"
        },
        {
          en: "我可以在…之前发送部分结果。",
          vi: "Tôi có thể gửi một phần kết quả trước…",
          structure: "我可以在 + 新日期 + 之前发送 + 部分结果",
          usage: "用来提出发送部分结果的建议。"
        },
        {
          en: "完整的结果将在…准备好。",
          vi: "Kết quả đầy đủ sẽ sẵn sàng vào…",
          structure: "完整的结果将在 + 新日期 + 准备好",
          usage: "用来说明完整结果的准备时间。"
        }
      ],
      dialogue: [
        "您好。结果准备好了吗？",
        "能否把截止日期延长到{project}？",
        "为什么？发生了什么事？",
        "材料说明。原因是早上",
        "我明白了。是供应商的问题吗？",
        "我可以在这一点之前发送部分结果。",
        "好的，那有帮助。剩下的呢？",
        "完整的结果将在图表准备好。"
      ],
      roleplay: [
        "询问结果的{a_person}",
        "Xin gia hạn, giải thích lý do, đề xuất gửi trước một phần và nói rõ ngày mới; dùng đủ 4 mẫu câu của bài",
        "您好。我想确认结果会在星期五准备好，对吗？"
      ]
    },
    {
      title: "回顾：展示和建立联系",
      situation: "Ôn tập: tóm tắt kết quả, trả lời câu hỏi và đề xuất hợp tác với {person_vi}",
      skill: "fluency",
      focus: "Nối các mẫu câu tuần 3",
      goal: "Trình bày ngắn, trả lời câu hỏi và đề xuất hợp tác",
      with: [
        "partners"
      ],
      words: [
        [
          "方法",
          "fāng fǎ",
          "n",
          "phương pháp"
        ],
        [
          "样品说明",
          "yàng pǐn",
          "n",
          "mẫu"
        ],
        [
          "土壤",
          "tǔ rǎng",
          "n",
          "đất"
        ],
        [
          "信息",
          "xìn xī",
          "n",
          "thông tin"
        ],
        [
          "会议说明",
          "huì yì",
          "n",
          "hội nghị"
        ]
      ],
      frames: [
        {
          en: "谢谢你的报告。简而言之，我们的新方法是…",
          vi: "Cảm ơn bạn đã báo cáo. Nói ngắn gọn, phương pháp mới của chúng tôi là …",
          structure: "谢谢你的报告。简而言之，我们的新方法是 + 描述",
          usage: "用于总结报告的内容。简而言之 + 结果描述。"
        },
        {
          en: "我们每天都在处理…",
          vi: "Chúng tôi làm việc với… mỗi ngày.",
          structure: "我们每天都在处理 + 样品说明类型",
          usage: "用于说明工作内容。我们每天都在处理 + 样品类型。"
        },
        {
          en: "你愿意和我们一起…吗？",
          vi: "Bạn có muốn… với chúng tôi không?",
          structure: "你愿意和我们一起 + 合作内容 + 吗？",
          usage: "用于邀请合作。你愿意和我们一起 + 合作内容 + 吗？"
        },
        {
          en: "我会在会议说明后给你…",
          vi: "Tôi sẽ gửi bạn… sau hội nghị.",
          structure: "我会在会议说明后给你 + 信息 +。",
          usage: "用于承诺发送信息。会后 + 发送内容。"
        }
      ],
      dialogue: [
        "您好。我很喜欢您的报告。能告诉我更多吗？",
        "谢谢你的报告。简而言之，我们的新方法是{project}",
        "它适用于所有种类的样品说明吗？",
        "信息。我们每天都在处理早上",
        "这正是我们需要的！你愿意和我们一起测试一些土壤吗？",
        "你愿意和我们一起这一点吗？",
        "当然。会议说明后，我会在会议说明后给你我的名片。",
        "我会在会议说明后给你图表"
      ],
      roleplay: [
        "{a_person}在会议后与{person}交流",
        "Tóm tắt kết quả, thừa nhận giới hạn, mời hợp tác và hứa gửi tài liệu; dùng đủ 4 mẫu câu của bài",
        "您好！您的报告很精彩。我想了解更多关于您的结果。"
      ]
    },
    {
      title: "在联合项目中分配任务",
      situation: "Thống nhất phân công công việc với {person_vi} trong dự án chung",
      skill: "structure",
      focus: "Phân công rõ ai làm gì, khi nào",
      goal: "Chia việc, thống nhất người viết báo cáo và cách cập nhật",
      with: [
        "partners",
        "colleagues"
      ],
      words: [
        [
          "报告说明",
          "bào gào",
          "n",
          "báo cáo"
        ],
        [
          "文件",
          "wén jiàn",
          "n",
          "tài liệu"
        ],
        [
          "共享",
          "gòng xiǎng",
          "v",
          "chia sẻ"
        ],
        [
          "更新",
          "gēng xīn",
          "v",
          "cập nhật"
        ],
        [
          "项目说明",
          "xiàng mù",
          "n",
          "dự án"
        ]
      ],
      frames: [
        {
          en: "我们来分配…的工作。",
          vi: "Chúng ta sẽ phân công công việc cho …",
          structure: "我们来分配 + 项目说明 + 的工作",
          usage: "用来讨论分配工作给团队成员。"
        },
        {
          en: "我们可以写…，而你可以…",
          vi: "Chúng ta có thể viết …, và bạn có thể …",
          structure: "我们可以写 + 报告说明 + ，而你可以 + 检查",
          usage: "用来明确各自的任务和责任。"
        },
        {
          en: "我们用…来…",
          vi: "Chúng ta dùng … để …",
          structure: "我们用 + 共享文件 + 来 + 更新",
          usage: "用来讨论使用工具来共享信息。"
        },
        {
          en: "我们每…通话一次来…",
          vi: "Chúng ta sẽ gọi nhau mỗi … để …",
          structure: "我们每 + 周一 + 通话一次来 + 更新",
          usage: "用来设定定期沟通的时间。"
        }
      ],
      dialogue: [
        "您好。我们来分配{project}的工作。",
        "我们来分配{project}的工作。",
        "好的。那么报告说明呢？",
        "项目说明。更新。我们可以写早上，而你可以早上",
        "当然。我负责我们这边的报告说明。我们如何共享文件？",
        "我们用这一点来这一点",
        "好的。我们多久应该通话一次？",
        "我们每图表通话一次来图表"
      ],
      roleplay: [
        "{a_person}开始一个共同项目",
        "Chia việc hai bên, chọn người viết và người kiểm tra báo cáo, chọn công cụ và lịch cập nhật; dùng đủ 4 mẫu câu của bài",
        "您好，我们来分配工作。"
      ]
    },
    {
      title: "礼貌地表示不同意见",
      situation: "Bạn không đồng ý với cách hiểu kết quả của {person_vi} và góp ý lịch sự",
      skill: "politeness",
      focus: "Không đồng ý một cách tôn trọng",
      goal: "Nêu ý kiến khác, đưa lý do và đề xuất cách kiểm tra",
      with: [
        "colleagues",
        "partners"
      ],
      words: [
        [
          "差异",
          "chā yì",
          "n",
          "sự khác biệt"
        ],
        [
          "天气",
          "tiān qì",
          "n",
          "thời tiết"
        ],
        [
          "用语3号说明",
          "yàng běn",
          "n",
          "mẫu thử"
        ],
        [
          "建议事项",
          "jiàn yì",
          "v",
          "đề xuất"
        ],
        [
          "检查",
          "jiǎn chá",
          "v",
          "kiểm tra"
        ]
      ],
      frames: [
        {
          en: "我明白你的观点，但…",
          vi: "Tôi hiểu ý kiến của bạn, nhưng…",
          structure: "我明白你的观点，但 + 反对的理由",
          usage: "用于礼貌地表达不同意见。"
        },
        {
          en: "另一个原因可能是…",
          vi: "Một lý do khác có thể là…",
          structure: "另一个原因可能是 + 解释",
          usage: "用于提供额外的解释或原因。"
        },
        {
          en: "我不确定我们能说…",
          vi: "Tôi không chắc chúng ta có thể nói…",
          structure: "我不确定我们能说 + 反对的结论",
          usage: "用于表达怀疑或不确定性。"
        },
        {
          en: "为什么我们不…",
          vi: "Tại sao chúng ta không…",
          structure: "为什么我们不 + 提出建议事项",
          usage: "用于提出建议或行动方案。"
        }
      ],
      dialogue: [
        "你认为这个新方法明显更好吗？",
        "我明白你的观点，但{project}",
        "它仍然更好，不是吗？",
        "检查。用语3号说明。天气。差异。另一个原因可能是早上",
        "嗯，我没有想到这一点。",
        "我不确定我们能说这一点",
        "那么你建议事项什么？",
        "为什么我们不图表"
      ],
      roleplay: [
        "{a_person}认为自己是对的",
        "Không đồng ý lịch sự, đưa lý do khác, phản đối kết luận vội và đề xuất kiểm tra lại; dùng đủ 4 mẫu câu của bài",
        "看看这些数据。这个新方法明显更好，对吗？"
      ]
    },
    {
      title: "请求新设备",
      situation: "Đề xuất với {person_vi} mua thiết bị mới cho công việc nghiên cứu",
      skill: "fluency",
      focus: "Nêu nhu cầu, lý do, chi phí và lợi ích",
      goal: "Đề xuất mua thiết bị, giải thích lý do, chi phí và lợi ích",
      with: [
        "managers"
      ],
      words: [
        [
          "预算",
          "yù suàn",
          "n",
          "ngân sách"
        ],
        [
          "平衡",
          "píng héng",
          "n",
          "cân"
        ],
        [
          "必要",
          "bì yào",
          "adj",
          "cần thiết"
        ],
        [
          "重复说明",
          "chóng fù",
          "v",
          "lặp lại"
        ],
        [
          "数据事项",
          "shù jù",
          "n",
          "dữ liệu"
        ]
      ],
      frames: [
        {
          en: "我们需要一个新的…因为…",
          vi: "Chúng tôi cần một cái mới… vì…",
          structure: "我们需要 + một cái mới + 因为 + lý do",
          usage: "用于表达需求和理由的句型。"
        },
        {
          en: "它的费用大约是…",
          vi: "Chi phí của nó khoảng…",
          structure: "它的费用大约是 + số tiền",
          usage: "用于说明费用的句型。"
        },
        {
          en: "现在，我们必须…",
          vi: "Hiện tại, chúng ta phải…",
          structure: "现在，我们必须 + hành động",
          usage: "用于描述当前情况的句型。"
        },
        {
          en: "这将帮助我们…",
          vi: "Điều này sẽ giúp chúng tôi…",
          structure: "这将帮助我们 + hành động",
          usage: "用于说明利益的句型。"
        }
      ],
      dialogue: [
        "您好。您想谈谈预算吗？",
        "我们需要一个新的{project}因为{project}",
        "一个新的平衡多少钱？",
        "数据事项。重复说明。它的费用大约是早上",
        "这很多。真的有必要吗？",
        "现在，我们必须这一点",
        "嗯。这值得花费吗？",
        "这将帮助我们图表"
      ],
      roleplay: [
        "您的{person}控制预算",
        "Đề xuất mua thiết bị, nêu lý do, chi phí, khó khăn hiện tại và lợi ích; dùng đủ 4 mẫu câu của bài",
        "我们今年没有太多预算。您需要什么？"
      ]
    },
    {
      title: "诚实地报告错误",
      situation: "Bạn phát hiện mình làm sai một bước, báo ngay cho {person_vi} và nói cách khắc phục",
      skill: "reflex",
      focus: "Nhận lỗi, nói việc đã làm, đề xuất khắc phục",
      goal: "Báo lỗi trung thực, nêu ảnh hưởng và cách khắc phục",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "用语1号",
          "yàng běn",
          "n",
          "mẫu"
        ],
        [
          "结果说明",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "报告事项",
          "bào gào",
          "n",
          "báo cáo"
        ],
        [
          "今日测试",
          "cè shì",
          "v",
          "kiểm tra"
        ],
        [
          "小心",
          "xiǎo xīn",
          "adj",
          "cẩn thận"
        ]
      ],
      frames: [
        {
          en: "对不起，我在…中犯了一个错误。",
          vi: "Xin lỗi, tôi đã mắc lỗi trong …",
          structure: "对不起，我在 + 项目 + 中犯了一个错误。",
          usage: "用来承认错误，后面可以接具体的项目或情况。"
        },
        {
          en: "这会影响…吗？",
          vi: "Điều này có ảnh hưởng đến … không?",
          structure: "这会影响 + 结果说明 + 吗？",
          usage: "询问错误的后果，通常用于确认错误的影响。"
        },
        {
          en: "为了修正这个问题，我会…",
          vi: "Để khắc phục vấn đề này, tôi sẽ …",
          structure: "为了修正这个问题，我会 + 动词。",
          usage: "用于说明将采取的措施来修正错误。"
        },
        {
          en: "从现在开始，我会…",
          vi: "Từ bây giờ, tôi sẽ …",
          structure: "从现在开始，我会 + 动词。",
          usage: "用于承诺在未来会更加小心或改正错误。"
        }
      ],
      dialogue: [
        "你好。你看起来很担心，发生了什么事？",
        "对不起，我在{project}中犯了一个错误。",
        "哦。这会影响结果说明吗？",
        "小心。今日测试。报告事项。用语1号。这会影响早上吗？",
        "好的。你现在打算怎么做？",
        "为了修正这个问题，我会这一点",
        "很好。谢谢你告诉我。",
        "从现在开始，我会图表"
      ],
      roleplay: [
        "你的{person}听说了你的错误",
        "Nhận lỗi, nói ảnh hưởng, việc đã làm, cách khắc phục và cam kết; dùng đủ 4 mẫu câu của bài",
        "你好，你说你需要告诉我一些事情？"
      ]
    },
    {
      title: "培训新的实验室成员",
      situation: "Hướng dẫn {person_vi} mới vào cách ghi chép và lưu dữ liệu trong phòng thí nghiệm",
      skill: "fluency",
      focus: "Giải thích quy định làm việc hằng ngày",
      goal: "Giới thiệu 3 quy định làm việc và hỏi người mới có thắc mắc không",
      with: [
        "colleagues"
      ],
      words: [
        [
          "日志本",
          "rì zhì běn",
          "n",
          "sổ ghi chép"
        ],
        [
          "机器说明",
          "jī qì",
          "n",
          "máy móc"
        ],
        [
          "今日数据",
          "shù jù",
          "n",
          "dữ liệu"
        ],
        [
          "团队文件夹",
          "tuán duì wén jiàn jiā",
          "n",
          "thư mục nhóm"
        ],
        [
          "每天",
          "měi tiān",
          "adv",
          "mỗi ngày"
        ]
      ],
      frames: [
        {
          en: "欢迎！最重要的规则是…",
          vi: "Chào mừng! Quy tắc quan trọng nhất là …",
          structure: "欢迎！最重要的规则是 + 规则内容",
          usage: "用来介绍重要的工作规则。"
        },
        {
          en: "每次使用机器说明时，请…",
          vi: "Mỗi lần sử dụng máy móc, xin hãy …",
          structure: "每次使用 + 名词 + 时，请 + 动词",
          usage: "用于提醒关于机器使用的注意事项。"
        },
        {
          en: "你应该把今日数据保存在…",
          vi: "Bạn nên lưu dữ liệu trong …",
          structure: "你应该把 + 名词 + 保存在 + 名词",
          usage: "用于指导数据存储的位置。"
        },
        {
          en: "你对日志本或文件夹有任何问题吗？…",
          vi: "Bạn có câu hỏi nào về sổ ghi chép hoặc thư mục không?",
          structure: "你对 + 名词 + 或 + 名词 + 有任何问题吗？",
          usage: "用于询问是否有疑问。"
        }
      ],
      dialogue: [
        "您好，我是新来的。我应该先知道什么？",
        "欢迎！最重要的规则是{project}",
        "所有内容？即使是小测试？",
        "每天。团队文件夹。每次使用机器说明时，请早上",
        "好的。那我应该把今日数据保存在哪里？",
        "你应该把今日数据保存在这一点",
        "明白了。这很清楚。",
        "你对日志本或文件夹有任何问题吗？图表"
      ],
      roleplay: [
        "新来的{person}在实验室的第一天",
        "Giới thiệu 3 quy định làm việc và hỏi người mới có thắc mắc không; dùng đủ 4 mẫu câu của bài",
        "你好！这是我的第一天。你能告诉我这里的工作方式吗？"
      ]
    },
    {
      title: "对报告草稿给予反馈",
      situation: "Góp ý cho bản nháp báo cáo của {person_vi}",
      skill: "vocabulary",
      focus: "Góp ý cụ thể: điểm tốt và điểm cần sửa",
      goal: "Nêu một điểm tốt và 2 điểm cần sửa kèm đề xuất cụ thể",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "方法说明",
          "fāng fǎ",
          "n",
          "phương pháp"
        ],
        [
          "总结",
          "zǒng jié",
          "n",
          "tóm tắt"
        ],
        [
          "表格",
          "biǎo gé",
          "n",
          "bảng"
        ],
        [
          "结果事项",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "引用",
          "yǐn yòng",
          "n",
          "trích dẫn"
        ]
      ],
      frames: [
        {
          en: "方法说明部分非常清晰，容易理解…",
          vi: "Phần phương pháp rất rõ ràng, dễ hiểu …",
          structure: "方法说明部分 + 形容词 + …",
          usage: "用来给出对报告中某部分的反馈。"
        },
        {
          en: "我特别喜欢…",
          vi: "Tôi đặc biệt thích …",
          structure: "我特别喜欢 + 名词",
          usage: "用来表达对报告中某个方面的赞赏。"
        },
        {
          en: "你能在…中添加一个表格吗？",
          vi: "Bạn có thể thêm một bảng vào … không?",
          structure: "你能在 + 名词 + 中 + 动词 + 吗？",
          usage: "用来提出具体的修改建议。"
        },
        {
          en: "也许你可以在…中添加两个引用。",
          vi: "Có thể bạn có thể thêm hai trích dẫn vào …",
          structure: "也许你可以在 + 名词 + 中 + 动词",
          usage: "用来给出建议以改善报告。"
        }
      ],
      dialogue: [
        "你有时间看我的报告吗？",
        "方法说明部分非常清晰，容易理解{project}",
        "谢谢。还有什么你喜欢的地方吗？",
        "结果事项。总结。我特别喜欢早上",
        "很好。有什么我需要改变的吗？",
        "你能在这一点中添加一个表格吗？",
        "当然，还有其他建议吗？",
        "也许你可以在图表中添加两个引用。"
      ],
      roleplay: [
        "{a_person}想要对报告草稿的反馈",
        "Khen 2 điểm cụ thể và góp ý 2 điểm cần sửa; dùng đủ 4 mẫu câu của bài",
        "您好，我完成了第一稿。您能给我一些反馈吗？"
      ]
    },
    {
      title: "回顾：团队合作和问题",
      situation: "Ôn tập: góp ý khác quan điểm, chia việc và báo lỗi với {person_vi}",
      skill: "reflex",
      focus: "Phản xạ linh hoạt nhiều tình huống",
      goal: "Nêu ý kiến khác, chia việc và báo một lỗi đã khắc phục",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "用语1号说明",
          "yàng běn",
          "n",
          "mẫu"
        ],
        [
          "分配",
          "fēn pèi",
          "v",
          "chia việc"
        ],
        [
          "错误",
          "cuò wù",
          "n",
          "lỗi"
        ],
        [
          "重要",
          "zhòng yào",
          "adj",
          "quan trọng"
        ],
        [
          "风险",
          "fēng xiǎn",
          "n",
          "rủi ro"
        ]
      ],
      frames: [
        {
          en: "我们需要讨论…",
          vi: "Chúng ta cần thảo luận …",
          structure: "我们需要讨论 + 主题",
          usage: "用来引入讨论的主题。"
        },
        {
          en: "我们可以…，而你可以…",
          vi: "Chúng ta có thể …, còn bạn có thể …",
          structure: "我们可以 + 任务1 + ，而你可以 + 任务2",
          usage: "用来分配任务。"
        },
        {
          en: "老实说，我在一个…上犯了错误。",
          vi: "Thành thật mà nói, tôi đã mắc lỗi ở một …",
          structure: "老实说，我在 + 事情 + 上犯了错误",
          usage: "用来坦诚承认错误。"
        },
        {
          en: "跳过这个…是有风险的，因为…",
          vi: "Bỏ qua cái này là có rủi ro, vì …",
          structure: "跳过这个 + 事情 + 是有风险的，因为 + 原因",
          usage: "用来警告关于风险。"
        }
      ],
      dialogue: [
        "我们落后于时间表。我们需要讨论{project}的进展。",
        "我们需要讨论{project}",
        "好的。那么我们如何分配工作？",
        "重要。我们可以早上，而你可以早上",
        "好的。还有什么我应该知道的吗？",
        "老实说，我在一个这一点上犯了错误。",
        "谢谢你告诉我。我们应该跳过那个用语1号说明吗？",
        "跳过这个图表是有风险的，因为图表"
      ],
      roleplay: [
        "{person}在时间压力下",
        "Nêu ý kiến khác, đề xuất chia việc, thành thật báo một lỗi và cảnh báo rủi ro; dùng đủ 4 mẫu câu của bài",
        "我们落后于时间表。我认为我们应该跳过最后的测试。你怎么看？"
      ]
    },
    {
      title: "一个真实案例：截止日期前的意外结果",
      situation: "Sát hạn nộp, kết quả {project} không như mong đợi, bạn báo {person_vi} và đề xuất phương án",
      skill: "listening",
      focus: "Báo tin xấu bình tĩnh, đưa phương án",
      goal: "Báo kết quả bất ngờ, đưa 2 phương án và đề xuất một phương án",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "意外",
          "yì wài",
          "adj",
          "bất ngờ"
        ],
        [
          "选择事项",
          "xuǎn zé",
          "n",
          "phương án"
        ],
        [
          "确认",
          "quèrèn",
          "v",
          "xác nhận"
        ],
        [
          "报告流程",
          "bàogào",
          "v",
          "báo cáo"
        ],
        [
          "延迟说明",
          "yánchí",
          "n",
          "sự trì hoãn"
        ]
      ],
      frames: [
        {
          en: "我担心结果是…",
          vi: "Tôi lo rằng kết quả là …",
          structure: "我担心结果是 + 形容词",
          usage: "用来表达对结果的担忧。"
        },
        {
          en: "我们有两个选择事项：…或…",
          vi: "Chúng ta có hai lựa chọn: … hoặc …",
          structure: "我们有两个选择事项： + 选项1 + 或 + 选项2",
          usage: "用来提出不同的选择。"
        },
        {
          en: "如果我们…，我们将…",
          vi: "Nếu chúng ta …, chúng ta sẽ …",
          structure: "如果我们 + 动词 + ，我们将 + 动词",
          usage: "用来描述条件和结果。"
        },
        {
          en: "我建议…因为…",
          vi: "Tôi đề xuất … vì …",
          structure: "我建议 + 动词 + 因为 + 理由",
          usage: "用来提出建议并说明理由。"
        }
      ],
      dialogue: [
        "您好。截止日期是星期一。结果准备好了吗？",
        "我担心结果是{project}",
        "这真是坏消息。我们能做什么？",
        "延迟说明。报告流程。确认。意外。我们有两个选择事项：早上或早上",
        "如果我们等一下会发生什么？",
        "如果我们这一点，我们将这一点",
        "嗯。你认为哪个是最好的选择事项？",
        "我建议图表因为图表"
      ],
      roleplay: [
        "期待好消息的{person}",
        "Báo kết quả bất ngờ, đưa 2 phương án, nói hệ quả và đề xuất một phương án; dùng đủ 4 mẫu câu của bài",
        "早上好！截止日期快到了。告诉我一切都很好。"
      ]
    },
    {
      title: "最终：从头到尾展示你的工作",
      situation: "Tổng kết: trình bày {project} cho {person_vi}, từ phương pháp, kết quả đến bước tiếp theo và trả lời câu hỏi",
      skill: "fluency",
      focus: "Vận dụng mọi mẫu câu đã học",
      goal: "Tự tin trình bày và trả lời câu hỏi trong 2–3 phút",
      with: [
        "partners",
        "managers",
        "customers"
      ],
      words: [
        [
          "样本",
          "yàng běn",
          "n",
          "mẫu"
        ],
        [
          "稳定说明",
          "wěn dìng",
          "adj",
          "ổn định"
        ],
        [
          "方法流程",
          "fāng fǎ",
          "n",
          "phương pháp"
        ],
        [
          "概述说明",
          "gài shù",
          "n",
          "tổng quan"
        ],
        [
          "步骤流程",
          "bù zhòu",
          "n",
          "bước"
        ]
      ],
      frames: [
        {
          en: "谢谢你们的到来。让我开始一个简短的概述说明…",
          vi: "Cảm ơn các bạn đã đến. Để tôi bắt đầu với một tổng quan ngắn …",
          structure: "谢谢你们的到来。让我开始一个简短的概述说明 + 主题",
          usage: "用于演示的开场白。让我们开始一个简短的概述 + 主题."
        },
        {
          en: "我们使用…因为…",
          vi: "Chúng tôi đã sử dụng … vì …",
          structure: "我们使用 + phương pháp + 因为 + lý do",
          usage: "用于解释选择的方法。我们使用 + 方法 + 因为 + lý do."
        },
        {
          en: "关键结果是…",
          vi: "Kết quả chính là …",
          structure: "关键结果是 + 结果",
          usage: "用于总结主要发现。关键结果是 + 结果."
        },
        {
          en: "我们的下一步是…",
          vi: "Bước tiếp theo của chúng tôi là …",
          structure: "我们的下一步是 + 计划",
          usage: "用于说明未来的计划。我们的下一步是 + 计划."
        }
      ],
      dialogue: [
        "感谢您的到来。请告诉我们关于您的工作。",
        "谢谢你们的到来。让我开始一个简短的概述说明{project}",
        "很好。你们是如何完成这项工作的？",
        "步骤流程。方法流程。稳定说明。样本。我们使用早上因为早上",
        "你们发现了什么？",
        "关键结果是这一点",
        "非常好。接下来你们会做什么？",
        "我们的下一步是图表"
      ],
      roleplay: [
        "{a_person}在最终演示中",
        "Trình bày tổng quan, phương pháp, kết quả then chốt, bước tiếp theo và trả lời câu hỏi; dùng đủ 4 mẫu câu của bài",
        "欢迎。你有五分钟。请开始一个概述。"
      ]
    }
  ]
};

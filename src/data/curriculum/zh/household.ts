import type { Cluster } from "@/domain/curriculum/types";

export const householdZh: Cluster = {
  id: "household",
  label: "Dịch vụ gia đình",
  summary: "nhận việc từ chủ nhà, chăm sóc trẻ em và người cao tuổi, báo cáo công việc trong ngày",
  people: {
    customers: [
      "雇主",
      "chủ nhà"
    ],
    partners: [
      "家人",
      "người trong gia đình"
    ],
    managers: [
      "公司经理",
      "quản lý công ty dịch vụ"
    ],
    colleagues: [
      "同事",
      "đồng nghiệp"
    ]
  },
  vars: {
    home: "房子"
  },
  days: [
    {
      title: "向家人介绍自己",
      situation: "Ngày đầu làm việc, bạn giới thiệu bản thân với {person_vi}",
      skill: "reflex",
      focus: "Giới thiệu ngắn gọn, thân thiện",
      goal: "Giới thiệu tên, cách gọi, kinh nghiệm và sẵn sàng nhận việc",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "欢迎",
          "huān yíng",
          "v",
          "chào mừng"
        ],
        [
          "工作",
          "gōng zuò",
          "n",
          "công việc"
        ],
        [
          "经验",
          "jīng yàn",
          "n",
          "kinh nghiệm"
        ],
        [
          "帮助",
          "bāng zhù",
          "v",
          "giúp đỡ"
        ],
        [
          "请求",
          "qǐng qiú",
          "n",
          "yêu cầu"
        ]
      ],
      frames: [
        {
          en: "你好，我是…请叫我…",
          vi: "Xin chào, tôi là… xin gọi tôi là…",
          structure: "你好，我是 + tên + 请叫我 + tên",
          usage: "Câu giới thiệu bản thân. 使用 '请叫我' để yêu cầu cách gọi."
        },
        {
          en: "我有…年的工作经验。",
          vi: "Tôi có… năm kinh nghiệm làm việc.",
          structure: "我有 + 年数 + 年的工作经验",
          usage: "Câu nói về kinh nghiệm làm việc. 使用 '年的工作经验' để chỉ rõ."
        },
        {
          en: "我在这里帮助…",
          vi: "Tôi ở đây để giúp…",
          structure: "我在这里帮助 + công việc",
          usage: "Câu nói về mục đích công việc. 使用 '帮助' để chỉ rõ."
        },
        {
          en: "如果有…请告诉我。",
          vi: "Nếu có… xin hãy cho tôi biết.",
          structure: "如果有 + yêu cầu + 请告诉我",
          usage: "Câu hỏi về yêu cầu. 使用 '请告诉我' để yêu cầu thông tin."
        }
      ],
      dialogue: [
        "您好，您一定是华。欢迎来到我们的{home}！",
        "你好，我是{home}请叫我{home}",
        "别担心，华。你以前做过这种{工作}吗？",
        "请求。我有今天年的工作经验。",
        "太好了。那么你会为我们做什么？",
        "我在这里帮助这一点",
        "太棒了。我们很忙，所以我们真的需要帮助。",
        "如果有客厅请告诉我。"
      ],
      roleplay: [
        "{a_person}在第一天见面",
        "Giới thiệu tên, cách gọi, kinh nghiệm, việc bạn sẽ làm và dùng đủ 4 mẫu câu của bài",
        "你好，欢迎！请进。那么，告诉我一些关于你自己。"
      ]
    },
    {
      title: "了解你的日常任务",
      situation: "{Person_vi} giao các công việc hằng ngày, bạn lắng nghe và nhắc lại để nhớ",
      skill: "listening",
      focus: "Nghe công việc và nhắc lại",
      goal: "Nghe danh sách 3–4 việc và nhắc lại đúng thứ tự",
      with: [
        "customers"
      ],
      words: [
        [
          "早餐",
          "zǎo cān",
          "n",
          "bữa sáng"
        ],
        [
          "清理",
          "qīng lǐ",
          "v",
          "dọn dẹp"
        ],
        [
          "洗衣",
          "xǐ yī",
          "v",
          "giặt đồ"
        ],
        [
          "植物",
          "zhí wù",
          "n",
          "cây cối"
        ],
        [
          "垃圾",
          "lā jī",
          "n",
          "rác"
        ]
      ],
      frames: [
        {
          en: "早上好。请…",
          vi: "Chào buổi sáng. Xin hãy …",
          structure: "早上好。请 + danh sách công việc",
          usage: "Câu mở đầu để giao việc. 请 + làm gì."
        },
        {
          en: "让我重复一下。首先是…然后是…",
          vi: "Để tôi nhắc lại. Đầu tiên là… Sau đó là…",
          structure: "让我重复一下。首先是 + việc1 + 然后是 + việc2",
          usage: "Dùng để nhắc lại thứ tự công việc."
        },
        {
          en: "午餐后我应该做什么？…",
          vi: "Sau bữa trưa, tôi nên làm gì?",
          structure: "午餐后我应该做什么？",
          usage: "Hỏi về công việc tiếp theo sau bữa trưa."
        },
        {
          en: "明白了。我会…在…",
          vi: "Đã hiểu. Tôi sẽ… vào…",
          structure: "明白了。我会 + công việc + 在 + thời gian",
          usage: "Xác nhận công việc sẽ làm và thời gian."
        }
      ],
      dialogue: [
        "早上好。请做早餐和清理厨房。",
        "早上好。请{home}",
        "对。然后洗衣和整理客厅。",
        "植物。让我重复一下。首先是今天然后是今天",
        "没错。孩子们在十二点吃午餐。",
        "午餐后我应该做什么？这一点",
        "浇水和倒垃圾。五点开始做晚餐。",
        "明白了。我会客厅在客厅"
      ],
      roleplay: [
        "你的{person}在解释日常任务",
        "Nghe công việc trong ngày, nhắc lại đúng thứ tự, hỏi việc tiếp theo và dùng đủ 4 mẫu câu của bài",
        "早上好。请让我告诉你一个正常的日子。每早请先做早餐。"
      ]
    },
    {
      title: "不懂时要问",
      situation: "Không hiểu rõ yêu cầu của {person_vi}, bạn hỏi lại lịch sự",
      skill: "politeness",
      focus: "Hỏi lại, nhờ nói chậm, nhờ chỉ cho xem",
      goal: "Hỏi lại lịch sự bằng 3 cách khác nhau",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "碗",
          "wǎn",
          "n",
          "bát"
        ],
        [
          "洗碗机",
          "xǐ wǎn jī",
          "n",
          "máy rửa bát"
        ],
        [
          "程序",
          "chéng xù",
          "n",
          "chương trình"
        ],
        [
          "按钮",
          "àn niǔ",
          "n",
          "nút bấm"
        ],
        [
          "折叠",
          "zhé dié",
          "v",
          "gập lại"
        ]
      ],
      frames: [
        {
          en: "抱歉，您能再说一遍吗？…",
          vi: "Xin lỗi, bạn có thể nói lại một lần nữa không? …",
          structure: "抱歉，您能再说一遍吗？ + 具体内容",
          usage: "用来请求对方重复刚才说的话。"
        },
        {
          en: "您是说…吗？",
          vi: "Ý bạn là… phải không?",
          structure: "您是说 + 具体内容 + 吗？",
          usage: "用来确认对方的意思。"
        },
        {
          en: "您能教我怎么…吗？",
          vi: "Bạn có thể chỉ cho tôi cách… không?",
          structure: "您能教我怎么 + 具体内容 + 吗？",
          usage: "用来请求对方示范或教导。"
        },
        {
          en: "所以我应该…，而不是…，对吗？",
          vi: "Vậy tôi nên… chứ không phải… đúng không?",
          structure: "所以我应该 + 具体内容 + ，而不是 + 具体内容 + ，对吗？",
          usage: "用来确认自己的理解是否正确。"
        }
      ],
      dialogue: [
        "您好。请把碗放进洗碗机，而不是水槽。",
        "抱歉，您能再说一遍吗？{home}",
        "当然可以。把碗放进洗碗机。这个机器在这里。",
        "折叠。您是说今天吗？",
        "是的，就是它。使用短程序。",
        "您能教我怎么这一点吗？",
        "当然可以。按这个小按钮，然后按大按钮。",
        "所以我应该客厅，而不是客厅，对吗？"
      ],
      roleplay: [
        "{a_person}说得很快",
        "Hỏi lại, xác nhận ý, nhờ chỉ cách làm và dùng đủ 4 mẫu câu của bài",
        "您好，能请您把湿毛巾放进烘干机，低温，然后折叠吗？"
      ]
    },
    {
      title: "在{home}找东西",
      situation: "Hỏi {person_vi} chỗ để đồ dùng trong nhà khi mới bắt đầu làm việc",
      skill: "vocabulary",
      focus: "Từ vựng phòng và đồ dùng trong nhà",
      goal: "Hỏi và nói vị trí của 4–5 đồ dùng trong nhà",
      with: [
        "customers",
        "colleagues"
      ],
      words: [
        [
          "吸尘器",
          "xī chén qì",
          "n",
          "máy hút bụi"
        ],
        [
          "清洁剂",
          "qīng jié jì",
          "n",
          "sản phẩm tẩy rửa"
        ],
        [
          "毛巾",
          "máo jīn",
          "n",
          "khăn tắm"
        ],
        [
          "抽屉",
          "chōu tì",
          "n",
          "ngăn kéo"
        ],
        [
          "洗衣房",
          "xǐ yī fáng",
          "n",
          "phòng giặt"
        ]
      ],
      frames: [
        {
          en: "请问…在哪里？",
          vi: "Xin hỏi… ở đâu?",
          structure: "请问 + đồ vật + 在哪里",
          usage: "Câu hỏi về vị trí của đồ vật trong nhà."
        },
        {
          en: "它在…还是…？",
          vi: "Nó ở… hay…?",
          structure: "它在 + địa điểm + 还是 + địa điểm",
          usage: "Hỏi về vị trí của đồ vật giữa hai địa điểm."
        },
        {
          en: "我可以用…来…吗？",
          vi: "Tôi có thể dùng… để… không?",
          structure: "我可以用 + đồ vật + 来 + mục đích + 吗？",
          usage: "Xin phép sử dụng đồ vật cho mục đích nào đó."
        },
        {
          en: "谢谢。我会在…之后把…放回去。",
          vi: "Cảm ơn. Tôi sẽ để… lại sau khi…",
          structure: "谢谢。我会在 + thời gian + 把 + đồ vật + 放回去",
          usage: "Cảm ơn và hứa sẽ để đồ vật lại sau khi sử dụng."
        }
      ],
      dialogue: [
        "您好。您有什么问题吗？",
        "请问{home}在哪里？",
        "它在洗衣房，门后面。",
        "清洁剂。吸尘器。它在今天还是今天？",
        "在水槽下。干净的毛巾在抽屉里。",
        "我可以用这一点来这一点吗？",
        "可以，它们在洗衣房的篮子里。",
        "谢谢。我会在客厅之后把客厅放回去。"
      ],
      roleplay: [
        "你的{person}带你参观{home}",
        "Hỏi chỗ để ít nhất 4 đồ dùng, xin phép dùng đồ và dùng đủ 4 mẫu câu của bài",
        "您好，这是厨房。您需要知道哪里有东西吗？"
      ]
    },
    {
      title: "谈论时间和日程",
      situation: "Hỏi và xác nhận giờ giấc sinh hoạt của gia đình với {person_vi}",
      skill: "pronunciation",
      focus: "Đọc giờ rõ ràng: half past, a quarter past",
      goal: "Hỏi và nhắc lại đúng 3–4 mốc giờ trong ngày",
      with: [
        "customers"
      ],
      words: [
        [
          "三点半",
          "sān diǎn bàn",
          "n",
          "ba giờ rưỡi"
        ],
        [
          "六点半",
          "liù diǎn bàn",
          "n",
          "sáu giờ rưỡi"
        ],
        [
          "四点",
          "sì diǎn",
          "n",
          "bốn giờ"
        ],
        [
          "八点一刻",
          "bā diǎn yī kè",
          "n",
          "tám giờ mười lăm"
        ],
        [
          "点心",
          "diǎn xīn",
          "n",
          "đồ ăn nhẹ"
        ]
      ],
      frames: [
        {
          en: "孩子们三点半到家。请问我应该…",
          vi: "Bọn trẻ về nhà lúc ba giờ rưỡi. Xin hỏi tôi nên …",
          structure: "孩子们 + 时间 + 到家。请问我应该 + 动词",
          usage: "Hỏi về thời gian cụ thể trong ngày. 请问 + động từ + thời gian."
        },
        {
          en: "晚餐六点半，没错吗？…",
          vi: "Bữa tối lúc sáu giờ rưỡi, đúng không?",
          structure: "晚餐 + 时间 + ，没错吗？",
          usage: "Xác nhận thời gian bữa ăn. Xác nhận + thời gian + ，没错吗？"
        },
        {
          en: "他们从四点到五点做作业。…",
          vi: "Chúng làm bài tập từ bốn giờ đến năm giờ.",
          structure: "他们从 + 时间 + 到 + 时间 + 做作业。",
          usage: "Nói về khoảng thời gian làm việc. 从 + thời gian + 到 + thời gian + 做 + danh từ."
        },
        {
          en: "我可以在做作业之前给他们点心吗？…",
          vi: "Tôi có thể cho chúng đồ ăn nhẹ trước khi làm bài không?",
          structure: "我可以在 + 动词 + 之前 + 给他们 + 名词 吗？",
          usage: "Hỏi về thứ tự việc làm. 我可以在 + động từ + 之前 + 给 + danh từ + 吗？"
        }
      ],
      dialogue: [
        "您好。孩子们三点半到家。",
        "孩子们三点半到家。请问我应该{home}",
        "晚餐六点半，没错吗？",
        "晚餐六点半，没错吗？今天",
        "我可以在做作业之前给他们点心吗？",
        "他们从四点到五点做作业。这一点",
        "让我写下来：睡觉时间是八点一刻。",
        "我可以在做作业之前给他们点心吗？客厅"
      ],
      roleplay: [
        "你的{person}谈论家庭时间安排",
        "Hỏi giờ làm việc, xác nhận lại các mốc giờ, hỏi thứ tự việc và dùng đủ 4 mẫu câu của bài",
        "您好，孩子们三点半到家。我应该开始晚餐吗？"
      ]
    },
    {
      title: "说出你做过的事情",
      situation: "{Person_vi} hỏi về công việc, bạn nói việc đã làm xong và việc chưa làm",
      skill: "structure",
      focus: "Hiện tại hoàn thành: I've already, I haven't yet",
      goal: "Nói 2 việc đã xong, 1 việc chưa xong và khi nào sẽ làm",
      with: [
        "customers"
      ],
      words: [
        [
          "厨房",
          "chú fáng",
          "n",
          "nhà bếp"
        ],
        [
          "洗衣事项",
          "xǐ yī",
          "n",
          "giặt"
        ],
        [
          "熨斗",
          "yùn dǒu",
          "n",
          "bàn là"
        ],
        [
          "窗户",
          "chuāng hù",
          "n",
          "cửa sổ"
        ],
        [
          "擦",
          "cā",
          "v",
          "lau chùi"
        ]
      ],
      frames: [
        {
          en: "我已经完成了…",
          vi: "Tôi đã hoàn thành …",
          structure: "我已经完成了 + danh sách công việc",
          usage: "Câu khẳng định về công việc đã hoàn thành. 我已经完成了 + công việc."
        },
        {
          en: "我还没有…",
          vi: "Tôi vẫn chưa …",
          structure: "我还没有 + danh sách công việc",
          usage: "Câu khẳng định về công việc chưa hoàn thành. 我还没有 + công việc."
        },
        {
          en: "我今天下午会…",
          vi: "Tôi sẽ … vào chiều nay",
          structure: "我今天下午会 + danh sách công việc",
          usage: "Câu dự đoán về công việc sẽ làm. 我今天下午会 + công việc."
        },
        {
          en: "你想让我…吗？",
          vi: "Bạn có muốn tôi … không?",
          structure: "你想让我 + danh sách công việc + 吗？",
          usage: "Câu hỏi đề nghị giúp đỡ. 你想让我 + công việc + 吗？"
        }
      ],
      dialogue: [
        "你好，我回来了。你今天做了什么？",
        "我已经完成了{home}",
        "很好。洗衣事项呢？",
        "擦。熨斗。厨房。我还没有今天",
        "没问题，慢慢来。",
        "我今天下午会这一点",
        "太好了，窗户看起来有点脏。",
        "你想让我客厅吗？"
      ],
      roleplay: [
        "你的{person}检查工作",
        "Nói việc đã làm, việc chưa làm, khi nào làm, đề nghị làm thêm và dùng đủ 4 mẫu câu của bài",
        "你好，我回来了。你今天做了什么？"
      ]
    },
    {
      title: "回顾：你在工作的第一天",
      situation: "Ôn tập: nhận việc, nhắc lại, hỏi lại khi chưa rõ và báo việc đã làm với {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 1",
      goal: "Nhận việc, hỏi lại khi chưa rõ và báo việc đã làm xong",
      with: [
        "customers"
      ],
      words: [
        [
          "卫生间",
          "wèi shēng jiān",
          "n",
          "nhà vệ sinh"
        ],
        [
          "水果",
          "shuǐ guǒ",
          "n",
          "trái cây"
        ],
        [
          "市场",
          "shì chǎng",
          "n",
          "chợ"
        ],
        [
          "阳台",
          "yáng tái",
          "n",
          "ban công"
        ],
        [
          "雨",
          "yǔ",
          "n",
          "mưa"
        ]
      ],
      frames: [
        {
          en: "让我检查。首先，清洁…然后买…",
          vi: "Để tôi kiểm tra. Đầu tiên, dọn dẹp … sau đó mua …",
          structure: "让我检查。首先，清洁 + địa điểm + 然后买 + đồ vật",
          usage: "Câu dùng để phân chia công việc theo thứ tự."
        },
        {
          en: "抱歉，你是说…还是…？",
          vi: "Xin lỗi, bạn có ý nói … hay …?",
          structure: "抱歉，你是说 + lựa chọn 1 + 还是 + lựa chọn 2",
          usage: "Câu dùng để làm rõ thông tin."
        },
        {
          en: "我已经完成…，但是我还没有…",
          vi: "Tôi đã hoàn thành …, nhưng tôi vẫn chưa …",
          structure: "我已经完成 + công việc + ，但是我还没有 + công việc",
          usage: "Câu dùng để báo cáo tình trạng công việc."
        },
        {
          en: "我会在…之前…",
          vi: "Tôi sẽ … trước khi …",
          structure: "我会在 + thời gian + 之前 + công việc",
          usage: "Câu dùng để hứa hẹn hoàn thành công việc trước một thời điểm."
        }
      ],
      dialogue: [
        "今天请清洁卫生间和买一些水果。",
        "让我检查。首先，清洁{home}然后买{home}",
        "好的。请从市场买小的。",
        "抱歉，你是说今天还是今天？",
        "小苹果，谢谢。你有没有扫阳台？",
        "我已经完成这一点，但是我还没有这一点",
        "好的。请在雨之前完成。",
        "我会在客厅之前客厅"
      ],
      roleplay: [
        "你的{person}给今天的任务",
        "Nhắc lại việc, hỏi lại chỗ chưa rõ, báo việc đã xong và dùng đủ 4 mẫu câu của bài",
        "早上好！我今天有几件事情给你。首先，清洁卫生间，然后买一些水果。"
      ]
    },
    {
      title: "遵循清洁要求",
      situation: "Hỏi {person_vi} về cách dọn dẹp họ muốn và các lưu ý đặc biệt",
      skill: "listening",
      focus: "Hỏi mong muốn và lưu ý của chủ nhà",
      goal: "Hỏi 2–3 câu về cách dọn dẹp và ghi nhớ lưu ý",
      with: [
        "customers"
      ],
      words: [
        [
          "干净",
          "gān jìng",
          "adj",
          "sạch sẽ"
        ],
        [
          "注意",
          "zhù yì",
          "v",
          "chú ý"
        ],
        [
          "喷雾",
          "pēn wù",
          "n",
          "bình xịt"
        ],
        [
          "每周",
          "měi zhōu",
          "phr",
          "mỗi tuần"
        ],
        [
          "小心",
          "xiǎo xīn",
          "v",
          "cẩn thận"
        ]
      ],
      frames: [
        {
          en: "请问，您希望我每天…",
          vi: "Xin hỏi, bạn muốn tôi … mỗi ngày?",
          structure: "请问，您希望我 + 动词 + 每天",
          usage: "用于询问对方的清洁需求。希望 + 动词 + 每天。"
        },
        {
          en: "我应该用这个喷雾吗？…",
          vi: "Tôi có nên dùng bình xịt này không?",
          structure: "我应该用 + 物品 + 吗？",
          usage: "用于询问使用清洁工具的合适性。应该用 + 名词 + 吗？"
        },
        {
          en: "您多久需要…？",
          vi: "Bạn cần … bao lâu một lần?",
          structure: "您多久需要 + 动词 + ？",
          usage: "用于询问清洁频率。多久需要 + 动词 + ？"
        },
        {
          en: "我会小心处理…",
          vi: "Tôi sẽ cẩn thận xử lý …",
          structure: "我会小心处理 + 名词",
          usage: "用于承诺小心处理某物。会小心处理 + 名词。"
        }
      ],
      dialogue: [
        "您好。请问，您希望我每天保持客厅干净吗？",
        "请问，您希望我每天{home}",
        "好的。我应该用这个喷雾吗？",
        "每周。注意。我应该用这个喷雾吗？今天",
        "我明白了。您多久需要清洁沙发？",
        "您多久需要这一点？",
        "别担心。我会小心处理花瓶。",
        "我会小心处理客厅"
      ],
      roleplay: [
        "{a_person}询问清洁要求",
        "Hỏi cách dọn dẹp, tần suất, cách dùng hóa chất, hứa cẩn thận và dùng đủ 4 mẫu câu của bài",
        "您好，我对清洁有一些特别的要求。让我来解释一下。"
      ]
    },
    {
      title: "照顾洗衣",
      situation: "Trao đổi với {person_vi} về cách giặt, phơi và ủi quần áo",
      skill: "vocabulary",
      focus: "Từ vựng giặt ủi",
      goal: "Hỏi và xác nhận cách giặt, phơi, ủi từng loại quần áo",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "丝绸",
          "sī chóu",
          "n",
          "lụa"
        ],
        [
          "冷水",
          "lěng shuǐ",
          "n",
          "nước lạnh"
        ],
        [
          "缩小",
          "suō xiǎo",
          "v",
          "co lại"
        ],
        [
          "晾干",
          "liàng gān",
          "v",
          "phơi khô"
        ],
        [
          "熨斗说明",
          "yùn dǒu",
          "n",
          "bàn là"
        ]
      ],
      frames: [
        {
          en: "请问我应该用…洗这件衣服吗？",
          vi: "Xin hỏi tôi có nên dùng … giặt chiếc áo này không?",
          structure: "请问我应该用 + phương pháp + 洗 + 物品 + 吗？",
          usage: "Câu hỏi về phương pháp giặt đồ."
        },
        {
          en: "我可以把…放进烘干机吗？",
          vi: "Tôi có thể cho … vào máy sấy không?",
          structure: "我可以把 + 物品 + 放进 + 设备 + 吗？",
          usage: "Câu hỏi về việc sử dụng máy móc."
        },
        {
          en: "我会…然后…",
          vi: "Tôi sẽ … rồi …",
          structure: "我会 + hành động1 + 然后 + hành động2",
          usage: "Câu diễn tả kế hoạch thực hiện các hành động."
        },
        {
          en: "我应该把它晾在哪里？…",
          vi: "Tôi nên phơi nó ở đâu?",
          structure: "我应该把 + 物品 + 晾在 + 地点 + 吗？",
          usage: "Câu hỏi về địa điểm phơi đồ."
        }
      ],
      dialogue: [
        "您好。这是我的丝绸衬衫。请小心。",
        "请问我应该用{home}洗这件衣服吗？",
        "是的，请用冷水。热水会让它缩小。",
        "我可以把今天放进烘干机吗？",
        "不行，绝对不可以。请把它晾干。",
        "我会这一点然后这一点",
        "好的。我的工作衬衫需要熨斗说明。",
        "我应该把它晾在哪里？客厅"
      ],
      roleplay: [
        "{a_person}给你特别的洗衣服建议",
        "Hỏi cách giặt, sấy, phơi, ủi từng loại quần áo và dùng đủ 4 mẫu câu của bài",
        "这是本周的洗衣。这里面有些特别的，比如这件丝绸衬衫。"
      ]
    },
    {
      title: "计划餐食和购物",
      situation: "Hỏi {person_vi} muốn ăn gì và báo những thứ cần mua",
      skill: "fluency",
      focus: "Hỏi món ăn, nói những thứ cần mua",
      goal: "Hỏi món ăn mong muốn và báo 3 thứ cần mua",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "洋葱",
          "yáng cōng",
          "n",
          "hành tây"
        ],
        [
          "鸡肉",
          "jī ròu",
          "n",
          "thịt gà"
        ],
        [
          "鱼",
          "yú",
          "n",
          "cá"
        ],
        [
          "米饭",
          "mǐ fàn",
          "n",
          "cơm"
        ],
        [
          "牛奶",
          "niú nǎi",
          "n",
          "sữa bò"
        ]
      ],
      frames: [
        {
          en: "你想吃什么…？",
          vi: "Bạn muốn ăn gì…?",
          structure: "你想吃什么 + 食物",
          usage: "用来询问别人想吃的食物。想吃 + 什么 + 食物。"
        },
        {
          en: "我们没有…了。我们需要…",
          vi: "Chúng ta đã hết… Chúng ta cần…",
          structure: "我们没有 + 食物 + 了。我们需要 + 食物",
          usage: "用来告诉别人缺少的食物。没有 + 食物 + 了。需要 + 食物。"
        },
        {
          en: "明天吃…和…怎么样？",
          vi: "Ngày mai ăn… với… thì sao?",
          structure: "明天吃 + 食物 + 和 + 食物 + 怎么样？",
          usage: "用来提议明天的食物。吃 + 食物 + 和 + 食物 + 怎么样？"
        },
        {
          en: "我会把…加到购物清单上。",
          vi: "Tôi sẽ thêm… vào danh sách mua sắm.",
          structure: "我会把 + 食物 + 加到 + 购物清单 + 上。",
          usage: "用来确认添加的食物。加到 + 购物清单 + 上。"
        }
      ],
      dialogue: [
        "你今晚能做饭吗？",
        "你想吃什么{home}？",
        "吃点清淡的。也许鸡肉汤？",
        "牛奶。米饭。鱼。洋葱。我们没有今天了。我们需要今天",
        "好的。请今天下午买它们。",
        "明天吃这一点和这一点怎么样？",
        "听起来不错。我们还需要鸡肉。",
        "我会把客厅加到购物清单上。"
      ],
      roleplay: [
        "你的{person}计划晚餐",
        "Hỏi món ăn, báo đồ đã hết, gợi ý món cho ngày mai và dùng đủ 4 mẫu câu của bài",
        "让我们想想今晚的晚餐。有什么想法吗？"
      ]
    },
    {
      title: "遵循孩子的日常",
      situation: "Hỏi {person_vi} về nếp sinh hoạt của trẻ: ngủ trưa, ăn vặt, xem TV",
      skill: "structure",
      focus: "Hỏi về thói quen và quy định với trẻ",
      goal: "Hỏi và xác nhận 3 quy định về sinh hoạt của trẻ",
      with: [
        "customers"
      ],
      words: [
        [
          "午睡",
          "wǔ shuì",
          "n",
          "giấc ngủ trưa"
        ],
        [
          "水果说明",
          "shuǐ guǒ",
          "n",
          "trái cây"
        ],
        [
          "甜食",
          "tián shí",
          "n",
          "đồ ngọt"
        ],
        [
          "动画片",
          "dòng huà piàn",
          "n",
          "phim hoạt hình"
        ],
        [
          "哭",
          "kū",
          "v",
          "khóc"
        ]
      ],
      frames: [
        {
          en: "让我告诉你关于…的日常。",
          vi: "Để tôi kể cho bạn về … hàng ngày.",
          structure: "让我告诉你关于 + {person} + 的日常。",
          usage: "用来介绍某人的日常生活。"
        },
        {
          en: "她的午睡时间是…?",
          vi: "Giấc ngủ trưa của cô ấy là lúc nào…?",
          structure: "她的午睡时间是 + {time} + ?",
          usage: "用来询问 giấc ngủ trưa của trẻ."
        },
        {
          en: "她可以吃…吗?",
          vi: "Cô ấy có thể ăn… không?",
          structure: "她可以吃 + {food} + 吗?",
          usage: "用来询问 trẻ có thể ăn gì."
        },
        {
          en: "她每天可以看…吗?",
          vi: "Cô ấy có thể xem… mỗi ngày không?",
          structure: "她每天可以看 + {show} + 吗?",
          usage: "用来询问 trẻ có thể xem gì mỗi ngày."
        }
      ],
      dialogue: [
        "您好。让我告诉你关于Mia的日常。",
        "让我告诉你关于{home}的日常。",
        "从一点到三点。之后，她吃一些水果说明。",
        "哭。动画片。甜食。她的午睡时间是今天?",
        "不可以，只有水果说明或牛奶。",
        "她可以吃这一点吗?",
        "一个小时，洗澡后可以看。",
        "她每天可以看客厅吗?"
      ],
      roleplay: [
        "{a_person}在询问孩子的日常",
        "Hỏi giờ ngủ, đồ ăn, thời gian xem TV, cách xử lý khi bé khóc và dùng đủ 4 mẫu câu của bài",
        "您好，您有关于Mia的日常生活的问题吗？"
      ]
    },
    {
      title: "和孩子友好交谈",
      situation: "Nói chuyện, nhắc nhở và khen một bé trong nhà bằng câu ngắn, vui vẻ",
      skill: "pronunciation",
      focus: "Ngữ điệu vui vẻ, câu ngắn với trẻ",
      goal: "Nhắc bé làm 2 việc và khen bé bằng ngữ điệu thân thiện",
      with: [
        "partners"
      ],
      words: [
        [
          "刷牙",
          "shuā yá",
          "v",
          "đánh răng"
        ],
        [
          "玩具",
          "wán jù",
          "n",
          "đồ chơi"
        ],
        [
          "块",
          "kuài",
          "n",
          "khối"
        ],
        [
          "箱子",
          "xiāng zi",
          "n",
          "hộp"
        ],
        [
          "一起",
          "yī qǐ",
          "adv",
          "cùng nhau"
        ]
      ],
      frames: [
        {
          en: "该去…了，亲爱的。",
          vi: "Đã đến lúc… rồi, con yêu.",
          structure: "该去 + địa điểm + 了，亲爱的。",
          usage: "Dùng để nhắc nhở trẻ em về thời gian."
        },
        {
          en: "再给我一分钟…",
          vi: "Cho tôi thêm một phút nữa…",
          structure: "再给我 + 一分钟 + …",
          usage: "Dùng để yêu cầu thêm thời gian."
        },
        {
          en: "你能帮我把…放进箱子吗？",
          vi: "Con có thể giúp mẹ bỏ… vào hộp không?",
          structure: "你能帮我把 + đồ vật + 放进 + 箱子 + 吗？",
          usage: "Dùng để nhờ trẻ em giúp đỡ."
        },
        {
          en: "做得好！现在我们一起…",
          vi: "Làm tốt lắm! Bây giờ chúng ta cùng…",
          structure: "做得好！现在我们一起 + 动作。",
          usage: "Dùng để khen ngợi trẻ em và khuyến khích hành động tiếp theo."
        }
      ],
      dialogue: [
        "我不想去睡觉！",
        "该去{home}了，亲爱的。",
        "再给我一分钟…",
        "块。刷牙。再给我一分钟今天",
        "可是玩具太多了！",
        "你能帮我把这一点放进箱子吗？",
        "好的。看，我完成了！",
        "做得好！现在我们一起客厅"
      ],
      roleplay: [
        "五岁的{a_person}在家里",
        "Nhắc bé đi ngủ, cất đồ chơi, khen bé và dùng đủ 4 mẫu câu của bài",
        "不！我想再玩！我不累！"
      ]
    },
    {
      title: "帮助老人",
      situation: "Chăm sóc một người cao tuổi trong gia đình: hỏi han, giúp ngồi dậy, mời đồ uống",
      skill: "politeness",
      focus: "Hỏi han nhẹ nhàng, đề nghị giúp trước khi làm",
      goal: "Hỏi cảm giác, đề nghị giúp và mời đồ uống lịch sự",
      with: [
        "partners"
      ],
      words: [
        [
          "膝盖",
          "xī gài",
          "n",
          "đầu gối"
        ],
        [
          "舒服",
          "shū fu",
          "adj",
          "thoải mái"
        ],
        [
          "茶",
          "chá",
          "n",
          "trà"
        ],
        [
          "水",
          "shuǐ",
          "n",
          "nước"
        ],
        [
          "糖",
          "táng",
          "n",
          "đường"
        ]
      ],
      frames: [
        {
          en: "早上好。我能帮您…",
          vi: "Chào buổi sáng. Tôi có thể giúp bạn …",
          structure: "早上好。我能帮您 + 动作",
          usage: "用来询问是否需要帮助。能 + 动作 + 吗？"
        },
        {
          en: "您对这个枕头感觉舒服吗？…",
          vi: "Bạn có cảm thấy thoải mái với cái gối này không?",
          structure: "您对 + 事物 + 感觉 + 形容词",
          usage: "用来询问对某事物的感受。感觉 + 形容词 + 吗？"
        },
        {
          en: "您想要一些…吗？",
          vi: "Bạn có muốn một chút … không?",
          structure: "您想要 + 物品 + 吗？",
          usage: "用来提供选择。想要 + 物品 + 吗？"
        },
        {
          en: "如果您需要任何帮助，请叫我。…",
          vi: "Nếu bạn cần bất kỳ sự giúp đỡ nào, hãy gọi tôi.",
          structure: "如果 + 事物 + 请 + 动作",
          usage: "用来提供帮助的承诺。请 + 动作 + 如果 + 事物。"
        }
      ],
      dialogue: [
        "您好。哦，我的膝盖今天很痛。",
        "早上好。我能帮您{home}",
        "谢谢，亲爱的。这样好多了。",
        "水。您对这个枕头感觉舒服吗？今天",
        "是的，舒服多了。我有点渴。",
        "您想要一些这一点吗？",
        "茶，谢谢。加一点糖。",
        "如果您需要任何帮助，请叫我。客厅"
      ],
      roleplay: [
        "照顾老人的{a_person}",
        "Hỏi han, giúp ngồi dậy, mời đồ uống lịch sự và dùng đủ 4 mẫu câu của bài",
        "哦，亲爱的，我今早睡得不好。我的背很痛。"
      ]
    },
    {
      title: "回顾：日常护理",
      situation: "Ôn tập: hỏi rõ yêu cầu về nấu ăn, giặt đồ và chăm sóc trẻ từ {person_vi}",
      skill: "fluency",
      focus: "Nối các mẫu câu tuần 2",
      goal: "Hỏi rõ yêu cầu về bữa ăn, giặt đồ và sinh hoạt của trẻ",
      with: [
        "customers"
      ],
      words: [
        [
          "晚餐",
          "wǎn cān",
          "n",
          "bữa tối"
        ],
        [
          "新",
          "xīn",
          "adj",
          "mới"
        ],
        [
          "洗",
          "xǐ",
          "v",
          "giặt"
        ],
        [
          "孩子",
          "hái zi",
          "n",
          "trẻ con"
        ],
        [
          "果",
          "guǒ",
          "n",
          "trái cây"
        ]
      ],
      frames: [
        {
          en: "你想让我在…之前做…吗？",
          vi: "Bạn muốn tôi làm… trước khi…?",
          structure: "你想让我在 + thời gian + 做 + việc",
          usage: "Hỏi về yêu cầu làm việc trước một thời điểm nào đó."
        },
        {
          en: "可以在…里洗…吗？",
          vi: "Có thể giặt… trong… không?",
          structure: "可以在 + địa điểm + 洗 + đồ",
          usage: "Hỏi về việc giặt đồ ở một nơi cụ thể."
        },
        {
          en: "孩子们可以在…之后…吗？",
          vi: "Trẻ con có thể… sau khi… không?",
          structure: "孩子们可以在 + thời gian + 之后 + việc",
          usage: "Hỏi về hoạt động của trẻ con sau một sự kiện."
        },
        {
          en: "别担心。我会…",
          vi: "Đừng lo lắng. Tôi sẽ…",
          structure: "别担心。我会 + việc",
          usage: "Trấn an người khác về việc mình sẽ làm."
        }
      ],
      dialogue: [
        "我下午要出去。{person}能照顾{home}吗？",
        "你想让我在{home}之前做{home}吗？",
        "是的，麻烦你洗我的新毛衣。",
        "晚餐。可以在今天里洗今天吗？",
        "不，可以用冷水手洗。孩子们可以在花园里玩。",
        "孩子们可以在这一点之后这一点吗？",
        "可以，吃一些水果就好。我七点回来。",
        "别担心。我会客厅"
      ],
      roleplay: [
        "你的{person}下午要出门",
        "Hỏi rõ việc nấu ăn, giặt đồ, chăm sóc trẻ, trấn an chủ nhà và dùng đủ 4 mẫu câu của bài",
        "我需要出去几个小时。{person}能照顾这里的事情吗？"
      ]
    },
    {
      title: "报告你的一天",
      situation: "Cuối ngày, bạn báo cáo cho {person_vi} những việc đã làm và tình hình trong nhà",
      skill: "structure",
      focus: "Thì quá khứ đơn, báo cáo theo thứ tự",
      goal: "Báo cáo 3–4 việc trong ngày và 1 điều cần lưu ý",
      with: [
        "customers"
      ],
      words: [
        [
          "打扫",
          "dǎ sǎo",
          "v",
          "dọn dẹp"
        ],
        [
          "午餐",
          "wǔ cān",
          "n",
          "bữa trưa"
        ],
        [
          "安静",
          "ān jìng",
          "adj",
          "yên tĩnh"
        ],
        [
          "注意事项",
          "zhù yì",
          "n",
          "lưu ý"
        ],
        [
          "明天",
          "míng tiān",
          "n",
          "ngày mai"
        ]
      ],
      frames: [
        {
          en: "今天过得很好。我…",
          vi: "Hôm nay mọi thứ diễn ra tốt. Tôi …",
          structure: "今天过得很好。我 + 动作",
          usage: "Câu báo cáo tình hình ngày hôm nay. 我 + 动作 + 其他事情."
        },
        {
          en: "孩子们吃了…并睡了…",
          vi: "Trẻ con đã ăn… và ngủ…",
          structure: "孩子们吃了 + 食物 + 并睡了 + 时间",
          usage: "Báo cáo về bữa ăn và giấc ngủ của trẻ. 吃了 + 食物 + 并 + 睡了 + 时间."
        },
        {
          en: "他们有点…因为…",
          vi: "Chúng hơi… vì…",
          structure: "他们有点 + 形容词 + 因为 + 原因",
          usage: "Báo cáo về tình trạng của trẻ. 有点 + 形容词 + 因为 + 原因."
        },
        {
          en: "一件事：…",
          vi: "Một điều: …",
          structure: "一件事： + 事情",
          usage: "Nêu ra một lưu ý quan trọng. 一件事： + 事情."
        }
      ],
      dialogue: [
        "您好。我回来了。今天过得怎么样？",
        "今天过得很好。我{home}",
        "太好了。孩子们怎么样？",
        "明天。注意事项。安静。午餐。打扫。孩子们吃了今天并睡了今天",
        "真棒。他们乖吗？",
        "他们有点这一点因为这一点",
        "我明白了。还有其他事情吗？",
        "一件事：客厅"
      ],
      roleplay: [
        "你的{person}晚上回家",
        "Báo cáo việc đã làm, chuyện ăn ngủ của trẻ, một lưu ý và dùng đủ 4 mẫu câu của bài",
        "您好！我回来了。今天一切都好吗？"
      ]
    },
    {
      title: "报告{home}中的问题",
      situation: "Có đồ bị hỏng hoặc bạn lỡ làm vỡ đồ, bạn báo cho {person_vi} trung thực",
      skill: "reflex",
      focus: "Nhận lỗi, mô tả vấn đề, đề xuất",
      goal: "Báo vấn đề trung thực và đề xuất cách giải quyết",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "漏水",
          "lòu shuǐ",
          "n",
          "rò rỉ nước"
        ],
        [
          "机器",
          "jī qì",
          "n",
          "máy móc"
        ],
        [
          "玻璃",
          "bō li",
          "n",
          "kính"
        ],
        [
          "地板",
          "dì bǎn",
          "n",
          "sàn nhà"
        ],
        [
          "修理",
          "xiū lǐ",
          "v",
          "sửa chữa"
        ]
      ],
      frames: [
        {
          en: "对不起，我在…打破了…",
          vi: "Xin lỗi, tôi đã làm vỡ…",
          structure: "对不起，我在 + 地点 + 打破了 + 物品",
          usage: "Câu xin lỗi khi thông báo về sự cố. 对不起 + 我在 + địa điểm + 打破了 + đồ vật."
        },
        {
          en: "我觉得…有问题。",
          vi: "Tôi nghĩ… có vấn đề.",
          structure: "我觉得 + 物品 + 有问题",
          usage: "Câu diễn tả cảm nhận về vấn đề. 我觉得 + đồ vật + 有问题."
        },
        {
          en: "我已经清理了…",
          vi: "Tôi đã dọn dẹp…",
          structure: "我已经清理了 + 地点",
          usage: "Câu thông báo về việc đã dọn dẹp. 我已经清理了 + địa điểm."
        },
        {
          en: "我应该叫人来修理吗？…",
          vi: "Tôi có nên gọi ai đến sửa không?",
          structure: "我应该叫人来 + 动词",
          usage: "Câu hỏi về việc gọi người sửa chữa. 我应该叫人来 + động từ."
        }
      ],
      dialogue: [
        "你好。你看起来很担心。",
        "对不起，我在{home}打破了{home}",
        "没关系。你受伤了吗？",
        "地板。玻璃。机器。漏水。我觉得今天有问题。",
        "哦，不。它有什么问题？",
        "我已经清理了这一点",
        "那可不好。",
        "我应该叫人来修理吗？客厅"
      ],
      roleplay: [
        "你的{person}听到问题",
        "Báo đồ bị vỡ, máy bị hỏng, đoán nguyên nhân, đề xuất cách sửa và dùng đủ 4 mẫu câu của bài",
        "你好，你打电话给我？听起来很担心。有什么问题吗？"
      ]
    },
    {
      title: "请假",
      situation: "Xin {person_vi} cho nghỉ một ngày và đề xuất làm bù",
      skill: "politeness",
      focus: "Xin phép lịch sự, nêu lý do, đề xuất bù",
      goal: "Xin nghỉ, nêu lý do và đề xuất cách sắp xếp",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "病",
          "bìng",
          "n",
          "bệnh"
        ],
        [
          "医生",
          "yī shēng",
          "n",
          "bác sĩ"
        ],
        [
          "忙",
          "máng",
          "adj",
          "bận"
        ],
        [
          "补偿",
          "bǔ cháng",
          "v",
          "bù đắp"
        ],
        [
          "食物",
          "shí wù",
          "n",
          "thức ăn"
        ]
      ],
      frames: [
        {
          en: "我可以请…休息一天吗？",
          vi: "Tôi có thể xin nghỉ… một ngày không?",
          structure: "我可以请 + thời gian + 休息一天吗？",
          usage: "用来请求休息一天的句型。请 + nghỉ + 一天."
        },
        {
          en: "我需要…因为…",
          vi: "Tôi cần… vì…",
          structure: "我需要 + lý do + 因为 + 解释",
          usage: "用来说明请假的理由。需要 + lý do + 因为 + giải thích."
        },
        {
          en: "我可以在…补偿吗？",
          vi: "Tôi có thể bù vào… không?",
          structure: "我可以在 + thời gian + 补偿吗？",
          usage: "用来提议补偿的时间。可以 + bù + vào + thời gian."
        },
        {
          en: "如果可以的话，我想在…做额外的…",
          vi: "Nếu được, tôi muốn làm thêm… vào…",
          structure: "如果可以的话，我想在 + thời gian + 做额外的 + công việc",
          usage: "用来提议额外工作的句型。如果可以的话，我想 + làm thêm + vào + thời gian."
        }
      ],
      dialogue: [
        "你好！你需要什么吗？",
        "我可以请{home}休息一天吗？",
        "哦，一切还好吗？",
        "食物。医生。病。我需要今天因为今天",
        "我很抱歉听到这个。周五对我们来说很忙。",
        "我可以在这一点补偿吗？",
        "嗯，星期天可以。",
        "如果可以的话，我想在客厅做额外的客厅"
      ],
      roleplay: [
        "你的{person}有一个忙碌的星期",
        "Xin nghỉ, nêu lý do, đề xuất làm bù và dùng đủ 4 mẫu câu của bài",
        "你好！你想问我什么？"
      ]
    },
    {
      title: "报告健康和药物",
      situation: "Trao đổi với {person_vi} về sức khỏe và giờ uống thuốc của người trong nhà",
      skill: "vocabulary",
      focus: "Từ vựng sức khỏe và thuốc",
      goal: "Báo triệu chứng, nhiệt độ, giờ uống thuốc và hỏi hướng dẫn",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "咳嗽",
          "ké sòu",
          "n",
          "ho"
        ],
        [
          "发烧",
          "fā shāo",
          "n",
          "sốt"
        ],
        [
          "温度",
          "wēn dù",
          "n",
          "nhiệt độ"
        ],
        [
          "药",
          "yào",
          "n",
          "thuốc"
        ],
        [
          "医生说明",
          "yī shēng",
          "n",
          "bác sĩ"
        ]
      ],
      frames: [
        {
          en: "她有一个…和一点…",
          vi: "Cô ấy có một … và một chút …",
          structure: "她有一个 + triệu chứng + 和一点 + triệu chứng",
          usage: "Câu mô tả triệu chứng sức khỏe của một người."
        },
        {
          en: "她的温度是…",
          vi: "Nhiệt độ của cô ấy là …",
          structure: "她的温度是 + số + 度",
          usage: "Câu hỏi về nhiệt độ của một người."
        },
        {
          en: "她在…吃药。",
          vi: "Cô ấy đã uống thuốc vào lúc …",
          structure: "她在 + thời gian + 吃药",
          usage: "Câu hỏi về thời gian uống thuốc."
        },
        {
          en: "我应该在晚餐后给她下一剂…吗？",
          vi: "Tôi có nên cho cô ấy liều tiếp theo sau bữa tối … không?",
          structure: "我应该在 + thời gian + 给她 + thuốc + 吗？",
          usage: "Câu hỏi về liều thuốc tiếp theo."
        }
      ],
      dialogue: [
        "今天奶奶怎么样？",
        "她有一个{home}和一点{home}",
        "哦，不。她的温度是多少？",
        "发烧。咳嗽。她的温度是今天",
        "她吃药了吗？",
        "她在这一点吃药。",
        "好吧。医生说明说一天两次。",
        "我应该在晚餐后给她下一剂客厅吗？"
      ],
      roleplay: [
        "{a_person}询问家里生病的成员",
        "Báo triệu chứng, nhiệt độ, giờ uống thuốc, hỏi liều tiếp theo và dùng đủ 4 mẫu câu của bài",
        "我收到了你的消息。今天奶奶怎么样？"
      ]
    },
    {
      title: "与代理经理交谈",
      situation: "Trao đổi với {person_vi} về công việc ở nhà chủ và một khó khăn bạn gặp",
      skill: "listening",
      focus: "Nêu khó khăn rõ ràng, nhẹ nhàng",
      goal: "Kể tình hình công việc, nêu một khó khăn và nhờ hỗ trợ",
      with: [
        "managers"
      ],
      words: [
        [
          "家庭",
          "jiā tíng",
          "n",
          "gia đình"
        ],
        [
          "时间",
          "shí jiān",
          "n",
          "thời gian"
        ],
        [
          "休息",
          "xiū xí",
          "v",
          "nghỉ ngơi"
        ],
        [
          "合同",
          "hé tong",
          "n",
          "hợp đồng"
        ],
        [
          "支持",
          "zhī chí",
          "v",
          "hỗ trợ"
        ]
      ],
      frames: [
        {
          en: "一般来说，我的{job}还不错，但…",
          vi: "Nói chung, công việc của tôi khá tốt, nhưng …",
          structure: "一般来说，我的 + 工作 + 还不错，但 …",
          usage: "用来描述工作情况，后面跟着问题或困难。"
        },
        {
          en: "问题是我的工作时间…",
          vi: "Vấn đề là thời gian làm việc của tôi …",
          structure: "问题是 + 我的 + 工作时间 + …",
          usage: "用来引入具体问题。"
        },
        {
          en: "我很难休息，因为我早上六点开始工作。…",
          vi: "Tôi rất khó nghỉ ngơi vì tôi bắt đầu làm việc lúc sáu giờ sáng.",
          structure: "我很难 + 休息 + 因为 + 我 + 早上 + 六点 + 开始 + 工作。",
          usage: "用来解释困难的原因。"
        },
        {
          en: "你能帮我谈谈我的工作时间吗？…",
          vi: "Bạn có thể giúp tôi nói về thời gian làm việc của tôi không?",
          structure: "你能 + 帮我 + 谈谈 + 我的 + 工作时间 + 吗？",
          usage: "用来请求帮助。"
        }
      ],
      dialogue: [
        "你好！你的新{job}怎么样？",
        "一般来说，我的{job}还不错，但{home}",
        "家庭对我很好。有什么问题吗？",
        "支持。合同。问题是我的工作时间今天",
        "我常常工作到晚上十点。",
        "我很难休息，因为我早上六点开始工作。这一点",
        "是的。我很难休息，因为我早上六点开始工作。",
        "你能帮我谈谈我的工作时间吗？客厅"
      ],
      roleplay: [
        "你的{person}在月度电话中",
        "Kể tình hình, nêu một khó khăn, giải thích ảnh hưởng, nhờ hỗ trợ và dùng đủ 4 mẫu câu của bài",
        "你好，我是你的代理。你和家庭一切都好吗？"
      ]
    },
    {
      title: "与同事分享家务",
      situation: "Chia việc nhà với {person_vi} cùng làm trong một gia đình",
      skill: "fluency",
      focus: "Đề xuất chia việc và thống nhất",
      goal: "Chia việc nhà công bằng và thống nhất thời gian xong",
      with: [
        "colleagues"
      ],
      words: [
        [
          "分配",
          "fēn pèi",
          "v",
          "phân công"
        ],
        [
          "拖地",
          "tuō dì",
          "v",
          "lau sàn"
        ],
        [
          "窗户事项",
          "chuāng hù",
          "n",
          "cửa sổ"
        ],
        [
          "公平",
          "gōng píng",
          "adj",
          "công bằng"
        ],
        [
          "一起说明",
          "yī qǐ",
          "phr",
          "cùng nhau"
        ]
      ],
      frames: [
        {
          en: "今天有很多事情要做。我们应该如何分配…",
          vi: "Hôm nay có nhiều việc phải làm. Chúng ta nên phân công …",
          structure: "今天有很多事情要做。我们应该如何分配 + công việc",
          usage: "Câu hỏi về cách phân công công việc."
        },
        {
          en: "我们可以交换吗？我来…，你来…",
          vi: "Chúng ta có thể đổi việc không? Tôi sẽ …, bạn sẽ …",
          structure: "我们可以交换吗？我来 + công việc, 你来 + công việc",
          usage: "Đề xuất đổi việc với đồng nghiệp."
        },
        {
          en: "那样公平。关于…呢？",
          vi: "Như vậy thì công bằng. Còn về … thì sao?",
          structure: "那样公平。关于 + công việc + 呢？",
          usage: "Nêu ý kiến về sự công bằng trong phân công."
        },
        {
          en: "我们可以一起说明在午餐后…",
          vi: "Chúng ta có thể cùng nhau … sau bữa trưa.",
          structure: "我们可以一起说明在午餐后 + công việc",
          usage: "Đề xuất làm việc cùng nhau sau bữa ăn."
        }
      ],
      dialogue: [
        "今天有很多事情要做。我们应该如何分配…",
        "今天有很多事情要做。我们应该如何分配{home}",
        "好的，但我不擅长拖地。",
        "我们可以交换吗？我来今天，你来今天",
        "那样公平。关于窗户事项呢？",
        "那样公平。关于这一点呢？",
        "我们要在四点之前完成，家人要回家了。",
        "我们可以一起说明在午餐后客厅"
      ],
      roleplay: [
        "{a_person}和你一起工作",
        "Đề xuất chia việc, đổi việc nếu cần, chia việc còn lại, chốt giờ xong và dùng đủ 4 mẫu câu của bài",
        "早上好。今天有很多事情要做。我们应该如何分配工作？"
      ]
    },
    {
      title: "回顾：报告和询问",
      situation: "Ôn tập: báo cáo ngày làm việc, báo đồ bị vỡ và xin nghỉ với {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 3",
      goal: "Báo cáo ngày làm việc, báo sự cố nhỏ và xin phép nghỉ",
      with: [
        "customers"
      ],
      words: [
        [
          "卧室",
          "wò shì",
          "n",
          "phòng ngủ"
        ],
        [
          "掉",
          "diào",
          "v",
          "rơi"
        ],
        [
          "小盘子",
          "xiǎo pán zi",
          "n",
          "đĩa nhỏ"
        ],
        [
          "星期六",
          "xīng qī liù",
          "n",
          "thứ bảy"
        ],
        [
          "工作说明",
          "gōng zuò",
          "v",
          "làm việc"
        ]
      ],
      frames: [
        {
          en: "今天一切都很好。我…",
          vi: "Hôm nay mọi thứ đều ổn. Tôi …",
          structure: "今天一切都很好。我 + 动作",
          usage: "用于报告今天的工作情况，动词后面接具体动作。"
        },
        {
          en: "我很抱歉，我不小心…",
          vi: "Tôi rất xin lỗi, tôi vô tình …",
          structure: "我很抱歉，我不小心 + 动作",
          usage: "用于报告意外情况，动词后面接具体事件。"
        },
        {
          en: "能否请您让我…休息？",
          vi: "Liệu có thể cho tôi … nghỉ không?",
          structure: "能否请您让我 + 时间 + 休息",
          usage: "用于请求休息，时间可以是具体的日子或时间段。"
        },
        {
          en: "如果这样可以的话，我可以…",
          vi: "Nếu điều đó có thể, tôi có thể …",
          structure: "如果这样可以的话，我可以 + 动作",
          usage: "用于提出替代方案，动词后面接具体动作。"
        }
      ],
      dialogue: [
        "你好，我回来了。今天一切都很好。",
        "今天一切都很好。我{home}",
        "谢谢。还有其他事情吗？",
        "工作说明。小盘子。掉。卧室。我很抱歉，我不小心今天",
        "没关系，意外总是会发生。",
        "能否请您让我这一点休息？",
        "星期六早上？让我想想。",
        "如果这样可以的话，我可以客厅"
      ],
      roleplay: [
        "你的{person}在一天结束时",
        "Báo cáo ngày, báo đồ bị vỡ, xin nghỉ một buổi, đề xuất làm bù và dùng đủ 4 mẫu câu của bài",
        "你好！我回来了。今天过得怎么样？"
      ]
    },
    {
      title: "确保家里每个人的安全",
      situation: "Nhắc nhở về an toàn cho trẻ và người già, báo nguy cơ cho {person_vi}",
      skill: "reflex",
      focus: "Lời cảnh báo ngắn và đề xuất an toàn",
      goal: "Cảnh báo 2 nguy cơ trong nhà và đề xuất cách phòng tránh",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "刀具",
          "dāo jù",
          "n",
          "dao"
        ],
        [
          "楼梯",
          "lóu tī",
          "n",
          "cầu thang"
        ],
        [
          "滑",
          "huá",
          "adj",
          "trơn"
        ],
        [
          "小门",
          "xiǎo mén",
          "n",
          "cửa nhỏ"
        ],
        [
          "高",
          "gāo",
          "adj",
          "cao"
        ]
      ],
      frames: [
        {
          en: "在家里要小心…",
          vi: "Cần cẩn thận ở nhà …",
          structure: "在家里要小心 + địa điểm",
          usage: "Câu nhắc nhở về an toàn tại nhà. 小心 + địa điểm."
        },
        {
          en: "我担心…",
          vi: "Tôi lo lắng về …",
          structure: "我担心 + nguy cơ",
          usage: "Câu diễn tả sự lo lắng về nguy cơ. 担心 + nguy cơ."
        },
        {
          en: "我觉得我们应该把…放在高处。",
          vi: "Tôi nghĩ chúng ta nên để … ở trên cao.",
          structure: "我觉得我们应该把 + nguy cơ + 放在高处",
          usage: "Câu đề xuất giải pháp an toàn. 应该把 + nguy cơ + 放在高处."
        },
        {
          en: "我们可以在楼梯上放一个小门吗？…",
          vi: "Chúng ta có thể đặt một cửa nhỏ ở cầu thang không?",
          structure: "我们可以在 + địa điểm + 放一个小门吗？",
          usage: "Câu hỏi về việc lắp đặt thiết bị an toàn. 在 + địa điểm + 放一个小门."
        }
      ],
      dialogue: [
        "你觉得孩子们在家里安全吗？",
        "在家里要小心{home}",
        "哦，对。还有其他危险吗？",
        "滑。刀具。我担心今天",
        "你说得对。它们非常锋利。",
        "我觉得我们应该把这一点放在高处。",
        "好主意。楼梯呢？",
        "我们可以在楼梯上放一个小门吗？客厅"
      ],
      roleplay: [
        "{a_person}没有注意到危险",
        "Cảnh báo 2–3 nguy cơ trong nhà, đề xuất cách phòng tránh và dùng đủ 4 mẫu câu của bài",
        "孩子们在厨房和浴室玩。家里安全吗？"
      ]
    },
    {
      title: "开门并留言",
      situation: "Có người giao hàng khi {person_vi} vắng nhà, bạn ký nhận và ghi lời nhắn",
      skill: "listening",
      focus: "Tiếp người ở cửa, ghi lời nhắn chính xác",
      goal: "Ký nhận hàng, hỏi tên và ghi lại lời nhắn chính xác",
      with: [
        "customers"
      ],
      words: [
        [
          "包裹",
          "bāo guǒ",
          "n",
          "gói hàng"
        ],
        [
          "签名",
          "qiān míng",
          "v",
          "ký tên"
        ],
        [
          "消息",
          "xiāo xī",
          "n",
          "tin nhắn"
        ],
        [
          "拼写",
          "pīn xiě",
          "v",
          "đánh vần"
        ],
        [
          "名字",
          "míng zì",
          "n",
          "tên"
        ]
      ],
      frames: [
        {
          en: "对不起，{person}现在不在家…",
          vi: "Xin lỗi, {person} hiện không có ở nhà …",
          structure: "对不起，+ 人名 + 现在不在家",
          usage: "用来通知来访者某人不在家。"
        },
        {
          en: "我可以为…签名吗？",
          vi: "Tôi có thể ký cho … không?",
          structure: "我可以为 + 人名 + 签名吗？",
          usage: "询问是否可以为某人签名。"
        },
        {
          en: "我可以为…留个消息吗？",
          vi: "Tôi có thể để lại một tin nhắn cho … không?",
          structure: "我可以为 + 人名 + 留个消息吗？",
          usage: "询问是否可以留消息。"
        },
        {
          en: "您能拼一下您的名字吗？…",
          vi: "Bạn có thể đánh vần tên của bạn không?",
          structure: "您能拼一下 + 名字 + 吗？",
          usage: "请求对方拼写名字。"
        }
      ],
      dialogue: [
        "您好。我有一个包裹给{person}。",
        "对不起，{person}现在不在家{home}",
        "没问题。您可以为我签名吗？",
        "拼写。我可以为今天签名吗？",
        "是的，我可以为包裹签名。请问在哪里签？",
        "我可以为这一点留个消息吗？",
        "请问您能帮我留个消息吗？我叫瑞克·陈。",
        "您能拼一下您的名字吗？客厅"
      ],
      roleplay: [
        "门口的快递员",
        "Tiếp người giao hàng, ký nhận, ghi lời nhắn, hỏi đánh vần tên và dùng đủ 4 mẫu câu của bài",
        "您好，我有一个包裹给{person}。请问他在家吗？"
      ]
    },
    {
      title: "回应反馈",
      situation: "{Person_vi} góp ý hoặc chưa hài lòng với công việc, bạn tiếp nhận và hứa sửa",
      skill: "politeness",
      focus: "Tiếp nhận góp ý bình tĩnh, hứa thay đổi",
      goal: "Xin lỗi, hỏi rõ mong muốn và nói sẽ thay đổi thế nào",
      with: [
        "customers"
      ],
      words: [
        [
          "领带",
          "lǐng dài",
          "n",
          "cổ áo"
        ],
        [
          "蒸汽",
          "zhēng qì",
          "n",
          "hơi nước"
        ],
        [
          "问题",
          "wèn tí",
          "n",
          "vấn đề"
        ],
        [
          "今日注意",
          "zhù yì",
          "v",
          "chú ý"
        ],
        [
          "保证",
          "bǎo zhèng",
          "v",
          "đảm bảo"
        ]
      ],
      frames: [
        {
          en: "对不起，我会改进…",
          vi: "Xin lỗi, tôi sẽ cải thiện …",
          structure: "对不起，我会改进 + 具体内容",
          usage: "用来表达歉意并承诺改进。"
        },
        {
          en: "谢谢你告诉我…",
          vi: "Cảm ơn bạn đã nói với tôi …",
          structure: "谢谢你告诉我 + 具体问题",
          usage: "用来感谢对方的反馈。"
        },
        {
          en: "你希望我怎么…?",
          vi: "Bạn muốn tôi làm thế nào …?",
          structure: "你希望我怎么 + 具体动作",
          usage: "用来询问对方的期望。"
        },
        {
          en: "从现在开始，我会…",
          vi: "Từ bây giờ, tôi sẽ …",
          structure: "从现在开始，我会 + 具体行动",
          usage: "用来承诺未来的改变。"
        }
      ],
      dialogue: [
        "{person}，这周的领带没有熨好。",
        "对不起，我会改进{home}",
        "领带上还有折痕。我丈夫在工作时今日注意到了。",
        "保证。问题。谢谢你告诉我今天",
        "没关系。这种事会发生。",
        "你希望我怎么这一点?",
        "先用蒸汽熨烫领带，然后再熨其他部分。",
        "从现在开始，我会客厅"
      ],
      roleplay: [
        "{a_person}对你的工作不满意",
        "Xin lỗi, cảm ơn góp ý, hỏi rõ mong muốn, hứa thay đổi và dùng đủ 4 mẫu câu của bài",
        "您好，我可以和您谈谈吗？我对厨房的清洁不满意。"
      ]
    },
    {
      title: "询问工资和休息日",
      situation: "Trao đổi lịch sự với {person_vi} về giờ làm thêm, lương và ngày nghỉ",
      skill: "fluency",
      focus: "Hỏi về quyền lợi lịch sự, rõ ràng",
      goal: "Hỏi lịch sự về giờ làm thêm, tiền làm thêm và ngày nghỉ",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "加班",
          "jiā bān",
          "n",
          "làm thêm giờ"
        ],
        [
          "工资",
          "gōng zī",
          "n",
          "tiền lương"
        ],
        [
          "休息日",
          "xiū xī rì",
          "n",
          "ngày nghỉ"
        ],
        [
          "合同说明",
          "hé tóng",
          "n",
          "hợp đồng"
        ],
        [
          "每周说明",
          "měi zhōu",
          "adv",
          "mỗi tuần"
        ]
      ],
      frames: [
        {
          en: "我们可以谈谈关于…吗？",
          vi: "Chúng ta có thể nói về … không?",
          structure: "我们可以谈谈关于 + nội dung",
          usage: "用于引入讨论话题。谈谈 + 关于 + nội dung."
        },
        {
          en: "当我工作到晚上八点之后，我能得到…吗？",
          vi: "Khi tôi làm việc sau tám giờ tối, tôi có thể nhận được … không?",
          structure: "当我工作到 + 时间 + 之后，我能得到 + 权益",
          usage: "用于询问工作后的权益。工作到 + 时间 + 之后，我能得到 + 权益."
        },
        {
          en: "请问…每小时是多少？",
          vi: "Xin hỏi … mỗi giờ là bao nhiêu?",
          structure: "请问 + 价格 + 每小时是多少",
          usage: "用于询问价格。请问 + 价格 + 每小时是多少."
        },
        {
          en: "每周说明…是我的休息日吗？",
          vi: "Mỗi tuần … có phải là ngày nghỉ của tôi không?",
          structure: "每周说明 + 星期 + 是我的休息日吗",
          usage: "用于确认休息日。每周 + 星期 + 是我的休息日吗."
        }
      ],
      dialogue: [
        "您好。我们可以谈谈关于加班吗？",
        "我们可以谈谈关于{home}吗？",
        "当我工作到晚上八点之后，我能得到加班工资吗？",
        "合同说明。当我工作到晚上八点之后，我能得到今天吗？",
        "谢谢。请问加班工资每小时是多少？",
        "请问这一点每小时是多少？",
        "太好了。每周说明星期天是我的休息日吗？",
        "每周说明客厅是我的休息日吗？"
      ],
      roleplay: [
        "与{person}讨论工作条件",
        "Hỏi lịch sự về giờ làm thêm, mức tiền, ngày nghỉ và dùng đủ 4 mẫu câu của bài",
        "您好，您说您有一些关于工作的疑问吗？"
      ]
    },
    {
      title: "为客人准备",
      situation: "{Person_vi} sắp có khách đến nhà, bạn hỏi rõ và chuẩn bị theo yêu cầu",
      skill: "structure",
      focus: "Hỏi số lượng, giờ giấc và yêu cầu đặc biệt",
      goal: "Hỏi rõ số khách, giờ đến, dị ứng và việc cần chuẩn bị",
      with: [
        "customers"
      ],
      words: [
        [
          "客人",
          "kè rén",
          "n",
          "khách"
        ],
        [
          "过敏",
          "guò mǐn",
          "adj",
          "dị ứng"
        ],
        [
          "菜单",
          "cài dān",
          "n",
          "thực đơn"
        ],
        [
          "准备",
          "zhǔn bèi",
          "v",
          "chuẩn bị"
        ],
        [
          "时间说明",
          "shí jiān",
          "n",
          "thời gian"
        ]
      ],
      frames: [
        {
          en: "我们有…的客人来。",
          vi: "Chúng tôi có … khách đến.",
          structure: "我们有 + số lượng + 的客人来。",
          usage: "Hỏi số lượng khách đến."
        },
        {
          en: "他们大约…到。",
          vi: "Họ sẽ đến khoảng …",
          structure: "他们大约 + thời gian + 到。",
          usage: "Hỏi giờ khách đến."
        },
        {
          en: "有没有人对…过敏？",
          vi: "Có ai dị ứng với … không?",
          structure: "有没有人对 + đồ ăn + 过敏？",
          usage: "Hỏi về dị ứng thực phẩm."
        },
        {
          en: "我应该在…之前准备吗？",
          vi: "Tôi có nên chuẩn bị trước … không?",
          structure: "我应该在 + thời gian + 之前准备吗？",
          usage: "Hỏi về việc chuẩn bị."
        }
      ],
      dialogue: [
        "你好。我们准备接待客人。",
        "我们有{home}的客人来。",
        "八个，包括我们。",
        "时间说明。他们大约今天到。",
        "大约七点。一个朋友对花生过敏。",
        "有没有人对这一点过敏？",
        "没有，只有花生。请准备一个简单的菜单。",
        "我应该在客厅之前准备吗？"
      ],
      roleplay: [
        "你的{person}正在准备接待客人",
        "Hỏi số khách, giờ đến, dị ứng, việc cần chuẩn bị và dùng đủ 4 mẫu câu của bài",
        "你好，我们这个周末有客人来。你能帮我准备吗？"
      ]
    },
    {
      title: "友好地对孩子说不",
      situation: "Bé trong nhà đòi làm điều không được phép, bạn từ chối nhẹ nhàng và đưa lựa chọn khác",
      skill: "reflex",
      focus: "Từ chối nhẹ nhàng, đưa lựa chọn",
      goal: "Từ chối yêu cầu của trẻ, giải thích ngắn và đưa lựa chọn khác",
      with: [
        "partners"
      ],
      words: [
        [
          "糖果",
          "táng guǒ",
          "n",
          "kẹo"
        ],
        [
          "苹果",
          "píng guǒ",
          "n",
          "táo"
        ],
        [
          "酸奶",
          "suān nǎi",
          "n",
          "sữa chua"
        ],
        [
          "晚餐说明",
          "wǎn cān",
          "n",
          "bữa tối"
        ],
        [
          "书",
          "shū",
          "n",
          "sách"
        ]
      ],
      frames: [
        {
          en: "对不起，{person}，现在不可以…",
          vi: "Xin lỗi, {person}, bây giờ không thể…",
          structure: "对不起，+ 人名 + ，现在不可以 + 事情",
          usage: "Câu từ chối nhẹ nhàng, thường dùng để từ chối yêu cầu."
        },
        {
          en: "你可以选择…",
          vi: "Bạn có thể chọn…",
          structure: "你可以选择 + 选项",
          usage: "Câu đưa ra lựa chọn khác cho trẻ."
        },
        {
          en: "如果你…，我们可以…",
          vi: "Nếu bạn… thì chúng ta có thể…",
          structure: "如果你 + 条件，+ 我们可以 + 结果",
          usage: "Câu hứa hẹn phần thưởng nhỏ nếu trẻ làm theo yêu cầu."
        },
        {
          en: "怎么样？…",
          vi: "Thế nào? …",
          structure: "怎么样？ + 选项",
          usage: "Câu hỏi để khuyến khích trẻ chọn lựa chọn khác."
        }
      ],
      dialogue: [
        "可以给我一些糖果吗？",
        "对不起，{person}，现在不可以{home}",
        "但是我饿了！",
        "书。晚餐说明。苹果。你可以选择今天",
        "嗯，酸奶。我可以看电视吗？",
        "如果你这一点，我们可以这一点",
        "这不公平！",
        "怎么样？客厅"
      ],
      roleplay: [
        "一个想要不被允许的东西的孩子",
        "Từ chối nhẹ nhàng, đưa lựa chọn khác, hứa phần thưởng nhỏ và dùng đủ 4 mẫu câu của bài",
        "请，求求你，我现在可以吃糖果吗？"
      ]
    },
    {
      title: "回顾：安全、反馈和规则",
      situation: "Ôn tập: nhận góp ý, đề xuất cách an toàn hơn và hỏi về lịch làm việc với {person_vi}",
      skill: "fluency",
      focus: "Phản xạ linh hoạt nhiều tình huống",
      goal: "Nhận góp ý, đề xuất cách an toàn và hỏi lịch sự về giờ làm",
      with: [
        "customers"
      ],
      words: [
        [
          "药品",
          "yào pǐn",
          "n",
          "thuốc"
        ],
        [
          "高说明",
          "gāo",
          "adj",
          "cao"
        ],
        [
          "安全",
          "ān quán",
          "adj",
          "an toàn"
        ],
        [
          "日程",
          "rì chéng",
          "n",
          "lịch trình"
        ],
        [
          "改变",
          "gǎi biàn",
          "v",
          "thay đổi"
        ]
      ],
      frames: [
        {
          en: "抱歉，我会注意…",
          vi: "Xin lỗi, tôi sẽ chú ý đến …",
          structure: "抱歉，我会注意 + nội dung",
          usage: "Câu xin lỗi và cam kết sẽ chú ý đến điều gì đó."
        },
        {
          en: "为了安全，我们把…放在…",
          vi: "Để an toàn, chúng ta hãy để … ở …",
          structure: "为了安全，我们把 + đồ vật + 放在 + địa điểm",
          usage: "Câu đề xuất cách an toàn hơn."
        },
        {
          en: "我可以问一下…吗？",
          vi: "Tôi có thể hỏi về … không?",
          structure: "我可以问一下 + nội dung + 吗？",
          usage: "Câu hỏi lịch sự về điều gì đó."
        },
        {
          en: "…对你来说可以吗？",
          vi: "…… có ổn với bạn không?",
          structure: "…… + 对你来说可以吗？",
          usage: "Câu hỏi về sự đồng ý."
        }
      ],
      dialogue: [
        "你好，我在厨房桌子上发现了药品。",
        "抱歉，我会注意{home}",
        "谢谢。孩子们可能会找到它。",
        "日程。高说明。为了安全，我们把今天放在今天",
        "好主意。还有其他建议吗？",
        "我可以问一下这一点吗？",
        "当然。我们星期三要改变行程。",
        "客厅对你来说可以吗？"
      ],
      roleplay: [
        "你的{person}给出一些反馈",
        "Xin lỗi, đề xuất cách cất đồ an toàn, hỏi về lịch làm việc và dùng đủ 4 mẫu câu của bài",
        "你有时间吗？我在厨房桌子上发现了药品。"
      ]
    },
    {
      title: "真实案例：家中的事故",
      situation: "Người cao tuổi trong nhà bị ngã, bạn gọi cho {person_vi}, mô tả tình trạng và làm theo hướng dẫn",
      skill: "listening",
      focus: "Bình tĩnh mô tả, nghe và làm theo hướng dẫn",
      goal: "Báo tai nạn rõ ràng, trả lời câu hỏi và xác nhận việc cần làm",
      with: [
        "customers"
      ],
      words: [
        [
          "摔倒说明",
          "shuāi dǎo",
          "v",
          "ngã"
        ],
        [
          "浴室说明",
          "yù shì",
          "n",
          "phòng tắm"
        ],
        [
          "流血说明",
          "liú xuè",
          "v",
          "chảy máu"
        ],
        [
          "温暖说明",
          "wēn nuǎn",
          "adj",
          "ấm áp"
        ],
        [
          "急救车",
          "jí jiù chē",
          "n",
          "xe cấp cứu"
        ]
      ],
      frames: [
        {
          en: "奶奶在…摔倒说明了。",
          vi: "Bà nội bị ngã ở …",
          structure: "奶奶在 + 地点 + 摔倒说明了。",
          usage: "Mô tả tình huống tai nạn xảy ra ở đâu."
        },
        {
          en: "她醒了，但…",
          vi: "Bà ấy đã tỉnh, nhưng …",
          structure: "她醒了，但 + 状态。",
          usage: "Mô tả tình trạng của người bị nạn."
        },
        {
          en: "我现在应该叫…吗？",
          vi: "Tôi có nên gọi … ngay bây giờ không?",
          structure: "我现在应该叫 + 服务吗？",
          usage: "Hỏi xem có cần gọi dịch vụ khẩn cấp hay không."
        },
        {
          en: "好的。我会…直到你…",
          vi: "Được rồi. Tôi sẽ … cho đến khi bạn …",
          structure: "好的。我会 + 行动 + 直到你 + 动作。",
          usage: "Xác nhận việc cần làm cho đến khi có sự trợ giúp."
        }
      ],
      dialogue: [
        "您好？{person}，一切还好吗？",
        "奶奶在{home}摔倒说明了。",
        "哦，不！她还好吗？她醒了吗？",
        "急救车。流血说明。浴室说明。她醒了，但今天",
        "不要动她。我现在就回家。",
        "我现在应该叫这一点吗？",
        "是的，请这样做。然后和她待在一起，保持她温暖说明。",
        "好的。我会客厅直到你客厅"
      ],
      roleplay: [
        "打电话给{person}的{a_person}",
        "Báo tai nạn, mô tả tình trạng, hỏi có gọi cấp cứu không, xác nhận việc cần làm và dùng đủ 4 mẫu câu của bài",
        "您好？一切还好吗？"
      ]
    },
    {
      title: "最后：完整的工作日",
      situation: "Tổng kết: một ngày làm việc trọn vẹn với {person_vi}, từ nhận việc, hỏi lại đến báo cáo cuối ngày",
      skill: "fluency",
      focus: "Vận dụng mọi mẫu câu đã học",
      goal: "Tự tin nhận việc, hỏi lại và báo cáo ngày làm việc trong 2–3 phút",
      with: [
        "customers"
      ],
      words: [
        [
          "报告说明",
          "bào gào",
          "v",
          "báo cáo"
        ],
        [
          "确认",
          "quèrèn",
          "v",
          "xác nhận"
        ],
        [
          "简单说明",
          "jiǎndān",
          "adj",
          "đơn giản"
        ],
        [
          "学校",
          "xuéxiào",
          "n",
          "trường học"
        ],
        [
          "牛奶说明",
          "niúnǎi",
          "n",
          "sữa bò"
        ]
      ],
      frames: [
        {
          en: "早上好。请确认，首先我…然后我…",
          vi: "Chào buổi sáng. Xin xác nhận, trước tiên tôi… sau đó tôi…",
          structure: "早上好。请确认，首先我 + 动作 + 然后我 + 动作",
          usage: "用于确认工作安排和顺序。"
        },
        {
          en: "你想要…还是…？",
          vi: "Bạn muốn… hay…?",
          structure: "你想要 + 选项1 + 还是 + 选项2",
          usage: "用于询问选择。"
        },
        {
          en: "欢迎回来！今天我…",
          vi: "Chào mừng trở lại! Hôm nay tôi…",
          structure: "欢迎回来！今天我 + 动作",
          usage: "用于报告工作完成情况。"
        },
        {
          en: "还有一件事：我们需要…",
          vi: "Còn một việc nữa: chúng ta cần…",
          structure: "还有一件事：我们需要 + 物品",
          usage: "用于提出额外需求。"
        }
      ],
      dialogue: [
        "早上好。今天请打扫{home}，然后四点去接汤姆从{place}。",
        "早上好。请确认，首先我{home}然后我{home}",
        "是的。请今晚做一些简单说明的菜。",
        "牛奶说明。学校。报告说明。你想要今天还是今天？",
        "鸡汤，谢谢。晚上见。",
        "欢迎回来！今天我这一点",
        "谢谢你。汤姆怎么样？",
        "还有一件事：我们需要客厅"
      ],
      roleplay: [
        "你的{person}从早到晚",
        "Nhận việc, xác nhận lại, hỏi món ăn, báo cáo cuối ngày và dùng đủ 4 mẫu câu của bài",
        "早上好！今天忙碌。请打扫{home}，然后四点去接汤姆。"
      ]
    }
  ]
};

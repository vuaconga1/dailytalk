import type { Cluster } from "@/domain/curriculum/types";

export const operationsZh: Cluster = {
  id: "operations",
  label: "Vận hành – an ninh – khẩn cấp",
  summary: "câu lệnh ngắn, xác nhận lại thông tin, làm theo quy trình và xử lý tình huống khẩn cấp",
  people: {
    customers: [
      "群众",
      "người dân"
    ],
    partners: [
      "配合单位",
      "đơn vị phối hợp"
    ],
    managers: [
      "主管",
      "cấp trên"
    ],
    colleagues: [
      "队友",
      "đồng đội"
    ]
  },
  vars: {
    unit: "团队"
  },
  days: [
    {
      title: "值班时介绍自己",
      situation: "Đầu ca làm việc, bạn giới thiệu bản thân, vai trò và cách liên lạc với {person_vi}",
      skill: "reflex",
      focus: "Giới thiệu ngắn: tên, vai trò, ca trực",
      goal: "Nói tên, vị trí, giờ trực và cách liên lạc trong 3 câu",
      with: [
        "colleagues",
        "partners"
      ],
      words: [
        [
          "值班",
          "zhí bān",
          "v",
          "đang trực"
        ],
        [
          "联系",
          "lián xì",
          "v",
          "liên lạc"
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
          "问题",
          "wèn tí",
          "n",
          "vấn đề"
        ]
      ],
      frames: [
        {
          en: "早上好。我是…，我在…值班。",
          vi: "Chào buổi sáng. Tôi là …, tôi đang trực tại …",
          structure: "早上好。我是 + tên + ，我在 + địa điểm + 值班。",
          usage: "Giới thiệu tên và vai trò tại nơi làm việc."
        },
        {
          en: "我从…到…值班。",
          vi: "Tôi trực từ … đến …",
          structure: "我从 + thời gian + 到 + thời gian + 值班。",
          usage: "Nói về thời gian làm việc."
        },
        {
          en: "如果有问题，请…",
          vi: "Nếu có vấn đề, xin vui lòng …",
          structure: "如果有 + vấn đề + ，请 + hành động。",
          usage: "Hướng dẫn cách liên lạc khi cần trợ giúp."
        },
        {
          en: "你可以通过…联系我。",
          vi: "Bạn có thể liên lạc với tôi qua …",
          structure: "你可以通过 + phương tiện + 联系我。",
          usage: "Nói về phương tiện liên lạc."
        }
      ],
      dialogue: [
        "早上好。你是白班吗？",
        "早上好。我是{unit}，我在{unit}值班。",
        "很高兴认识你。你今天值班多长时间？",
        "角色。我从八点到八点值班。",
        "很好。如果有问题，我怎么联系你？",
        "如果有问题，请这个情况",
        "好的，谢谢你，{person}。",
        "你可以通过对讲机联系我。"
      ],
      roleplay: [
        "在值班开始时的{person}",
        "Giới thiệu tên, vai trò, giờ trực, cách liên lạc và dùng đủ 4 mẫu câu của bài",
        "早上好，我还不知道你。你是谁，今天你在这里多久？"
      ]
    },
    {
      title: "清晰拼写名字和说数字",
      situation: "Đánh vần tên và đọc dãy số rõ ràng cho {person_vi} qua bộ đàm hoặc điện thoại",
      skill: "pronunciation",
      focus: "Bảng chữ cái phiên âm (Alpha, Bravo) và đọc từng chữ số",
      goal: "Đánh vần một tên và đọc một dãy số không bị nhầm",
      with: [
        "colleagues",
        "partners",
        "managers"
      ],
      words: [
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
        ],
        [
          "号码",
          "hào mǎ",
          "n",
          "số"
        ],
        [
          "确认",
          "quèrèn",
          "v",
          "xác nhận"
        ],
        [
          "重复",
          "chóng fù",
          "v",
          "lặp lại"
        ]
      ],
      frames: [
        {
          en: "请问…的名字是什么？",
          vi: "Xin hỏi… tên là gì?",
          structure: "请问 + tên + 的名字是什么？",
          usage: "Dùng để hỏi tên của ai đó."
        },
        {
          en: "号码是…吗？",
          vi: "Số là… phải không?",
          structure: "号码是 + số + 吗？",
          usage: "Dùng để xác nhận số điện thoại."
        },
        {
          en: "请重复一下…",
          vi: "Xin lặp lại…",
          structure: "请重复一下 + nội dung +。",
          usage: "Dùng để yêu cầu ai đó lặp lại thông tin."
        },
        {
          en: "我拼写一下…",
          vi: "Tôi đánh vần…",
          structure: "我拼写一下 + nội dung +。",
          usage: "Dùng để yêu cầu đánh vần tên."
        }
      ],
      dialogue: [
        "您好。请问…的名字是什么？",
        "请问{unit}的名字是什么？",
        "谢谢。号码是…吗？",
        "确认。号码是八点吗？",
        "抱歉，我错过了中间的一个数字。",
        "请重复一下这个情况",
        "零，九，一，四，七，九，二。明白了。",
        "我拼写一下对讲机"
      ],
      roleplay: [
        "在电话中询问{person}的名字和号码",
        "Đánh vần tên và đọc số điện thoại hai lần, dùng đủ 4 mẫu câu của bài",
        "您好，抱歉，线路不好。请再告诉我名字和号码。"
      ]
    },
    {
      title: "发出简短指令",
      situation: "Ra lệnh ngắn, rõ ràng cho {person_vi} khi làm nhiệm vụ cùng nhau",
      skill: "reflex",
      focus: "Câu mệnh lệnh 2–4 từ",
      goal: "Đưa ra 5 mệnh lệnh ngắn rõ ràng",
      with: [
        "colleagues"
      ],
      words: [
        [
          "信号",
          "xìn hào",
          "n",
          "tín hiệu"
        ],
        [
          "后退",
          "hòu tuì",
          "v",
          "lùi lại"
        ],
        [
          "打开",
          "dǎ kāi",
          "v",
          "mở"
        ],
        [
          "等",
          "děng",
          "v",
          "chờ"
        ],
        [
          "数",
          "shù",
          "v",
          "đếm"
        ]
      ],
      frames: [
        {
          en: "请…并等我的信号。",
          vi: "Xin hãy … và chờ tín hiệu của tôi.",
          structure: "请 + động từ + 并等我的信号。",
          usage: "Câu mệnh lệnh yêu cầu hành động và chờ đợi."
        },
        {
          en: "后退…步。",
          vi: "Lùi lại … bước.",
          structure: "后退 + số + 步。",
          usage: "Câu mệnh lệnh yêu cầu lùi lại một khoảng cách."
        },
        {
          en: "不要…直到我说。",
          vi: "Đừng … cho đến khi tôi nói.",
          structure: "不要 + động từ + 直到我说。",
          usage: "Câu mệnh lệnh yêu cầu không làm gì cho đến khi có chỉ dẫn."
        },
        {
          en: "在我的数下，… 一，二，三，走！",
          vi: "Vào lúc tôi đếm, … Một, hai, ba, đi!",
          structure: "在我的数下，+ 动作 + 一，二，三，走！",
          usage: "Câu mệnh lệnh yêu cầu hành động theo sự đếm."
        }
      ],
      dialogue: [
        "准备好了吗？我们要开始任务。",
        "请{unit}并等我的信号。",
        "好的，我在这里保持这个位置。",
        "后退八点步。",
        "这样可以吗？我可以打开门吗？",
        "不要这个情况直到我说。",
        "明白了，我在等。",
        "在我的数下，对讲机 一，二，三，走！"
      ],
      roleplay: [
        "{a_person}等待你的命令",
        "Đưa ra một chuỗi mệnh lệnh ngắn rõ ràng và dùng đủ 4 mẫu câu của bài",
        "我准备好了。我们需要安全地打开那扇门。告诉我该怎么做。"
      ]
    },
    {
      title: "复述指示",
      situation: "Nhận chỉ thị từ {person_vi} và đọc lại để xác nhận đúng",
      skill: "listening",
      focus: "Đọc lại (read back) thông tin quan trọng",
      goal: "Nghe chỉ thị và đọc lại đầy đủ địa điểm, thời gian, hành động",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "命令",
          "mìng lìng",
          "n",
          "chỉ thị"
        ],
        [
          "等待",
          "děng dài",
          "v",
          "chờ đợi"
        ],
        [
          "检查",
          "jiǎn chá",
          "v",
          "kiểm tra"
        ],
        [
          "报告",
          "bào gào",
          "v",
          "báo cáo"
        ],
        [
          "停车场",
          "tíng chē chǎng",
          "n",
          "bãi đỗ xe"
        ]
      ],
      frames: [
        {
          en: "请让我读回…",
          vi: "Xin cho tôi đọc lại …",
          structure: "请让我读回 + thông tin",
          usage: "Dùng để xác nhận thông tin đã nhận."
        },
        {
          en: "确认。请问…?",
          vi: "Xác nhận. Xin hỏi …?",
          structure: "确认。请问 + câu hỏi",
          usage: "Dùng để xác nhận thông tin cụ thể."
        },
        {
          en: "明白。我会…然后…",
          vi: "Hiểu rồi. Tôi sẽ … và sau đó …",
          structure: "明白。我会 + hành động + 然后 + hành động",
          usage: "Dùng để thông báo kế hoạch hành động."
        },
        {
          en: "抱歉，您能重复…部分吗？",
          vi: "Xin lỗi, bạn có thể lặp lại … phần không?",
          structure: "抱歉，您能重复 + câu hỏi + 部分吗？",
          usage: "Dùng để yêu cầu làm rõ thông tin."
        }
      ],
      dialogue: [
        "请到B门在十四点半等候。稍后会有进一步的命令。",
        "请让我读回{unit}",
        "确认。请问带几个人？",
        "等待。确认。请问八点?",
        "确认。然后在十五点检查停车场。",
        "明白。我会这个情况然后这个情况",
        "正确。十五点半时向我报告。",
        "抱歉，您能重复对讲机部分吗？"
      ],
      roleplay: [
        "你的{person}给出指令",
        "Nghe chỉ thị, đọc lại, xác nhận chỗ chưa rõ và dùng đủ 4 mẫu câu của bài",
        "请注意。请到北门在十六点，然后检查停车场并向我报告。"
      ]
    },
    {
      title: "报告你的状态",
      situation: "Báo cáo vị trí và tình trạng hiện tại cho {person_vi}",
      skill: "structure",
      focus: "Mẫu báo cáo: vị trí, tình trạng, việc tiếp theo",
      goal: "Báo vị trí, tình trạng và thời gian dự kiến đến điểm tiếp theo",
      with: [
        "managers"
      ],
      words: [
        [
          "位置",
          "wèi zhì",
          "n",
          "vị trí"
        ],
        [
          "清晰",
          "qīng xī",
          "adj",
          "rõ ràng"
        ],
        [
          "问题说明",
          "wèn tí",
          "n",
          "vấn đề"
        ],
        [
          "检查说明",
          "jiǎn chá",
          "v",
          "kiểm tra"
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
          en: "我的位置是…，一切都很…",
          vi: "Vị trí của tôi là …, mọi thứ đều …",
          structure: "我的位置是 + địa điểm + ，一切都很 + tính từ",
          usage: "Báo cáo vị trí và tình trạng hiện tại."
        },
        {
          en: "没有问题说明。没有从…报告。",
          vi: "Không có vấn đề gì. Không có báo cáo từ …",
          structure: "没有问题说明 + 。没有从 + địa điểm + báo cáo。",
          usage: "Báo cáo tình trạng không có vấn đề."
        },
        {
          en: "请检查说明…",
          vi: "Xin hãy kiểm tra …",
          structure: "请检查说明 + địa điểm + 接下来。",
          usage: "Yêu cầu kiểm tra khu vực tiếp theo."
        },
        {
          en: "我的预计到达时间说明是…分钟。",
          vi: "Thời gian dự kiến đến của tôi là … phút.",
          structure: "我的预计到达时间说明是 + số + 分钟。",
          usage: "Báo cáo thời gian dự kiến đến."
        }
      ],
      dialogue: [
        "这里是控制中心。你的状态是什么？",
        "我的位置是{unit}，一切都很{unit}",
        "很好。你那边有什么问题说明吗？",
        "清晰。没有问题说明。没有从八点报告。",
        "好的。请检查说明北侧接下来。",
        "请检查说明这个情况",
        "你预计需要多长时间说明？",
        "我的预计到达时间说明是对讲机分钟。"
      ],
      roleplay: [
        "你的{person}在检查你的状态",
        "Báo cáo vị trí, tình trạng, điểm tiếp theo và thời gian đến, dùng đủ 4 mẫu câu của bài",
        "这里是控制中心。你的状态是什么？我需要你尽快到其他地方。"
      ]
    },
    {
      title: "给出简单方向",
      situation: "{Person_vi} hỏi đường hoặc hỏi nơi chờ, bạn chỉ dẫn ngắn gọn",
      skill: "vocabulary",
      focus: "Từ chỉ hướng và vị trí",
      goal: "Chỉ đường ngắn gọn bằng 2–3 câu",
      with: [
        "customers"
      ],
      words: [
        [
          "等候区",
          "děng hòu qū",
          "n",
          "khu vực chờ"
        ],
        [
          "左转",
          "zuǒ zhuǎn",
          "v",
          "rẽ trái"
        ],
        [
          "旁边",
          "páng biān",
          "prep",
          "bên cạnh"
        ],
        [
          "步行",
          "bù xíng",
          "v",
          "đi bộ"
        ],
        [
          "窗口",
          "chuāng kǒu",
          "n",
          "cửa sổ"
        ]
      ],
      frames: [
        {
          en: "请问，您能告诉我…吗？",
          vi: "Xin hỏi, bạn có thể cho tôi biết … không?",
          structure: "请问，您能告诉我 + địa điểm + 吗？",
          usage: "用来询问某个地点或方向。"
        },
        {
          en: "请直走，然后在…左转。",
          vi: "Xin hãy đi thẳng, sau đó rẽ trái ở …",
          structure: "请直走，然后在 + 地点 + 左转。",
          usage: "用来给出方向指示。"
        },
        {
          en: "它在…旁边。",
          vi: "Nó ở bên cạnh …",
          structure: "它在 + 地 điểm + 旁边。",
          usage: "用来描述位置。"
        },
        {
          en: "请在…等候。",
          vi: "Xin hãy chờ ở …",
          structure: "请在 + 地 điểm + 等候。",
          usage: "用来指示等待的地方。"
        }
      ],
      dialogue: [
        "您好，请问等候区在哪里？",
        "请问，您能告诉我{unit}吗？",
        "在楼梯那里左转。",
        "窗口。步行。请直走，然后在八点左转。",
        "然后呢？",
        "它在这个情况旁边。",
        "从这里远吗？",
        "请在对讲机等候。"
      ],
      roleplay: [
        "{a_person}在寻找方向",
        "Hỏi rõ ràng về khu vực chờ, chỉ dẫn và khoảng cách, dùng đủ 4 mẫu câu của bài",
        "您好，请问等候区在哪里？"
      ]
    },
    {
      title: "复习：值班基础",
      situation: "Ôn tập: xác nhận ca trực, đọc lại chỉ thị và báo cáo với {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 1",
      goal: "Nhận chỉ thị, đọc lại và báo cáo tình trạng rõ ràng",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "巡逻",
          "xún luó",
          "v",
          "tuần tra"
        ],
        [
          "报告说明",
          "bào gào",
          "v",
          "báo cáo"
        ],
        [
          "电筒",
          "diàn tǒng",
          "n",
          "đèn pin"
        ],
        [
          "电池",
          "diàn chí",
          "n",
          "pin"
        ],
        [
          "更新",
          "gēng xīn",
          "v",
          "cập nhật"
        ]
      ],
      frames: [
        {
          en: "今晚我在…值班，直到…",
          vi: "Tối nay tôi đang trực ở…, đến…",
          structure: "今晚我在 + 地点 + 值班，直到 + 时间",
          usage: "Câu thông báo về ca trực. 值班 + 在 + địa điểm + 直到 + thời gian."
        },
        {
          en: "我在…巡逻，正确吗？",
          vi: "Tôi tuần tra ở… đúng không?",
          structure: "我在 + 地点 + 巡逻，正确吗？",
          usage: "Câu xác nhận về nhiệm vụ tuần tra. 巡逻 + 在 + địa điểm."
        },
        {
          en: "我每…会向你报告说明。",
          vi: "Tôi sẽ báo cáo cho bạn mỗi…",
          structure: "我每 + 时间 + 会向你报告说明。",
          usage: "Câu thông báo về tần suất báo cáo. 每 + thời gian + 报告."
        },
        {
          en: "在我离开之前，我需要…",
          vi: "Trước khi tôi đi, tôi cần…",
          structure: "在我离开之前，我需要 + 物品。",
          usage: "Câu yêu cầu trước khi rời đi. 需要 + 物品."
        }
      ],
      dialogue: [
        "今晚谁在值班？",
        "今晚我在{unit}值班，直到{unit}",
        "好的。请在晚上十点巡逻后门。",
        "电池。电筒。我在八点巡逻，正确吗？",
        "正确。你怎么更新我？",
        "我每这个情况会向你报告说明。",
        "很好。还有其他吗？",
        "在我离开之前，我需要对讲机"
      ],
      roleplay: [
        "你的{person}在夜班开始时",
        "Xác nhận ca trực, đọc lại chỉ thị, hẹn báo cáo và xin thiết bị, dùng đủ 4 mẫu câu của bài",
        "晚上好。你今晚值班吗？我有一个工作给你。"
      ]
    },
    {
      title: "进行安全检查",
      situation: "Cùng {person_vi} kiểm tra an toàn và thiết bị trước khi bắt đầu nhiệm vụ",
      skill: "structure",
      focus: "Hỏi – đáp theo danh sách kiểm tra",
      goal: "Kiểm tra từng mục theo checklist và báo hoàn tất",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "电台",
          "diàn tái",
          "n",
          "radio"
        ],
        [
          "急救箱",
          "jí jiù xiāng",
          "n",
          "hộp cứu thương"
        ],
        [
          "灭火器",
          "miè huǒ qì",
          "n",
          "bình chữa cháy"
        ],
        [
          "电池说明",
          "diàn chí",
          "n",
          "pin"
        ],
        [
          "位置说明",
          "wèi zhì",
          "n",
          "vị trí"
        ]
      ],
      frames: [
        {
          en: "让我们开始检查…",
          vi: "Hãy bắt đầu kiểm tra …",
          structure: "让我们开始检查 + danh sách",
          usage: "Câu mở đầu để bắt đầu kiểm tra. 让我们 + 动词 + danh sách."
        },
        {
          en: "电台…检查完毕。",
          vi: "Radio… đã được kiểm tra.",
          structure: "电台 + 动词 + 完毕",
          usage: "Câu xác nhận kiểm tra hoàn tất. 名词 + 动词 + 完毕."
        },
        {
          en: "急救箱在这里，但…缺少一个备用电池说明。",
          vi: "Hộp cứu thương ở đây, nhưng… thiếu một pin dự phòng.",
          structure: "急救箱 + 在这里，但 + 动词 + 缺少",
          usage: "Câu thông báo tình trạng của vật phẩm. 名词 + 在这里，但 + 动词 + 缺少."
        },
        {
          en: "检查清单完成。我们准备…",
          vi: "Danh sách kiểm tra hoàn tất. Chúng ta đã sẵn sàng …",
          structure: "检查清单 + 动词 + 完成。我们准备 + 动词",
          usage: "Câu xác nhận hoàn tất kiểm tra và sẵn sàng. 名词 + 动词 + 完成。我们准备 + 动词."
        }
      ],
      dialogue: [
        "让我们开始检查{project}的安全设备。",
        "让我们开始检查{unit}",
        "急救箱在这里，但缺少一个备用电池说明。",
        "位置说明。电台八点检查完毕。",
        "我们还需要检查灭火器。",
        "急救箱在这里，但这个情况缺少一个备用电池说明。",
        "检查清单完成。我们准备开始。",
        "检查清单完成。我们准备对讲机"
      ],
      roleplay: [
        "{a_person}和你一起检查设备",
        "Trả lời từng mục kiểm tra, báo thiếu gì, nhắc mục còn lại và xác nhận hoàn tất, dùng đủ 4 mẫu câu của bài",
        "在我们开始之前，让我们做一次安全检查。电台先吗？"
      ]
    },
    {
      title: "交接班时的交接",
      situation: "Bàn giao ca cho {person_vi}: tình hình, việc còn dang dở và điều cần chú ý",
      skill: "fluency",
      focus: "Bàn giao ngắn gọn, đủ ý",
      goal: "Bàn giao tình hình chung, 1 việc dang dở và 1 điều cần chú ý",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "维修",
          "wéi xiū",
          "v",
          "sửa chữa"
        ],
        [
          "小心",
          "xiǎo xīn",
          "v",
          "cẩn thận"
        ],
        [
          "湿滑",
          "shī huá",
          "adj",
          "trơn trượt"
        ],
        [
          "记录",
          "jì lù",
          "n",
          "sổ ghi chép"
        ],
        [
          "问题事项",
          "wèn tí",
          "n",
          "vấn đề"
        ]
      ],
      frames: [
        {
          en: "早上好。我的班次很安静，但…",
          vi: "Chào buổi sáng. Ca của tôi rất yên tĩnh, nhưng …",
          structure: "早上好。我的班次很安静，但 + 事情",
          usage: "Mô tả tình hình ca làm việc trước đó. 但 + 事情."
        },
        {
          en: "维修团队还在路上。他们将在…到达。",
          vi: "Đội sửa chữa vẫn đang trên đường. Họ sẽ đến vào …",
          structure: "维修团队还在路上。他们将在 + 时间 + 到达。",
          usage: "Thông báo về thời gian đến của đội sửa chữa."
        },
        {
          en: "请小心…在…附近。",
          vi: "Xin hãy cẩn thận với … ở gần …",
          structure: "请小心 + 事情 + 在 + 地点 + 附近。",
          usage: "Cảnh báo về điều cần chú ý."
        },
        {
          en: "一切都在记录中，包括…",
          vi: "Mọi thứ đều có trong sổ ghi chép, bao gồm …",
          structure: "一切都在记录中，包括 + 事情。",
          usage: "Xác nhận thông tin trong sổ ghi chép."
        }
      ],
      dialogue: [
        "您好。我来交接班。您的班次怎么样？",
        "早上好。我的班次很安静，但{unit}",
        "好的。有人在维修吗？",
        "问题事项。湿滑。维修团队还在路上。他们将在八点到达。",
        "明白了。我需要小心什么吗？",
        "请小心这个情况在这个情况附近。",
        "谢谢。在您交接之前还有其他事情吗？",
        "一切都在记录中，包括对讲机"
      ],
      roleplay: [
        "{a_person}从您这里接班",
        "Bàn giao tình hình, việc dang dở, điều cần chú ý và nhắc sổ nhật ký, dùng đủ 4 mẫu câu của bài",
        "早上好！我来交接班。您的班次怎么样？我需要知道什么？"
      ]
    },
    {
      title: "要求人们遵守规则",
      situation: "{Person_vi} vi phạm quy định, bạn nhắc nhở lịch sự nhưng chắc chắn",
      skill: "politeness",
      focus: "Lịch sự nhưng kiên quyết",
      goal: "Nhắc quy định, nêu lý do và chỉ cách làm đúng",
      with: [
        "customers"
      ],
      words: [
        [
          "吸烟",
          "xī yān",
          "v",
          "hút thuốc"
        ],
        [
          "安全",
          "ān quán",
          "adj",
          "an toàn"
        ],
        [
          "区域",
          "qū yù",
          "n",
          "khu vực"
        ],
        [
          "理解",
          "lǐ jiě",
          "v",
          "hiểu"
        ],
        [
          "外面",
          "wài miàn",
          "n",
          "bên ngoài"
        ]
      ],
      frames: [
        {
          en: "抱歉，…是不允许的。",
          vi: "Xin lỗi, … là không được phép.",
          structure: "抱歉，+ 事情 + 是不允许的。",
          usage: "用来礼貌地提醒别人规则。"
        },
        {
          en: "出于安全原因，请…",
          vi: "Vì lý do an toàn, xin hãy …",
          structure: "出于安全原因，请 + 动作。",
          usage: "用于解释遵守规则的重要性。"
        },
        {
          en: "你可以在…使用…",
          vi: "Bạn có thể sử dụng … ở …",
          structure: "你可以在 + 地点 + 使用 + 事物。",
          usage: "提供替代方案的表达方式。"
        },
        {
          en: "谢谢你的…",
          vi: "Cảm ơn bạn đã …",
          structure: "谢谢你的 + 名词。",
          usage: "用于表达感谢的句型。"
        }
      ],
      dialogue: [
        "您好。我想在这里吸烟。",
        "抱歉，{unit}是不允许的。",
        "真的？就一根香烟而已。",
        "外面。理解。区域。出于安全原因，请八点",
        "好吧，好吧。那么我可以在哪里吸烟？",
        "你可以在这个情况使用这个情况",
        "好的，我会去那里。",
        "谢谢你的对讲机"
      ],
      roleplay: [
        "{a_person}在{place}吸烟",
        "Nhắc nhở lịch sự về quy định, nêu lý do an toàn, chỉ chỗ được phép và cảm ơn; dùng đủ 4 mẫu câu của bài",
        "抱歉，我只想吸一根香烟。"
      ]
    },
    {
      title: "通过无线电报告事件",
      situation: "Báo một sự cố qua bộ đàm cho {person_vi}: chuyện gì, ở đâu, cần gì",
      skill: "structure",
      focus: "Mẫu báo: ai, ở đâu, chuyện gì, cần gì",
      goal: "Báo sự cố đủ 4 ý bằng câu ngắn",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "火灾",
          "huǒ zāi",
          "n",
          "hỏa hoạn"
        ],
        [
          "受伤",
          "shòu shāng",
          "v",
          "bị thương"
        ],
        [
          "请求",
          "qǐng qiú",
          "v",
          "yêu cầu"
        ],
        [
          "团队",
          "tuán duì",
          "n",
          "đội"
        ],
        [
          "事件",
          "shì jiàn",
          "n",
          "sự cố"
        ]
      ],
      frames: [
        {
          en: "这是…我们在…有…，结束。",
          vi: "Đây là… Chúng tôi có… ở… Kết thúc.",
          structure: "这是 + ai + 我们在 + vị trí + 有 + sự cố + ，结束。",
          usage: "Mẫu báo cáo sự cố qua bộ đàm."
        },
        {
          en: "没有人受伤。…",
          vi: "Không có ai bị thương.",
          structure: "没有 + ai + 受伤。",
          usage: "Mẫu báo cáo tình trạng thương tích."
        },
        {
          en: "我请求…到…。",
          vi: "Tôi yêu cầu… đến…",
          structure: "我请求 + yêu cầu + 到 + vị trí。",
          usage: "Mẫu yêu cầu hỗ trợ."
        },
        {
          en: "我会…直到…到达。",
          vi: "Tôi sẽ… cho đến khi… đến.",
          structure: "我会 + hành động + 直到 + ai + 到达。",
          usage: "Mẫu thông báo hành động đang thực hiện."
        }
      ],
      dialogue: [
        "控制中心，您请。",
        "这是{unit}我们在{unit}有{unit}，结束。",
        "收到。有人受伤吗？",
        "火灾。没有人受伤。八点",
        "收到。你需要什么？",
        "我请求这个情况到这个情况。",
        "收到。团队正在赶来。请留在事件附近。",
        "我会对讲机直到对讲机到达。"
      ],
      roleplay: [
        "您的{person}在无线电上",
        "Báo sự cố qua bộ đàm: tên, sự cố, vị trí, người bị thương, yêu cầu và việc đang làm, dùng đủ 4 mẫu câu của bài",
        "控制中心，您请。"
      ]
    },
    {
      title: "描述一个人或车辆",
      situation: "Mô tả người hoặc phương tiện khả nghi cho {person_vi}",
      skill: "vocabulary",
      focus: "Từ vựng ngoại hình, quần áo, phương tiện",
      goal: "Mô tả một người hoặc xe bằng 3–4 chi tiết",
      with: [
        "partners",
        "managers",
        "colleagues"
      ],
      words: [
        [
          "中等身高",
          "zhōng děng shēn gāo",
          "adj",
          "chiều cao trung bình"
        ],
        [
          "黑色",
          "hēi sè",
          "adj",
          "màu đen"
        ],
        [
          "白色",
          "bái sè",
          "adj",
          "màu trắng"
        ],
        [
          "北方",
          "běi fāng",
          "n",
          "phía bắc"
        ],
        [
          "桥",
          "qiáo",
          "n",
          "cây cầu"
        ]
      ],
      frames: [
        {
          en: "他大约…岁，中等身高，穿着…",
          vi: "Anh ấy khoảng … tuổi, chiều cao trung bình, mặc …",
          structure: "他大约 + 年龄 + 岁，中等身高，穿着 + 衣服",
          usage: "描述一个人的外貌和穿着。"
        },
        {
          en: "他在一辆…车里。车牌号码是…",
          vi: "Anh ấy đang ở trong một chiếc xe… Biển số là…",
          structure: "他在一辆 + 颜色 + 车里。车牌号码是 + 号码",
          usage: "描述车辆的颜色和车牌号码。"
        },
        {
          en: "他正在往…方向走。",
          vi: "Anh ấy đang đi về hướng…",
          structure: "他正在往 + 方向 + 走。",
          usage: "描述一个人的行进方向。"
        },
        {
          en: "我最后一次看到他是在…",
          vi: "Lần cuối tôi thấy anh ấy là vào…",
          structure: "我最后一次看到他是在 + 时间。",
          usage: "描述最后一次见到某人的时间。"
        }
      ],
      dialogue: [
        "您能描述一下这个人吗？",
        "他大约{unit}岁，中等身高，穿着{unit}",
        "还有什么？他是在步行吗？",
        "桥。北方。白色。黑色。他在一辆八点车里。车牌号码是八点",
        "好的。他要去哪里？",
        "他正在往这个情况方向走。",
        "明白了。你最后一次看到他是什么时候？",
        "我最后一次看到他是在对讲机"
      ],
      roleplay: [
        "询问描述的{person}在{place}",
        "Mô tả người và xe: tuổi, quần áo, biển số, hướng đi và thời điểm, dùng đủ 4 mẫu câu của bài",
        "您好，您能告诉我这个人是什么样子的吗？"
      ]
    },
    {
      title: "提问以获取事实",
      situation: "Hỏi {person_vi} để nắm thông tin về một sự việc vừa xảy ra",
      skill: "listening",
      focus: "Câu hỏi ngắn: what, when, where, who",
      goal: "Hỏi đủ để biết chuyện gì, khi nào, ở đâu và ai liên quan",
      with: [
        "customers"
      ],
      words: [
        [
          "抓住",
          "zhuā zhù",
          "v",
          "nắm lấy"
        ],
        [
          "门口",
          "mén kǒu",
          "n",
          "cửa ra vào"
        ],
        [
          "蓝色",
          "lán sè",
          "adj",
          "màu xanh dương"
        ],
        [
          "发生",
          "fā shēng",
          "v",
          "xảy ra"
        ],
        [
          "五分钟",
          "wǔ fēn zhōng",
          "n",
          "năm phút"
        ]
      ],
      frames: [
        {
          en: "请保持冷静，告诉我发生了…",
          vi: "Xin hãy giữ bình tĩnh và nói cho tôi biết đã xảy ra …",
          structure: "请保持冷静，告诉我发生了 + 事情",
          usage: "用来询问发生了什么事，保持冷静。"
        },
        {
          en: "你能告诉我发生在什么时候和在哪里吗？…",
          vi: "Bạn có thể cho tôi biết khi nào và ở đâu không?",
          structure: "你能告诉我 + 事情 + 在什么时候和在哪里吗？",
          usage: "询问事件发生的时间和地点。"
        },
        {
          en: "你看到他的脸或衣服吗？…",
          vi: "Bạn có thấy mặt hay quần áo của anh ta không?",
          structure: "你看到 + 他的 + 脸或衣服吗？",
          usage: "询问目击者是否看到嫌疑人的特征。"
        },
        {
          en: "好吧，还有其他人和他在一起吗？…",
          vi: "Được rồi, có ai khác cùng với anh ta không?",
          structure: "好吧，还有 + 其他人 + 和他在一起吗？",
          usage: "询问是否有其他人参与事件。"
        }
      ],
      dialogue: [
        "救命！有人抓住了我的包！",
        "请保持冷静，告诉我发生了{unit}",
        "我把包放下，一个男人抓住它然后跑了。",
        "你能告诉我发生在什么时候和在哪里吗？八点",
        "五分钟之前，在门口附近。",
        "你看到他的脸或衣服吗？这个情况",
        "没有看到他的脸。他戴着一个蓝色的帽子。",
        "好吧，还有其他人和他在一起吗？对讲机"
      ],
      roleplay: [
        "{a_person} 报告一个问题",
        "Trấn an và hỏi để biết chuyện gì, khi nào, ở đâu và ai liên quan, dùng đủ 4 mẫu câu của bài",
        "救命！发生了一件可怕的事！有人抓住了我的手机！"
      ]
    },
    {
      title: "复习：报告和描述",
      situation: "Ôn tập: báo sự cố qua bộ đàm, mô tả người liên quan và yêu cầu hỗ trợ với {person_vi}",
      skill: "fluency",
      focus: "Nối các mẫu câu tuần 2",
      goal: "Báo sự cố, mô tả người liên quan và yêu cầu hỗ trợ",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "事件说明",
          "shì jiàn",
          "n",
          "sự cố"
        ],
        [
          "描述",
          "miáo shù",
          "v",
          "mô tả"
        ],
        [
          "要求",
          "yāo qiú",
          "v",
          "yêu cầu"
        ],
        [
          "嫌疑人",
          "xián yí rén",
          "n",
          "nghi phạm"
        ],
        [
          "方向",
          "fāng xiàng",
          "n",
          "hướng đi"
        ]
      ],
      frames: [
        {
          en: "控制中心，这里是…",
          vi: "Trung tâm điều khiển, đây là …",
          structure: "控制中心，这里是 + tên người",
          usage: "用于报告事件的开头。控制中心 + 说 + tên người."
        },
        {
          en: "我在…报告一个事件说明。",
          vi: "Tôi đang ở … báo cáo một sự cố.",
          structure: "我在 + 地点 + 报告一个事件说明",
          usage: "用于描述事件的地点。"
        },
        {
          en: "嫌疑人是…，穿着…",
          vi: "Nghi phạm là …, mặc …",
          structure: "嫌疑人是 + 描述",
          usage: "用于描述嫌疑人的外貌。"
        },
        {
          en: "他正在…方向移动。",
          vi: "Anh ấy đang di chuyển theo hướng …",
          structure: "他正在 + 方向 + 移动",
          usage: "用于描述嫌疑人的移动方向。"
        }
      ],
      dialogue: [
        "控制中心，报告{person}在{place}的事件说明。",
        "控制中心，这里是{unit}",
        "请问事件说明是什么？",
        "要求。描述。我在八点报告一个事件说明。",
        "好的，他在什么方向移动？",
        "嫌疑人是这个情况，穿着这个情况",
        "明白了，你需要什么支持？",
        "他正在对讲机方向移动。"
      ],
      roleplay: [
        "在无线电上报告的{person}",
        "Báo sự cố, mô tả nghi phạm, hướng đi và yêu cầu hỗ trợ, dùng đủ 4 mẫu câu của bài",
        "控制中心，您好。我听说您有问题，请继续。"
      ]
    },
    {
      title: "发出紧急指令",
      situation: "Có báo động khẩn cấp, bạn ra lệnh ngắn để {person_vi} sơ tán an toàn",
      skill: "reflex",
      focus: "Mệnh lệnh khẩn cấp ngắn, bình tĩnh",
      goal: "Ra 4–5 mệnh lệnh sơ tán rõ ràng",
      with: [
        "customers",
        "colleagues"
      ],
      words: [
        [
          "警报",
          "jǐng bào",
          "n",
          "báo động"
        ],
        [
          "左边",
          "zuǒ biān",
          "prep",
          "bên trái"
        ],
        [
          "集合点",
          "jí hé diǎn",
          "n",
          "điểm tập trung"
        ],
        [
          "继续",
          "jì xù",
          "v",
          "tiếp tục"
        ],
        [
          "安全说明",
          "ān quán",
          "adj",
          "an toàn"
        ]
      ],
      frames: [
        {
          en: "不要慌。请来这边…",
          vi: "Đừng hoảng loạn. Xin hãy đến …",
          structure: "不要慌。请来这边 + địa điểm",
          usage: "Câu lệnh khẩn cấp để hướng dẫn người khác trong tình huống khẩn cấp."
        },
        {
          en: "不可以。放下你的…去左边的出口。",
          vi: "Không được. Bỏ lại đồ của bạn. Đi đến lối ra bên trái.",
          structure: "不可以。放下你的 + đồ vật + 去 + địa điểm",
          usage: "Câu lệnh để yêu cầu bỏ lại đồ đạc và chỉ đường."
        },
        {
          en: "请在…等到我们告诉你安全说明。",
          vi: "Xin hãy đợi ở … cho đến khi chúng tôi nói với bạn là an toàn.",
          structure: "请在 + địa điểm + 等到 + hành động",
          usage: "Câu lệnh để chỉ định nơi chờ an toàn."
        },
        {
          en: "继续走，…",
          vi: "Tiếp tục đi, …",
          structure: "继续走，+ hành động",
          usage: "Câu lệnh để khuyến khích mọi người tiếp tục di chuyển."
        }
      ],
      dialogue: [
        "那是什么声音？是警报吗？",
        "不要慌。请来这边{unit}",
        "我可以回去拿我的包吗？",
        "集合点。不可以。放下你的八点去左边的出口。",
        "我们之后去哪儿？",
        "请在这个情况等到我们告诉你安全说明。",
        "我可以在这里停下吗？我的朋友在我后面。",
        "继续走，对讲机"
      ],
      roleplay: [
        "{a_person}在警报响起时感到恐慌",
        "Ra lệnh sơ tán: trấn an, hướng đi, bỏ đồ, điểm tập trung, dùng đủ 4 mẫu câu của bài",
        "哦不，警报响了！发生了什么事？我可以先拿我的东西吗？"
      ]
    },
    {
      title: "请求支援",
      situation: "Tình huống vượt khả năng, bạn yêu cầu {person_vi} hỗ trợ thêm người hoặc phương tiện",
      skill: "structure",
      focus: "Yêu cầu rõ: cần gì, ở đâu, mức độ gấp",
      goal: "Yêu cầu hỗ trợ đủ thông tin và hỏi thời gian đến",
      with: [
        "partners",
        "managers"
      ],
      words: [
        [
          "伤员",
          "shāng yuán",
          "n",
          "người bị thương"
        ],
        [
          "急救车",
          "jí jiù chē",
          "n",
          "xe cứu thương"
        ],
        [
          "额外",
          "é wài",
          "adj",
          "thêm"
        ],
        [
          "关闭",
          "guān bì",
          "v",
          "đóng"
        ],
        [
          "尽快",
          "jǐn kuài",
          "adv",
          "càng sớm càng tốt"
        ]
      ],
      frames: [
        {
          en: "我们需要…在…，非常紧急。",
          vi: "Chúng tôi cần … ở …, rất gấp.",
          structure: "我们需要 + 需要的东西 + 在 + 地 điểm + ，非常紧急。",
          usage: "Câu yêu cầu hỗ trợ, chỉ rõ cần gì và ở đâu."
        },
        {
          en: "我们有…伤员，和…",
          vi: "Chúng tôi có … người bị thương, và …",
          structure: "我们有 + 伤员数量 + 伤员，和 + 其他情况。",
          usage: "Câu báo cáo tình hình thương vong."
        },
        {
          en: "请尽快发送…",
          vi: "Xin hãy gửi … càng sớm càng tốt.",
          structure: "请尽快发送 + 所需的东西。",
          usage: "Câu yêu cầu gửi hỗ trợ khẩn cấp."
        },
        {
          en: "他们多久能到…？",
          vi: "Họ sẽ đến … sau bao lâu?",
          structure: "他们多久能到 + 地点 + ？",
          usage: "Câu hỏi về thời gian đến."
        }
      ],
      dialogue: [
        "您好。我们需要两名额外人员和一辆急救车在主门，非常紧急。",
        "我们需要{unit}在{unit}，非常紧急。",
        "我们有一名伤员，他不能走。",
        "我们有八点伤员，和八点",
        "是的。请尽快发送一辆车来关闭道路。",
        "请尽快发送这个情况",
        "谢谢。请问他们多久能到？",
        "他们多久能到对讲机？"
      ],
      roleplay: [
        "你的{person}接收请求",
        "Yêu cầu hỗ trợ: cần gì, bao nhiêu, ở đâu, mức độ gấp và hỏi thời gian đến, dùng đủ 4 mẫu câu của bài",
        "您好，这里是支援中心。请问您需要什么，在哪里？"
      ]
    },
    {
      title: "报告伤害",
      situation: "Báo cho {person_vi} tình trạng người bị thương trong khi chờ cứu thương",
      skill: "vocabulary",
      focus: "Từ vựng tình trạng sức khỏe cơ bản",
      goal: "Mô tả tình trạng người bị thương bằng 3–4 thông tin chính",
      with: [
        "partners",
        "colleagues"
      ],
      words: [
        [
          "意识",
          "yì shí",
          "n",
          "ý thức"
        ],
        [
          "流血",
          "liú xuè",
          "v",
          "chảy máu"
        ],
        [
          "疼痛",
          "téng tòng",
          "n",
          "đau đớn"
        ],
        [
          "绷带",
          "bēng dài",
          "n",
          "băng gạc"
        ],
        [
          "骨折",
          "gǔ zhé",
          "n",
          "gãy xương"
        ]
      ],
      frames: [
        {
          en: "他有意识，但他不能…",
          vi: "Anh ấy có ý thức, nhưng anh ấy không thể …",
          structure: "他有意识，但他不能 + 动作",
          usage: "描述受伤者的意识状态和能力。"
        },
        {
          en: "是的。他的…在流血，且…",
          vi: "Vâng. Anh ấy… đang chảy máu và …",
          structure: "是的。他的 + 身体部位 + 在流血，且 + 症状",
          usage: "描述受伤者的伤情和症状。"
        },
        {
          en: "是的。我们在他的…上放了…",
          vi: "Vâng. Chúng tôi đã đặt… lên… của anh ấy.",
          structure: "是的。我们在他的 + 身体部位 + 上放了 + 物品",
          usage: "描述急救措施。"
        },
        {
          en: "不。我认为他的…是…",
          vi: "Không. Tôi nghĩ rằng… của anh ấy bị …",
          structure: "不。我认为他的 + 身体部位 + 是 + 状态",
          usage: "描述对受伤情况的判断。"
        }
      ],
      dialogue: [
        "受伤者的情况怎么样？",
        "他有意识，但他不能{unit}",
        "他呼吸正常吗？",
        "骨折。绷带。疼痛。是的。他的八点在流血，且八点",
        "你给他急救了吗？",
        "是的。我们在他的这个情况上放了这个情况",
        "好的。他能动他的腿吗？",
        "不。我认为他的对讲机是对讲机"
      ],
      roleplay: [
        "询问受伤者情况的{person}",
        "Báo tình trạng: ý thức, thở, chấn thương, sơ cứu đã làm và phán đoán, dùng đủ 4 mẫu câu của bài",
        "您好，救护车来了。请告诉我受伤者的情况。他清醒吗？"
      ]
    },
    {
      title: "安抚不安的{person}",
      situation: "{Person_vi} đang tức giận hoặc hoảng sợ, bạn trấn an và hướng dẫn",
      skill: "politeness",
      focus: "Đồng cảm, giọng bình tĩnh, hướng dẫn rõ",
      goal: "Trấn an, thể hiện đồng cảm và nói bước tiếp theo",
      with: [
        "customers"
      ],
      words: [
        [
          "水",
          "shuǐ",
          "n",
          "nước"
        ],
        [
          "更新说明",
          "gēng xīn",
          "v",
          "cập nhật"
        ],
        [
          "耐心",
          "nài xīn",
          "n",
          "sự kiên nhẫn"
        ],
        [
          "今日问题",
          "wèn tí",
          "n",
          "vấn đề"
        ],
        [
          "帮助",
          "bāng zhù",
          "v",
          "giúp đỡ"
        ]
      ],
      frames: [
        {
          en: "我理解您很…，我在这里…",
          vi: "Tôi hiểu rằng bạn đang rất …, tôi ở đây để …",
          structure: "我理解您很 + 形容词, 我在这里 + 动词",
          usage: "用来表达同情和提供帮助的句子。"
        },
        {
          en: "我知道这很…，我们会尽力…",
          vi: "Tôi biết điều này rất …, chúng tôi sẽ cố gắng …",
          structure: "我知道这很 + 形容词, 我们会尽力 + 动词",
          usage: "用来表达理解并承诺解决问题的句子。"
        },
        {
          en: "请在这里…，我会在…更新说明您。",
          vi: "Xin hãy ở đây …, tôi sẽ … cập nhật cho bạn.",
          structure: "请在这里 + 动词, 我会在 + 时间 + 更新说明您",
          usage: "用来指示行动并承诺后续更新的句子。"
        },
        {
          en: "如果您需要…，请…，谢谢您的…",
          vi: "Nếu bạn cần …, xin hãy …, cảm ơn bạn đã …",
          structure: "如果您需要 + 名词, 请 + 动词, 谢谢您的 + 名词",
          usage: "用来提供额外帮助并表达感谢的句子。"
        }
      ],
      dialogue: [
        "这太疯狂了！没有人告诉我们任何事情！",
        "我理解您很{unit}，我在这里{unit}",
        "我们等了一个小时！",
        "帮助。今日问题。耐心。我知道这很八点，我们会尽力八点",
        "那我现在该怎么办？",
        "请在这里这个情况，我会在这个情况更新说明您。",
        "好的。但我需要给我的孩子一些水。",
        "如果您需要对讲机，请对讲机，谢谢您的对讲机"
      ],
      roleplay: [
        "{a_person}正在生气和害怕",
        "Trấn an, đồng cảm, hẹn cập nhật và mời hỗ trợ thêm, dùng đủ 4 mẫu câu của bài",
        "嘿！我等了很久！这里发生了什么？"
      ]
    },
    {
      title: "解释延误",
      situation: "Thông báo với {person_vi} về việc bị chậm trễ, lý do và giờ dự kiến",
      skill: "pronunciation",
      focus: "Nói lý do và giờ giấc rõ ràng",
      goal: "Thông báo chậm trễ, giải thích lý do và giờ dự kiến mới",
      with: [
        "customers"
      ],
      words: [
        [
          "天气",
          "tiān qì",
          "n",
          "thời tiết"
        ],
        [
          "离开",
          "lí kāi",
          "v",
          "rời đi"
        ],
        [
          "长",
          "cháng",
          "adj",
          "dài"
        ],
        [
          "通知",
          "tōng zhī",
          "v",
          "thông báo"
        ],
        [
          "变化",
          "biàn huà",
          "n",
          "thay đổi"
        ]
      ],
      frames: [
        {
          en: "抱歉，延误是因为…",
          vi: "Xin lỗi, chậm trễ là vì …",
          structure: "抱歉，延误是因为 + 原因",
          usage: "用来解释延误的原因。"
        },
        {
          en: "我们预计在…离开。",
          vi: "Chúng tôi dự kiến sẽ rời đi vào …",
          structure: "我们预计在 + 时间 + 离开",
          usage: "用来说明预计的离开时间。"
        },
        {
          en: "可能会长一点，但…",
          vi: "Có thể sẽ lâu hơn một chút, nhưng …",
          structure: "可能会 + 形容词 + 一点，但 + 解决方案",
          usage: "用来说明可能的延误和解决方案。"
        },
        {
          en: "如果…我会通知你。",
          vi: "Nếu … tôi sẽ thông báo cho bạn.",
          structure: "如果 + 变化 + 我会通知你",
          usage: "用来说明如果有变化会通知对方。"
        }
      ],
      dialogue: [
        "您好，我们还在等待。请问为什么？",
        "抱歉，延误是因为{unit}",
        "我们什么时候可以离开？",
        "变化。天气。我们预计在八点离开。",
        "会不会晚一点？",
        "可能会长一点，但这个情况",
        "我们怎么知道？",
        "如果对讲机我会通知你。"
      ],
      roleplay: [
        "{a_person}询问延误情况",
        "Xin lỗi, giải thích lý do, giờ dự kiến mới và hứa thông báo, dùng đủ 4 mẫu câu của bài",
        "您好，我们现在应该可以动身了。请问有什么问题，什么时候可以离开？"
      ]
    },
    {
      title: "报告天气和情况",
      situation: "Báo cho {person_vi} về thời tiết và điều kiện làm việc hiện tại",
      skill: "fluency",
      focus: "Mô tả điều kiện và mức độ nguy hiểm",
      goal: "Mô tả thời tiết, tầm nhìn và đề xuất cách làm an toàn",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "能见度",
          "néng jiàn dù",
          "n",
          "tầm nhìn"
        ],
        [
          "强风",
          "qiáng fēng",
          "n",
          "gió mạnh"
        ],
        [
          "滑",
          "huá",
          "adj",
          "trơn"
        ],
        [
          "小心说明",
          "xiǎo xīn",
          "v",
          "cẩn thận"
        ],
        [
          "建议",
          "jiàn yì",
          "v",
          "đề xuất"
        ]
      ],
      frames: [
        {
          en: "外面的能见度很低，因为有…",
          vi: "Tầm nhìn bên ngoài rất thấp vì có …",
          structure: "外面的能见度很低，因为有 + nguyên nhân",
          usage: "用来描述外部条件和原因。"
        },
        {
          en: "有一阵强风从…吹来。",
          vi: "Có một cơn gió mạnh từ … thổi đến.",
          structure: "有一阵强风从 + 方向 + 吹来",
          usage: "用来描述风的方向和强度。"
        },
        {
          en: "这里的地面很滑，所以请…",
          vi: "Mặt đất ở đây rất trơn, vì vậy hãy …",
          structure: "这里的地面很滑，所以请 + 动词",
          usage: "用来提醒注意安全。"
        },
        {
          en: "是的，但我建议我们…和…",
          vi: "Đúng vậy, nhưng tôi đề xuất chúng ta … và …",
          structure: "是的，但我建议我们 + 动词 + 和 + 动词",
          usage: "用来提出建议。"
        }
      ],
      dialogue: [
        "您好吗？外面的能见度很低，因为有大雨。",
        "外面的能见度很低，因为有{unit}",
        "有一阵强风从东边吹来。",
        "小心说明。有一阵强风从八点吹来。",
        "我们应该继续吗？",
        "这里的地面很滑，所以请这个情况",
        "好的，我会注意的。谢谢你的建议。",
        "是的，但我建议我们对讲机和对讲机"
      ],
      roleplay: [
        "你的{person}询问外面的条件",
        "Báo thời tiết, tầm nhìn, gió, mặt đất và đề xuất cách làm an toàn, dùng đủ 4 mẫu câu của bài",
        "您好，您能告诉我外面的情况吗？"
      ]
    },
    {
      title: "复习：紧急响应",
      situation: "Ôn tập: trấn an {person_vi}, hỏi tình trạng người bị thương và gọi hỗ trợ",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 3",
      goal: "Trấn an, ra lệnh rõ ràng và yêu cầu hỗ trợ khẩn cấp",
      with: [
        "customers"
      ],
      words: [
        [
          "伤者",
          "shāng zhě",
          "n",
          "người bị thương"
        ],
        [
          "急救",
          "jí jiù",
          "n",
          "cấp cứu"
        ],
        [
          "楼梯",
          "lóu tī",
          "n",
          "cầu thang"
        ],
        [
          "控制",
          "kòng zhì",
          "v",
          "kiểm soát"
        ],
        [
          "保持",
          "bǎo chí",
          "v",
          "giữ"
        ]
      ],
      frames: [
        {
          en: "我知道你很害怕。伤者还醒着吗？…",
          vi: "Tôi biết bạn rất sợ. Người bị thương còn tỉnh không?",
          structure: "我知道你很害怕。伤者还醒着吗？",
          usage: "用来安慰并询问伤者的状态。"
        },
        {
          en: "好的。不要移动他。我现在在叫急救。…",
          vi: "Được rồi. Đừng di chuyển anh ấy. Tôi đang gọi cấp cứu.",
          structure: "好的。不要移动 + 伤者 + 。我现在在叫 + 急救 + 。",
          usage: "用于指示不要 di chuyển người bị thương và gọi hỗ trợ."
        },
        {
          en: "控制，我们需要在楼梯的急救车，紧急。…",
          vi: "Kiểm soát, chúng tôi cần xe cấp cứu ở cầu thang, khẩn cấp.",
          structure: "控制，我们需要在 + 地点 + 的 + 急救 + ，紧急。",
          usage: "用于向控制中心 báo cáo tình huống khẩn cấp."
        },
        {
          en: "帮助大约在五分钟内到达。请保持和他在一起。…",
          vi: "Giúp đỡ sẽ đến trong khoảng năm phút. Xin hãy ở lại với anh ấy.",
          structure: "帮助大约在 + 时间 + 内到达。请保持和 + 伤者 + 在一起。",
          usage: "用于 thông báo thời gian đến của hỗ trợ và yêu cầu giữ liên lạc với người bị thương."
        }
      ],
      dialogue: [
        "救命！我的朋友摔下楼梯了！",
        "我知道你很害怕。伤者还醒着吗？{unit}",
        "是的，但他不能站起来。",
        "好的。不要移动他。我现在在叫急救。八点",
        "请快点！",
        "控制，我们需要在楼梯的急救车，紧急。这个情况",
        "我现在该怎么办？",
        "帮助大约在五分钟内到达。请保持和他在一起。对讲机"
      ],
      roleplay: [
        "{a_person}的朋友受伤了",
        "Trấn an, hỏi tình trạng, hướng dẫn, gọi hỗ trợ và báo thời gian chờ, dùng đủ 4 mẫu câu của bài",
        "请帮忙！我的朋友在这里受伤了！他摔倒了！"
      ]
    },
    {
      title: "给出口头事件报告",
      situation: "Sau sự việc, bạn báo cáo lại đầy đủ cho {person_vi} theo trình tự thời gian",
      skill: "structure",
      focus: "Thì quá khứ đơn, trình tự thời gian",
      goal: "Kể lại sự việc theo thứ tự: thời gian, diễn biến, hành động, kết quả",
      with: [
        "managers"
      ],
      words: [
        [
          "烟雾",
          "yān wù",
          "n",
          "khói"
        ],
        [
          "厨房",
          "chú fáng",
          "n",
          "nhà bếp"
        ],
        [
          "火灾队",
          "huǒ zāi duì",
          "n",
          "đội cứu hỏa"
        ],
        [
          "小火",
          "xiǎo huǒ",
          "n",
          "lửa nhỏ"
        ],
        [
          "安全事项",
          "ān quán",
          "adj",
          "an toàn"
        ]
      ],
      frames: [
        {
          en: "大约在…时，我注意到…",
          vi: "Vào khoảng …, tôi nhận thấy …",
          structure: "大约在 + 时间 + 时，我注意到 + 现象",
          usage: "用来描述过去的事件，注意时间和现象的结合。"
        },
        {
          en: "我立刻…并…",
          vi: "Tôi ngay lập tức … và …",
          structure: "我立刻 + 动作1 + 并 + 动作2",
          usage: "描述紧急情况下的反应，强调快速行动。"
        },
        {
          en: "当…到达时，他们…",
          vi: "Khi … đến, họ …",
          structure: "当 + 事件 + 到达时，他们 + 动作",
          usage: "描述事件的后续，强调时间顺序。"
        },
        {
          en: "我们迅速行动，结果…",
          vi: "Chúng tôi hành động nhanh chóng, kết quả là …",
          structure: "我们迅速行动，结果 + 结果",
          usage: "总结事件的结果，强调行动的有效性。"
        }
      ],
      dialogue: [
        "您好。请告诉我昨晚发生了什么。",
        "大约在{unit}时，我注意到{unit}",
        "您做了什么？",
        "安全事项。小火。火灾队。厨房。烟雾。我立刻八点并八点",
        "然后呢？",
        "当这个情况到达时，他们这个情况",
        "有人受伤吗？",
        "我们迅速行动，结果对讲机"
      ],
      roleplay: [
        "您的{person}询问事件报告",
        "Báo cáo theo trình tự: thời gian, diễn biến, hành động, kết quả, dùng đủ 4 mẫu câu của bài",
        "您好，我需要您关于昨晚的报告。从头开始。"
      ]
    },
    {
      title: "与另一团队协调",
      situation: "Phối hợp với {person_vi} để chia khu vực, điểm tập kết và kênh liên lạc",
      skill: "listening",
      focus: "Chia việc rõ ràng, xác nhận lại",
      goal: "Thống nhất ai làm gì, ở đâu và liên lạc bằng cách nào",
      with: [
        "partners"
      ],
      words: [
        [
          "分配",
          "fēn pèi",
          "v",
          "phân công"
        ],
        [
          "区域说明",
          "qū yù",
          "n",
          "khu vực"
        ],
        [
          "集合",
          "jí hé",
          "n",
          "điểm tập kết"
        ],
        [
          "负责人",
          "fù zé rén",
          "n",
          "người phụ trách"
        ],
        [
          "频道",
          "pín dào",
          "n",
          "kênh"
        ]
      ],
      frames: [
        {
          en: "你的团队负责…，而我们负责…",
          vi: "Đội của bạn phụ trách …, còn đội chúng tôi phụ trách …",
          structure: "你的团队负责 + khu vực + ，而我们负责 + khu vực",
          usage: "用来说明各自的责任区域。"
        },
        {
          en: "我们用…作为集合点。",
          vi: "Chúng ta dùng … làm điểm tập kết.",
          structure: "我们用 + địa điểm + 作为集合点。",
          usage: "用来确认集合地点。"
        },
        {
          en: "你们那边谁负责…？",
          vi: "Bên bạn ai là người phụ trách…?",
          structure: "你们那边谁负责 + công việc + ？",
          usage: "用来询问对方的负责人。"
        },
        {
          en: "我们每…在…检查一次。",
          vi: "Chúng ta kiểm tra mỗi … trên … một lần.",
          structure: "我们每 + 时间 + 在 + kênh + 检查一次。",
          usage: "用来确认联系的频率。"
        }
      ],
      dialogue: [
        "你好。你想怎么分配工作？",
        "你的团队负责{unit}，而我们负责{unit}",
        "好的。我们应该在哪里集合？",
        "负责人。区域说明。我们用八点作为集合点。",
        "很好。我会带领我的团队。",
        "你们那边谁负责这个情况？",
        "是明。他用频道四。",
        "我们每对讲机在对讲机检查一次。"
      ],
      roleplay: [
        "你在另一队的联系人",
        "Chia khu vực, chọn điểm tập kết, hỏi người phụ trách và hẹn lịch liên lạc, dùng đủ 4 mẫu câu của bài",
        "你好，我们来帮忙。我们应该怎么分配工作？"
      ]
    },
    {
      title: "在任务前简报团队",
      situation: "Phổ biến kế hoạch và phân công cho {person_vi} trước khi làm nhiệm vụ",
      skill: "fluency",
      focus: "Kế hoạch, vai trò, lưu ý an toàn",
      goal: "Nói kế hoạch, giao vai trò và nhắc 1 lưu ý an toàn",
      with: [
        "colleagues"
      ],
      words: [
        [
          "计划",
          "jì huà",
          "n",
          "kế hoạch"
        ],
        [
          "角色说明",
          "jué sè",
          "n",
          "vai trò"
        ],
        [
          "提醒",
          "tí xǐng",
          "v",
          "nhắc nhở"
        ],
        [
          "入口",
          "rù kǒu",
          "n",
          "cổng vào"
        ],
        [
          "配对",
          "pèi duì",
          "v",
          "chia cặp"
        ]
      ],
      frames: [
        {
          en: "大家都在这里。计划是…",
          vi: "Chúng ta đều ở đây. Kế hoạch là …",
          structure: "大家都在这里。计划是 + 具体内容",
          usage: "用来介绍计划的句子结构。计划是 + 动作."
        },
        {
          en: "我的工作是…在…",
          vi: "Công việc của tôi là … tại …",
          structure: "我的工作是 + 动作 + 在 + 地点",
          usage: "用来说明个人的职责。我的工作是 + 角色 + 在 + 位置."
        },
        {
          en: "我们将配对工作，所以…",
          vi: "Chúng ta sẽ làm việc theo cặp, vì vậy …",
          structure: "我们将配对工作，所以 + 具体内容",
          usage: "用来强调团队合作的重要性。我们将配对工作，所以 + 动作."
        },
        {
          en: "记得每…保持联系。",
          vi: "Nhớ giữ liên lạc mỗi …",
          structure: "记得每 + 时间 + 保持联系",
          usage: "用来提醒团队成员保持沟通。记得每 + 时间 + 保持联系."
        }
      ],
      dialogue: [
        "大家好。我们要进行任务简报。计划是什么？",
        "大家都在这里。计划是{unit}",
        "我的工作是什么？",
        "入口。提醒。角色说明。我的工作是八点在八点",
        "我们会单独工作吗？",
        "我们将配对工作，所以这个情况",
        "还有其他事项吗？",
        "记得每对讲机保持联系。"
      ],
      roleplay: [
        "正在等待简报的{a_person}",
        "Nói kế hoạch, giao nhiệm vụ, cách chia cặp và nhắc lưu ý an toàn, dùng đủ 4 mẫu câu của bài",
        "大家好，准备好了吗？告诉我们计划。我们每个人要做什么？"
      ]
    },
    {
      title: "拒绝不安全的请求",
      situation: "{Person_vi} yêu cầu điều không an toàn, bạn từ chối lịch sự và đưa phương án khác",
      skill: "politeness",
      focus: "Từ chối lịch sự, giải thích, đưa lựa chọn",
      goal: "Từ chối yêu cầu không an toàn và đề xuất cách khác",
      with: [
        "customers"
      ],
      words: [
        [
          "火灾队说明",
          "huǒ zāi duì",
          "n",
          "đội cứu hỏa"
        ],
        [
          "名字说明",
          "míng zì",
          "n",
          "tên"
        ],
        [
          "危险",
          "wēi xiǎn",
          "adj",
          "nguy hiểm"
        ],
        [
          "规则",
          "guī zé",
          "n",
          "quy định"
        ],
        [
          "电话",
          "diàn huà",
          "n",
          "số điện thoại"
        ]
      ],
      frames: [
        {
          en: "我很抱歉，我不能让你进来。因为…",
          vi: "Tôi rất xin lỗi, tôi không thể cho bạn vào. Bởi vì …",
          structure: "我很抱歉，我不能让你进来。因为 + 理由",
          usage: "用于礼貌地拒绝请求，解释原因。"
        },
        {
          en: "你可以在…之后再进来。",
          vi: "Bạn có thể vào lại sau khi …",
          structure: "你可以在 + 时间 + 之后再进来。",
          usage: "用于提供替代方案和时间。"
        },
        {
          en: "我能做的是…",
          vi: "Điều tôi có thể làm là …",
          structure: "我能做的是 + 提供的选项。",
          usage: "用于说明可以提供的帮助或选择。"
        },
        {
          en: "规则说…",
          vi: "Quy định nói rằng …",
          structure: "规则说 + 具体内容。",
          usage: "用于引用规则或政策。"
        }
      ],
      dialogue: [
        "您好，我能进来吗？我把手机落在里面了。",
        "我很抱歉，我不能让你进来。因为{unit}",
        "只需要一分钟！",
        "电话。危险。名字说明。火灾队说明。你可以在八点之后再进来。",
        "那我该怎么做？",
        "我能做的是这个情况",
        "那我什么时候可以再进去？",
        "规则说对讲机"
      ],
      roleplay: [
        "{a_person}想要做一些不安全的事情",
        "Từ chối lịch sự, giải thích quy định, đưa phương án khác và hẹn thời điểm, dùng đủ 4 mẫu câu của bài",
        "请让我进来一分钟。我的电脑在里面！"
      ]
    },
    {
      title: "演习后的总结",
      situation: "Sau buổi diễn tập, rút kinh nghiệm cùng {person_vi}: điều làm tốt và điều cần cải thiện",
      skill: "listening",
      focus: "Nhận xét điểm tốt, điểm cần sửa",
      goal: "Nêu 1 điểm làm tốt, 1 điểm cần cải thiện và đề xuất cho lần sau",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "沟通",
          "gōu tōng",
          "n",
          "giao tiếp"
        ],
        [
          "疏散",
          "shū sàn",
          "v",
          "di tản"
        ],
        [
          "错误",
          "cuò wù",
          "n",
          "sai lầm"
        ],
        [
          "建议说明",
          "jiàn yì",
          "v",
          "đề xuất"
        ],
        [
          "地图",
          "dì tú",
          "n",
          "bản đồ"
        ]
      ],
      frames: [
        {
          en: "我认为沟通…做得很好，因为…",
          vi: "Tôi nghĩ giao tiếp… đã làm rất tốt, vì…",
          structure: "我认为 + 名词 + 做得很好，因为 + 原因",
          usage: "用于表达对某个方面的积极评价。"
        },
        {
          en: "疏散…太慢了。花了…",
          vi: "Di tản… quá chậm. Mất…",
          structure: "疏散 + 名词 + 太慢了。花了 + 时间",
          usage: "用于指出某个过程的不足之处。"
        },
        {
          en: "有些人不知道…，所以…",
          vi: "Một số người không biết… nên…",
          structure: "有些人不知道 + 名词 + ，所以 + 结果",
          usage: "用于说明问题的原因。"
        },
        {
          en: "下次，我们应该…",
          vi: "Lần sau, chúng ta nên…",
          structure: "下次，我们应该 + 动词",
          usage: "用于提出改进建议。"
        }
      ],
      dialogue: [
        "今天的演习怎么样？",
        "我认为沟通{unit}做得很好，因为{unit}",
        "很好。我们可以改进什么？",
        "地图。错误。疏散八点太慢了。花了八点",
        "为什么会这样？",
        "有些人不知道这个情况，所以这个情况",
        "你有什么建议说明？",
        "下次，我们应该对讲机"
      ],
      roleplay: [
        "你的{person}在演习后",
        "Nêu điểm tốt, điểm cần cải thiện, nguyên nhân và đề xuất cho lần sau, dùng đủ 4 mẫu câu của bài",
        "演习结束了。告诉我，你觉得怎么样？有什么做得好的？"
      ]
    },
    {
      title: "报告设备问题",
      situation: "Thiết bị bị hỏng, bạn báo cho {person_vi} và đề xuất cách xử lý",
      skill: "vocabulary",
      focus: "Mô tả hỏng hóc ngắn gọn",
      goal: "Báo thiết bị hỏng, đề xuất thay và giải pháp tạm thời",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "故障",
          "gù zhàng",
          "n",
          "hỏng hóc"
        ],
        [
          "充电",
          "chōng diàn",
          "v",
          "sạc"
        ],
        [
          "替换",
          "tì huàn",
          "v",
          "thay thế"
        ],
        [
          "临时",
          "lín shí",
          "adj",
          "tạm thời"
        ],
        [
          "解决方案",
          "jiě jué fāng àn",
          "n",
          "giải pháp"
        ]
      ],
      frames: [
        {
          en: "对不起，我的…坏了。",
          vi: "Xin lỗi, thiết bị của tôi… bị hỏng.",
          structure: "对不起，我的 + 设备 + 坏了。",
          usage: "用于报告设备故障。"
        },
        {
          en: "这个…不能…，所以…",
          vi: "Cái này… không thể… nên…",
          structure: "这个 + 设备 + 不能 + 动作 + ，所以 + 解决方案。",
          usage: "用于描述故障和原因。"
        },
        {
          en: "我们需要在…之前替换…",
          vi: "Chúng ta cần thay thế… trước…",
          structure: "我们需要在 + 时间 + 之前 + 替换 + 设备。",
          usage: "用于提出替换设备的建议。"
        },
        {
          en: "在那之前，我可以用…作为…",
          vi: "Cho đến lúc đó, tôi có thể dùng… như là…",
          structure: "在那之前，我可以用 + 设备 + 作为 + 临时解决方案。",
          usage: "用于提供临时解决方案。"
        }
      ],
      dialogue: [
        "你好，为什么你没有在电台上回答？",
        "对不起，我的{unit}坏了。",
        "它有什么问题？",
        "解决方案。临时。充电。故障。这个八点不能八点，所以八点",
        "我们有另一个吗？",
        "我们需要在这个情况之前替换这个情况",
        "好的。我现在就订购一个。",
        "在那之前，我可以用对讲机作为对讲机"
      ],
      roleplay: [
        "你的{person}没有联系到你",
        "Báo thiết bị hỏng, mô tả lỗi, đề xuất thay và giải pháp tạm thời, dùng đủ 4 mẫu câu của bài",
        "我给你打了三次电话。发生了什么事？"
      ]
    },
    {
      title: "复习：报告和计划",
      situation: "Ôn tập: báo cáo sự việc theo trình tự và đề xuất kế hoạch an toàn với {person_vi}",
      skill: "fluency",
      focus: "Phản xạ linh hoạt nhiều tình huống",
      goal: "Báo cáo sự việc theo trình tự và đề xuất kế hoạch xử lý",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "卡车",
          "kǎ chē",
          "n",
          "xe tải"
        ],
        [
          "出口",
          "chū kǒu",
          "n",
          "lối ra"
        ],
        [
          "拒绝",
          "jù jué",
          "v",
          "từ chối"
        ],
        [
          "标志",
          "biāo zhì",
          "n",
          "biển báo"
        ],
        [
          "关闭说明",
          "guān bì",
          "v",
          "đóng lại"
        ]
      ],
      frames: [
        {
          en: "早上…我看到…",
          vi: "Vào buổi sáng… tôi thấy…",
          structure: "早上 + 时间 + 我看到 + 事情",
          usage: "描述早上的情况，使用时间和观察到的事情。"
        },
        {
          en: "我问…让…，但是…",
          vi: "Tôi hỏi… để… nhưng…",
          structure: "我问 + 人 + 让 + 事情 + ，但是 + 结果",
          usage: "描述询问和结果的情况。"
        },
        {
          en: "现在不安全…，所以…",
          vi: "Bây giờ không an toàn… vì vậy…",
          structure: "现在不安全 + 事情 + ，所以 + 结果",
          usage: "描述当前的安全情况和应对措施。"
        },
        {
          en: "我的计划是…直到…",
          vi: "Kế hoạch của tôi là… cho đến khi…",
          structure: "我的计划是 + 行动 + 直到 + 事情",
          usage: "描述计划和时间的安排。"
        }
      ],
      dialogue: [
        "早上好，{person}。今天早上在门口发生了什么？",
        "早上{unit}我看到{unit}",
        "你做了什么？",
        "关闭说明。标志。拒绝。卡车。我问八点让八点，但是八点",
        "出口还开着吗？",
        "现在不安全这个情况，所以这个情况",
        "那现在怎么办？",
        "我的计划是对讲机直到对讲机"
      ],
      roleplay: [
        "你的{person}在事件之后",
        "Báo cáo sự việc theo trình tự và đề xuất kế hoạch xử lý an toàn, dùng đủ 4 mẫu câu của bài",
        "您好，早上好。请告诉我今天早上门口的情况。"
      ]
    },
    {
      title: "真实案例：值班中的严重事件",
      situation: "Một sự cố nghiêm trọng xảy ra: bạn báo cáo, đọc lại chỉ thị và cập nhật tình hình cho {person_vi}",
      skill: "listening",
      focus: "Báo cáo ngắn, đọc lại, cập nhật liên tục",
      goal: "Báo sự cố, đọc lại chỉ thị và cập nhật tình hình rõ ràng",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "泄漏",
          "xiè lòu",
          "n",
          "rò rỉ"
        ],
        [
          "请求说明",
          "qǐng qiú",
          "v",
          "yêu cầu"
        ],
        [
          "撤离",
          "chè lí",
          "v",
          "rời khỏi"
        ],
        [
          "更新事项",
          "gēng xīn",
          "v",
          "cập nhật"
        ],
        [
          "情况",
          "qíng kuàng",
          "n",
          "tình hình"
        ]
      ],
      frames: [
        {
          en: "控制中心，我们在…有泄漏。请求说明…",
          vi: "Trung tâm điều khiển, chúng tôi có một sự cố… Yêu cầu…",
          structure: "控制中心，我们在 + 地点 + 有 + 名词。请求说明 + 动词。",
          usage: "用于报告紧急情况，描述地点和请求帮助。"
        },
        {
          en: "复制，撤离…并移动所有人…",
          vi: "Sao chép, rời khỏi… và di chuyển mọi người…",
          structure: "复制，撤离 + 地点 + 并移动所有人 + 数量。",
          usage: "用于指示撤离和安全措施。"
        },
        {
          en: "更新事项：…是…，而…",
          vi: "Cập nhật:… là… và…",
          structure: "更新事项： + 名词 + 是 + 状态 + ，而 + 状态。",
          usage: "用于更新情况和状态。"
        },
        {
          en: "复制。等待…",
          vi: "Sao chép. Chờ…",
          structure: "复制。等待 + 名词。",
          usage: "用于确认和等待进一步的指示。"
        }
      ],
      dialogue: [
        "控制中心，报告你们的情况。结束。",
        "控制中心，我们在{unit}有泄漏。请求说明{unit}",
        "复制，撤离区域并移动所有人五十米远。结束。",
        "复制，撤离八点并移动所有人八点",
        "正确，救援队正在赶来。更新事项我五分钟后。结束。",
        "更新事项：这个情况是这个情况，而这个情况",
        "干得好。等待救援队。结束。",
        "复制。等待对讲机"
      ],
      roleplay: [
        "你的{person}在紧急情况下",
        "Báo cáo tình hình, đọc lại chỉ thị và cập nhật tình hình cho {person_vi}, dùng đủ 4 mẫu câu của bài",
        "控制中心，我们有报告说您的区域有问题。报告。结束。"
      ]
    },
    {
      title: "最终：从开始到报告的完整事件",
      situation: "Tổng kết: xử lý trọn một sự cố với {person_vi}, từ báo cáo ban đầu, đọc lại chỉ thị đến báo cáo cuối",
      skill: "fluency",
      focus: "Vận dụng mọi mẫu câu đã học",
      goal: "Tự tin xử lý và báo cáo một sự cố trong 2–3 phút",
      with: [
        "managers",
        "partners"
      ],
      words: [
        [
          "报警",
          "bào jǐng",
          "v",
          "báo động"
        ],
        [
          "玻璃",
          "bō li",
          "n",
          "kính"
        ],
        [
          "受伤说明",
          "shòu shāng",
          "v",
          "bị thương"
        ],
        [
          "确认说明",
          "quèrèn",
          "v",
          "xác nhận"
        ],
        [
          "到达",
          "dàodá",
          "v",
          "đến nơi"
        ]
      ],
      frames: [
        {
          en: "这是… 报警在…响起。结束。",
          vi: "Đây là… Báo động đã vang lên ở… Kết thúc.",
          structure: "这是 + 事件 + 报警在 + 地点 + 响起。结束。",
          usage: "用来报告事件的开始，说明报警的时间和地点。"
        },
        {
          en: "有破碎的…，还有一个人…受伤说明。结束。",
          vi: "Có một cái… bị vỡ, và một người… bị thương. Kết thúc.",
          structure: "有 + 破碎的 + 名词 + ，还有一个人 + 动词 + 受伤说明。结束。",
          usage: "用来描述现场情况，说明受伤人员的状况。"
        },
        {
          en: "明白了。我会和…待在一起，直到…到达。结束。",
          vi: "Đã hiểu. Tôi sẽ ở với… cho đến khi… đến. Kết thúc.",
          structure: "明白了。我会和 + 受伤说明者 + 待在一起，直到 + 支援 + 到达。结束。",
          usage: "用来确认行动计划，说明将与受伤者保持联系。"
        },
        {
          en: "完整报告：在…，我…，还有…",
          vi: "Báo cáo đầy đủ: vào lúc…, tôi… và…",
          structure: "完整报告：在 + 时间 + ，我 + 动作 + ，还有 + 事件。结束。",
          usage: "用来总结事件的详细信息，提供完整的报告。"
        }
      ],
      dialogue: [
        "控制。请说。结束。",
        "这是{unit} 报警在{unit}响起。结束。",
        "收到。你看到什么？结束。",
        "确认说明。玻璃。有破碎的八点，还有一个人八点受伤说明。结束。",
        "收到。支援正在到达。和受伤说明者待在一起。结束。",
        "明白了。我会和这个情况待在一起，直到这个情况到达。结束。",
        "很好。稍后给我完整报告。",
        "完整报告：在对讲机，我对讲机，还有对讲机"
      ],
      roleplay: [
        "你的{person}处理事件",
        "Báo động, mô tả hiện trường, xác nhận lệnh và báo cáo cuối, dùng đủ 4 mẫu câu của bài",
        "控制在这里。我们收到了来自你区域的报警。发生了什么？结束。"
      ]
    }
  ]
};

import type { Cluster } from "@/domain/curriculum/types";

export const techZh: Cluster = {
  id: "tech",
  label: "Công nghệ",
  summary: "họp nhanh hằng ngày, báo lỗi, làm rõ yêu cầu, giải thích kỹ thuật cho người không chuyên và demo sản phẩm",
  people: {
    customers: [
      "用户",
      "khách hàng"
    ],
    partners: [
      "合作伙伴",
      "đối tác"
    ],
    managers: [
      "经理",
      "quản lý"
    ],
    colleagues: [
      "同事",
      "đồng nghiệp"
    ]
  },
  vars: {
    system: "应用"
  },
  days: [
    {
      title: "向新团队自我介绍",
      situation: "Ngày đầu vào dự án, giới thiệu bản thân với {person_vi} và cả nhóm",
      skill: "reflex",
      focus: "Tự giới thiệu ngắn gọn, tự tin",
      goal: "Giới thiệu tên, vị trí, kinh nghiệm và việc sẽ làm trong 3–4 câu",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "背景",
          "bèi jǐng",
          "n",
          "kinh nghiệm, nền tảng chuyên môn"
        ],
        [
          "上一家公司",
          "shàng yī jiā gōng sī",
          "phr",
          "công ty trước đây"
        ],
        [
          "主要",
          "zhǔ yào",
          "adv",
          "chủ yếu"
        ],
        [
          "负责",
          "fù zé",
          "v",
          "phụ trách"
        ],
        [
          "结识",
          "jié shí",
          "v",
          "làm quen, tìm hiểu"
        ]
      ],
      frames: [
        {
          en: "大家好，我叫…，我是…。",
          vi: "Chào mọi người, tôi tên là … và tôi là …",
          structure: "大家好，我叫 + tên，我是 + vị trí",
          usage: "Giới thiệu với cả nhóm. 是 + chức danh, không dùng mạo từ kiểu tiếng Anh."
        },
        {
          en: "在此之前，我在…工作了…。",
          vi: "Trước đây, tôi làm ở … trong …",
          structure: "在此之前，我在 + nơi + 工作了 + thời gian",
          usage: "了 kết thúc giai đoạn đã qua. 在 + công ty đứng trước 工作."
        },
        {
          en: "在这里，我负责…。",
          vi: "Ở đây, tôi sẽ phụ trách …",
          structure: "在这里，我负责 + việc / hệ thống",
          usage: "负责 đi thẳng với danh từ. Có thể dùng placeholder {system}."
        },
        {
          en: "我很期待跟…一起工作。",
          vi: "Tôi mong được làm việc cùng …",
          structure: "我很期待 + 跟 + người + 一起工作",
          usage: "跟…一起 = cùng với ai. Câu kết lịch sự sau khi giới thiệu."
        }
      ],
      dialogue: [
        "欢迎加入团队！能向大家介绍一下自己吗？",
        "好的。大家好，我叫阿南，我是{a_job}。",
        "很高兴认识你，阿南。说说你的背景吧。",
        "在此之前，我在上一家公司工作了四年，主要做银行项目。",
        "很好。在这个项目你做什么？",
        "在这里，我负责{system}。",
        "太好了，欢迎加入。",
        "谢谢。我很期待跟大家一起工作，也想尽快结识大家。"
      ],
      roleplay: [
        "团队会议上你的新{person}",
        "Giới thiệu tên, vị trí, kinh nghiệm trước đây và việc sẽ phụ trách; dùng đủ 4 mẫu câu của bài",
        "你好！你是新人吧？请简单介绍一下自己。"
      ]
    },
    {
      title: "做站会汇报",
      situation: "Báo cáo nhanh trong buổi họp đầu ngày với {person_vi}: hôm qua làm gì, hôm nay làm gì, có vướng mắc gì",
      skill: "structure",
      focus: "Báo cáo theo 3 ý: hôm qua, hôm nay, vướng mắc",
      goal: "Báo cáo đầu ngày ngắn gọn trong 3 câu",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "站会",
          "zhàn huì",
          "n",
          "buổi họp nhanh đầu ngày"
        ],
        [
          "进度",
          "jìn dù",
          "n",
          "tiến độ"
        ],
        [
          "收尾",
          "shōu wěi",
          "v",
          "hoàn tất, làm nốt"
        ],
        [
          "阻塞",
          "zǔ sè",
          "n",
          "vướng mắc làm việc bị chặn"
        ],
        [
          "按期",
          "àn qī",
          "phr",
          "đúng tiến độ, đúng hạn"
        ]
      ],
      frames: [
        {
          en: "昨天我完成了…。",
          vi: "Hôm qua tôi đã làm xong …",
          structure: "昨天我完成了 + công việc",
          usage: "了 báo việc đã xong hôm qua. Nêu cụ thể, không kể dài."
        },
        {
          en: "今天我打算…。",
          vi: "Hôm nay tôi sẽ …",
          structure: "今天我打算 + động từ",
          usage: "打算 + động từ nói kế hoạch trong ngày. Thường không thêm 了."
        },
        {
          en: "我被…卡住了。",
          vi: "Tôi đang bị vướng vì …",
          structure: "我被 + nguyên nhân + 卡住了",
          usage: "被 báo bị động: ai/việc gây vướng. 卡住了 = bị kẹt."
        },
        {
          en: "我预计…前可以完成…。",
          vi: "Tôi đang đúng tiến độ để xong … trước …",
          structure: "我预计 + thời hạn + 前可以完成 + việc",
          usage: "前 = trước mốc thời gian. Trấn an tiến độ vẫn 按期."
        }
      ],
      dialogue: [
        "好了，该你做站会汇报了。进度怎么样？",
        "昨天我完成了对{system}的第一轮测试。",
        "不错。接下来呢？",
        "今天我打算收尾最后两个小任务。",
        "有阻塞吗？",
        "有一个。我被另一个团队缺数据卡住了。",
        "好，我去跟他们谈。还能按期吗？",
        "能。我预计周四前可以完成这项工作。"
      ],
      roleplay: [
        "每日站会上的{person}",
        "Báo cáo hôm qua, hôm nay, một vướng mắc và tiến độ; dùng đủ 4 mẫu câu của bài",
        "早上好。开始站会吧。你昨天做了什么？"
      ]
    },
    {
      title: "描述常见技术问题",
      situation: "Dùng từ vựng cơ bản để mô tả với {person_vi} các lỗi thường gặp của {system}",
      skill: "vocabulary",
      focus: "Từ vựng mô tả lỗi kỹ thuật",
      goal: "Mô tả hiện tượng lỗi, thời điểm và những gì đã thử",
      with: [
        "colleagues",
        "customers"
      ],
      words: [
        [
          "很慢",
          "hěn màn",
          "adj",
          "rất chậm"
        ],
        [
          "崩溃",
          "bēng kuì",
          "v",
          "bị sập, tự tắt"
        ],
        [
          "报错",
          "bào cuò",
          "v",
          "hiện thông báo lỗi"
        ],
        [
          "登录",
          "dēng lù",
          "v",
          "đăng nhập"
        ],
        [
          "重启",
          "chóng qǐ",
          "v",
          "khởi động lại"
        ]
      ],
      frames: [
        {
          en: "从…起一直很慢。",
          vi: "Nó bị chậm từ …",
          structure: "从 + mốc + 起一直很慢",
          usage: "从…起 chỉ bắt đầu từ thời điểm đến giờ. Không dùng khoảng thời gian sau 从."
        },
        {
          en: "我试着…时会出现报错。",
          vi: "Tôi thấy thông báo lỗi khi cố …",
          structure: "我试着 + động từ + 时会出现报错",
          usage: "试着 + động từ = thử làm. 时 báo thời điểm xuất hiện lỗi."
        },
        {
          en: "有时候会卡住，我得…。",
          vi: "Thỉnh thoảng nó bị treo và tôi phải …",
          structure: "有时候会 + động từ，我得 + xử lý",
          usage: "有时候 = thỉnh thoảng. 得 = phải làm gì."
        },
        {
          en: "我已经试过…，但是…。",
          vi: "Tôi đã thử …, nhưng …",
          structure: "我已经试过 + cách，但是 + kết quả",
          usage: "已经 + 试过 báo đã thử. Nói rõ đã tự xử lý gì."
        }
      ],
      dialogue: [
        "怎么了？你看起来有点担心。",
        "我在用{system}时遇到问题。从九点起一直很慢。",
        "崩溃了吗？",
        "还没有，但我试着登录时会出现报错。",
        "会完全不能用吗？",
        "有时候会卡住，我得等几分钟。",
        "你重启电脑了吗？",
        "试过了。我已经试过重启两次，但是问题还在。"
      ],
      roleplay: [
        "询问出了什么事的{a_person}",
        "Mô tả lỗi: hiện tượng, thời điểm, thông báo lỗi và đã thử gì; dùng đủ 4 mẫu câu của bài",
        "嘿，是不是出问题了？你看起来很紧张。"
      ]
    },
    {
      title: "清楚报缺陷",
      situation: "Báo lỗi cho {person_vi}: lỗi gì, xảy ra khi nào và kết quả mong đợi",
      skill: "structure",
      focus: "Báo lỗi theo mẫu: khi nào, mong đợi, thực tế",
      goal: "Mô tả lỗi, khi nào xảy ra, kết quả mong đợi và thực tế",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "缺陷",
          "quē xiàn",
          "n",
          "lỗi phần mềm"
        ],
        [
          "每次",
          "měi cì",
          "phr",
          "mỗi lần, lần nào cũng"
        ],
        [
          "预期结果",
          "yù qī jié guǒ",
          "n",
          "kết quả mong đợi"
        ],
        [
          "实际结果",
          "shí jì jié guǒ",
          "n",
          "kết quả thực tế"
        ],
        [
          "截图",
          "jié tú",
          "n",
          "ảnh chụp màn hình"
        ]
      ],
      frames: [
        {
          en: "我今天上午在…发现了一个缺陷。",
          vi: "Tôi phát hiện một lỗi ở …",
          structure: "我今天在 + hệ thống + 发现了一个缺陷",
          usage: "在 + nơi chỉ phần mềm bị lỗi. Mở đầu báo lỗi rõ ràng."
        },
        {
          en: "每次我…都会发生。",
          vi: "Lần nào tôi … cũng bị",
          structure: "每次我 + động từ + 都会发生",
          usage: "每次 + hành động báo lỗi lặp lại. 都 nhấn mỗi lần đều vậy."
        },
        {
          en: "预期结果是…，但实际结果是…。",
          vi: "Kết quả mong đợi là …, nhưng kết quả thực tế là …",
          structure: "预期结果是 + A，但实际结果是 + B",
          usage: "Mẫu chuẩn báo lỗi. Nói ngắn, so sánh rõ mong đợi và thực tế."
        },
        {
          en: "我会把…发给你，附上…。",
          vi: "Tôi sẽ gửi anh/chị … kèm …",
          structure: "我会把 + tài liệu + 发给你，附上 + đính kèm",
          usage: "把 + tân ngữ + 发给你: cấu trúc 把 khi gửi vật cụ thể."
        }
      ],
      dialogue: [
        "你说有问题。是什么？",
        "我今天上午在{system}发现了一个缺陷。",
        "好。什么时候发生？",
        "每次我保存大文件都会发生。",
        "应该发生什么，现在呢？",
        "预期结果是成功提示，但实际结果是空白屏幕。",
        "明白了。能给我看吗？",
        "可以。我会把步骤发给你，附上截图。"
      ],
      roleplay: [
        "需要缺陷细节的{a_person}",
        "Báo lỗi: ở đâu, khi nào xảy ra, kết quả mong đợi và thực tế; dùng đủ 4 mẫu câu của bài",
        "我收到你关于问题的消息了。请多说一点。"
      ]
    },
    {
      title: "向{a_person}求助",
      situation: "Lịch sự nhờ {person_vi} hỗ trợ khi bạn bị kẹt một vấn đề kỹ thuật",
      skill: "politeness",
      focus: "Nhờ giúp lịch sự, nói rõ đã thử gì",
      goal: "Hỏi người kia có thời gian không, mô tả vấn đề và cảm ơn",
      with: [
        "colleagues",
        "partners"
      ],
      words: [
        [
          "卡壳",
          "kǎ qià",
          "v",
          "bị kẹt, bế tắc"
        ],
        [
          "设置",
          "shè zhì",
          "n",
          "phần cài đặt"
        ],
        [
          "看一下",
          "kàn yī xià",
          "phr",
          "xem qua, xem giúp"
        ],
        [
          "新眼光",
          "xīn yǎn guāng",
          "n",
          "góc nhìn mới của người khác"
        ],
        [
          "感激",
          "gǎn jī",
          "v",
          "cảm kích, trân trọng"
        ]
      ],
      frames: [
        {
          en: "你有空…吗？",
          vi: "Anh/chị có một phút để … không?",
          structure: "你有空 + động từ + 吗？",
          usage: "有空 = có thời gian rảnh. Mở lời nhờ giúp lịch sự."
        },
        {
          en: "我在…上卡壳了。",
          vi: "Tôi đang bị kẹt ở …",
          structure: "我在 + vấn đề + 上卡壳了",
          usage: "在 + vấn đề + 上 chỉ chỗ bị kẹt. 了 báo trạng thái hiện tại."
        },
        {
          en: "你能帮我看一下…吗？",
          vi: "Anh/chị xem giúp tôi … được không?",
          structure: "你能帮我看一下 + đối tượng + 吗？",
          usage: "帮我 + động từ: nhờ làm giúp. 看一下 nhẹ hơn ra lệnh."
        },
        {
          en: "我真的很感激…。",
          vi: "Tôi thật sự cảm kích …",
          structure: "我真的很感激 + điều được giúp",
          usage: "很 + 感激 sâu hơn 谢谢. Có thể nói 你的帮助."
        }
      ],
      dialogue: [
        "嗨，什么事？",
        "嗨。你有空帮我一下吗？",
        "当然。什么问题？",
        "我在{system}的连接问题上卡壳了。我试了两个办法，都不行。",
        "嗯，也许跟设置有关。",
        "也许。你能帮我看一下设置吗？我需要新眼光。",
        "当然。我看看。啊，这个数字错了。",
        "太好了，谢谢！我真的很感激你的帮助。"
      ],
      roleplay: [
        "很忙的{person}",
        "Hỏi người kia có thời gian không, nói đang kẹt ở đâu, nhờ xem giúp và cảm ơn; dùng đủ 4 mẫu câu của bài",
        "嗨，我有点忙，不过说吧。什么事？"
      ]
    },
    {
      title: "复习：站会、报错与求助",
      situation: "{Person_vi} giao một việc mới, bạn nghe và hỏi lại để hiểu rõ phạm vi và thời hạn",
      skill: "listening",
      focus: "Hỏi lại để làm rõ yêu cầu",
      goal: "Hỏi lại ít nhất 3 câu để làm rõ phạm vi, mức ưu tiên và thời hạn",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "搭建",
          "dā jiàn",
          "v",
          "thiết lập, cài đặt"
        ],
        [
          "快完成了",
          "kuài wán chéng le",
          "phr",
          "gần xong"
        ],
        [
          "错误日志",
          "cuò wù rì zhì",
          "n",
          "nhật ký lỗi"
        ],
        [
          "权限",
          "quán xiàn",
          "n",
          "quyền, sự cho phép"
        ],
        [
          "解除阻塞",
          "jiě chú zǔ sè",
          "phr",
          "gỡ vướng, mở khóa"
        ]
      ],
      frames: [
        {
          en: "昨天我在做…，快完成了。",
          vi: "Hôm qua tôi làm …, và việc đó gần xong rồi.",
          structure: "昨天我在做 + việc，快完成了",
          usage: "在做 báo việc đang làm hôm qua. 快完成了 = sắp xong."
        },
        {
          en: "我发现一个问题：我一…就…。",
          vi: "Tôi phát hiện một vấn đề: khi tôi …, thì …",
          structure: "我发现一个问题：我一 + động từ + 就 + kết quả",
          usage: "一…就… báo ngay khi làm thì lỗi xảy ra. Ngắn gọn trong站会."
        },
        {
          en: "我在等…给的…。",
          vi: "Tôi đang chờ … từ …",
          structure: "我在等 + người + 给的 + thứ cần",
          usage: "在等 + 给的: chờ ai cấp gì. Nêu vướng khách quan."
        },
        {
          en: "你今天能帮我…吗？",
          vi: "Anh/chị có thể giúp tôi … hôm nay không?",
          structure: "你今天能帮我 + động từ + 吗？",
          usage: "能帮我 + động từ nhờ việc cụ thể trong ngày."
        }
      ],
      dialogue: [
        "早上好。你的更新是什么？",
        "昨天我在做新测试的搭建，快完成了。",
        "不错。有问题吗？",
        "有。我发现一个问题：我一运行测试就停下。我查了错误日志。",
        "知道原因吗？",
        "还不清楚。我在等安全团队给的权限。",
        "好。我能帮什么？",
        "能。你今天能帮我解除阻塞吗？也许你能给他们打电话。"
      ],
      roleplay: [
        "每日站会上的{person}",
        "Báo cáo đầu ngày, mô tả một lỗi, nêu việc đang chờ và nhờ hỗ trợ; dùng đủ 4 mẫu câu của bài",
        "早上好！快速站会。你昨天做了什么？"
      ]
    },
    {
      title: "弄清一项新任务",
      situation: "Ôn tập: báo cáo đầu ngày, mô tả lỗi, nhờ hỗ trợ và làm rõ việc được giao với {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 1",
      goal: "Báo cáo đầu ngày, mô tả một lỗi và nhờ hỗ trợ",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "整个",
          "zhěng gè",
          "adj",
          "toàn bộ"
        ],
        [
          "高峰时段",
          "gāo fēng shí duàn",
          "n",
          "giờ cao điểm"
        ],
        [
          "范围",
          "fàn wéi",
          "n",
          "phạm vi công việc"
        ],
        [
          "优先级",
          "yōu xiān jí",
          "n",
          "mức ưu tiên"
        ],
        [
          "截止日期",
          "jié zhǐ rì qī",
          "n",
          "hạn chót"
        ]
      ],
      frames: [
        {
          en: "您的意思是…还是…？",
          vi: "Ý anh/chị là … hay là …?",
          structure: "您的意思是 + A + 还是 + B？",
          usage: "意思是 hỏi lại để chắc hiểu đúng. 还是 cho hai lựa chọn."
        },
        {
          en: "我想确认一下，…算在范围内吗？",
          vi: "Cho tôi hỏi rõ, … có nằm trong phạm vi công việc không?",
          structure: "我想确认一下，+ việc + 算在范围内吗？",
          usage: "确认一下 làm câu hỏi mềm. 算在 = được tính vào."
        },
        {
          en: "这件事比…优先级更高吗？",
          vi: "Việc này có ưu tiên hơn … không?",
          structure: "这件事比 + việc khác + 优先级更高吗？",
          usage: "比 + A + 更高 so sánh ưu tiên. Không nói 更优先."
        },
        {
          en: "您最晚什么时候需要…？",
          vi: "Anh/chị cần … trước khi nào?",
          structure: "您最晚什么时候需要 + việc？",
          usage: "最晚什么时候 hỏi hạn chót. Khác 什么时候 chỉ hỏi lúc nào."
        }
      ],
      dialogue: [
        "我需要你让{system}更快一点。",
        "好。您的意思是整个系统还是只改一部分？",
        "主要是早上高峰时段慢的那一块。",
        "明白。我想确认一下，测试算在范围内吗？",
        "算，请你也测试一下。",
        "好的。这件事比我现在的任务优先级更高吗？",
        "是的，现在很重要。",
        "收到。您最晚什么时候需要？有截止日期吗？"
      ],
      roleplay: [
        "交给你一项模糊任务的{a_person}",
        "Hỏi lại để làm rõ yêu cầu, phạm vi, mức ưu tiên và hạn chót; dùng đủ 4 mẫu câu của bài",
        "有个新任务给你。请把它做快一点。"
      ]
    },
    {
      title: "向{a_person}弄清需求",
      situation: "Gặp {person_vi} để hiểu rõ họ cần {system} làm được gì",
      skill: "listening",
      focus: "Phân biệt yêu cầu chính và phụ",
      goal: "Hỏi chức năng bắt buộc, xin ví dụ và phân biệt yêu cầu chính – phụ",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "能够",
          "néng gòu",
          "v",
          "có thể, có khả năng"
        ],
        [
          "用户",
          "yòng hù",
          "n",
          "người dùng"
        ],
        [
          "需求",
          "xū qiú",
          "n",
          "yêu cầu"
        ],
        [
          "样本",
          "yàng běn",
          "n",
          "mẫu, bản ví dụ"
        ],
        [
          "必备",
          "bì bèi",
          "adj",
          "bắt buộc phải có"
        ]
      ],
      frames: [
        {
          en: "…必须能够做什么？",
          vi: "… bắt buộc phải làm được gì?",
          structure: "… + 必须能够 + động từ + 什么",
          usage: "必须 + 能够 hỏi chức năng cốt lõi. Có thể đặt {system} đầu câu."
        },
        {
          en: "谁每天都会用…？",
          vi: "Ai sẽ dùng … hằng ngày?",
          structure: "谁 + 每天都会用 + đối tượng？",
          usage: "每天 = mỗi ngày. Hỏi người dùng để hiểu nhu cầu thật."
        },
        {
          en: "您能发我一份…的样本吗？",
          vi: "Anh/chị gửi tôi một bản mẫu … được không?",
          structure: "您能发我一份 + danh từ + 的样本吗？",
          usage: "一份 + 样本 đếm mẫu lịch sự. 发我 = gửi cho tôi."
        },
        {
          en: "…是必备还是有了更好？",
          vi: "… là bắt buộc hay có thì tốt?",
          structure: "… + 是必备还是有了更好？",
          usage: "还是 = hay (lựa chọn). Phân biệt yêu cầu chính và phụ."
        }
      ],
      dialogue: [
        "我们团队需要更好的工具。",
        "好的。{system}必须能够做什么？",
        "必须每天早上发一份报告。",
        "明白。谁每天都会用这份报告？",
        "经理和销售大约二十个用户。",
        "收到，这是重要需求。您能发我一份报告的样本吗？",
        "可以，我今天邮件发你。我们还想要手机版。",
        "手机版是必备还是有了更好？"
      ],
      roleplay: [
        "说明需求的{a_person}",
        "Hỏi chức năng bắt buộc, người dùng, xin bản mẫu và phân biệt yêu cầu chính – phụ; dùng đủ 4 mẫu câu của bài",
        "我们想要更快、更简单。你们能做到吗？"
      ]
    },
    {
      title: "给出时间估计",
      situation: "{Person_vi} hỏi việc này mất bao lâu, bạn ước lượng và nêu điều kiện",
      skill: "structure",
      focus: "Ước lượng thời gian có điều kiện",
      goal: "Đưa ước tính thời gian, giải thích và nêu điều kiện",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "估算",
          "gū suàn",
          "n",
          "ước tính"
        ],
        [
          "工作日",
          "gōng zuò rì",
          "n",
          "ngày làm việc"
        ],
        [
          "大约",
          "dà yuē",
          "adv",
          "khoảng, đại khái"
        ],
        [
          "取决于",
          "qǔ jué yú",
          "phr",
          "phụ thuộc vào"
        ],
        [
          "缓冲",
          "huǎn chōng",
          "n",
          "thời gian dự phòng"
        ]
      ],
      frames: [
        {
          en: "我粗略估算是大约…。",
          vi: "Ước tính sơ bộ của tôi là khoảng …",
          structure: "我粗略估算是大约 + số + 工作日",
          usage: "大约 + số làm mềm con số. 粗略 = sơ bộ, an toàn khi có biến."
        },
        {
          en: "其中包含…用于…，…用于…。",
          vi: "Thời gian đó gồm … cho … và … cho …",
          structure: "其中包含 + thời gian + 用于 + việc",
          usage: "用于 chỉ mục đích từng phần thời gian."
        },
        {
          en: "这取决于今天能不能…。",
          vi: "Việc đó phụ thuộc vào việc … hay không",
          structure: "这取决于 + 能不能 + việc",
          usage: "取决于 + mệnh đề nêu điều kiện ảnh hưởng tiến độ."
        },
        {
          en: "如果我们今天能…，就能在…前完成。",
          vi: "Nếu chúng ta …, chúng ta có thể xong trước …",
          structure: "如果我们 + động từ，就能在 + hạn + 前完成",
          usage: "就 liên kết điều kiện và kết quả. 前完成 = xong trước hạn."
        }
      ],
      dialogue: [
        "这要多久？",
        "我粗略估算是大约五个工作日。",
        "这么久？为什么？",
        "其中包含两天用于开发，大约三天用于测试。",
        "能更快吗？取决于什么？",
        "这取决于今天能不能拿到数据。",
        "我们今天下午可以发。",
        "太好了。如果我们今天能拿到，就能在周四前完成，还留一天缓冲。"
      ],
      roleplay: [
        "想要快速答复的{a_person}",
        "Đưa ước tính, chia nhỏ thời gian, nêu điều kiện và ngày có thể xong; dùng đủ 4 mẫu câu của bài",
        "那么，你需要多久？"
      ]
    },
    {
      title: "用简单话解释技术问题",
      situation: "Giải thích một vấn đề kỹ thuật bằng từ đơn giản cho {person_vi} không chuyên",
      skill: "vocabulary",
      focus: "Dùng từ đơn giản và ví dụ so sánh",
      goal: "Giải thích nguyên nhân bằng câu đơn giản và một ví dụ so sánh",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "说白了",
          "shuō bái le",
          "phr",
          "về cơ bản, nói đơn giản"
        ],
        [
          "同时",
          "tóng shí",
          "adv",
          "cùng một lúc"
        ],
        [
          "堵车",
          "dǔ chē",
          "v",
          "tắc đường"
        ],
        [
          "容量",
          "róng liàng",
          "n",
          "công suất, sức chứa"
        ],
        [
          "升级",
          "shēng jí",
          "n",
          "sự nâng cấp"
        ]
      ],
      frames: [
        {
          en: "说白了，…。",
          vi: "Nói đơn giản thì …",
          structure: "说白了，+ câu đơn giản",
          usage: "说白了 mở đầu giải thích cho người không chuyên. Câu sau ngắn."
        },
        {
          en: "就像…上有太多…。",
          vi: "Nó giống như … có quá nhiều …",
          structure: "就像 + ví dụ + 上有太多 + danh từ",
          usage: "就像 so sánh hình ảnh quen thuộc. 太多 + danh từ đếm được."
        },
        {
          en: "换句话说，我们需要更多…。",
          vi: "Nói cách khác, chúng ta cần …",
          structure: "换句话说，我们需要 + giải pháp",
          usage: "换句话说 nói lại ý rõ hơn và dẫn tới cần làm gì."
        },
        {
          en: "好消息是…。",
          vi: "Tin tốt là …",
          structure: "好消息是 + mệnh đề",
          usage: "Kết bằng tin tích cực để người nghe yên tâm."
        }
      ],
      dialogue: [
        "我不明白。为什么{system}这么慢？",
        "说白了，太多人同时用。",
        "嗯。能换个说法吗？",
        "当然。就像小路上有太多车。就是在堵车。",
        "明白了。那我们需要什么？",
        "更宽的路。换句话说，我们需要更多容量。",
        "贵吗？",
        "好消息是现在小幅升级就够。"
      ],
      roleplay: [
        "不懂技术的{person}",
        "Giải thích nguyên nhân bằng câu đơn giản, một ví dụ so sánh và một tin tốt; dùng đủ 4 mẫu câu của bài",
        "抱歉，我不太懂技术。为什么一切都这么慢？"
      ]
    },
    {
      title: "清楚念出代码和数字",
      situation: "Đọc rõ mã lỗi, số phiên bản và địa chỉ email cho {person_vi} qua điện thoại",
      skill: "pronunciation",
      focus: "Đọc chữ cái, số và ký hiệu rõ ràng",
      goal: "Đọc rõ mã lỗi, phiên bản và email; đánh vần khi được hỏi",
      with: [
        "colleagues",
        "partners"
      ],
      words: [
        [
          "错误代码",
          "cuò wù dài mǎ",
          "n",
          "mã lỗi"
        ],
        [
          "版本",
          "bǎn běn",
          "n",
          "phiên bản"
        ],
        [
          "点",
          "diǎn",
          "n",
          "dấu chấm (khi đọc số, email)"
        ],
        [
          "拼写",
          "pīn xiě",
          "v",
          "đánh vần"
        ],
        [
          "下划线",
          "xià huà xiàn",
          "n",
          "dấu gạch dưới (_)"
        ]
      ],
      frames: [
        {
          en: "错误代码是…。",
          vi: "Mã lỗi là …",
          structure: "错误代码是 + đọc từng ký tự/số",
          usage: "Đọc mã chậm, rõ. Số 0 có thể đọc 零 hoặc 洞."
        },
        {
          en: "是字母…，就像…里的…。",
          vi: "Đó là chữ … như trong từ …",
          structure: "是字母 + chữ，就像 + từ + 里的 + chữ",
          usage: "Làm rõ chữ dễ nhầm qua điện thoại."
        },
        {
          en: "我们用的是…点…版本。",
          vi: "Chúng tôi đang dùng phiên bản … chấm …",
          structure: "我们用的是 + số + 点 + số + 版本",
          usage: "点 đọc dấu chấm trong số phiên bản."
        },
        {
          en: "我来拼写一下：…。",
          vi: "Để tôi đánh vần nhé: …",
          structure: "我来拼写一下：+ từng chữ",
          usage: "拼写 email: @ 说 艾特, . 说 点, _ 说下划线."
        }
      ],
      dialogue: [
        "你好，我在查你的工单。错误代码是多少？",
        "错误代码是E四零二。",
        "抱歉，是B还是E？",
        "是字母E，就像Echo里的E。E四零二。",
        "谢谢。你们用什么版本？",
        "我们用的是三点一版本。",
        "好。请说一下你的邮箱。",
        "我来拼写一下：N-A-M，下划线，T-R-A-N，艾特techvn点com。"
      ],
      roleplay: [
        "线路嘈杂通话中的{a_person}",
        "Đọc rõ mã lỗi, làm rõ chữ cái, đọc phiên bản và đánh vần email; dùng đủ 4 mẫu câu của bài",
        "抱歉，线路不好。能再说一次错误代码吗？"
      ]
    },
    {
      title: "尽早报告延期",
      situation: "Báo sớm cho {person_vi} rằng một việc sẽ trễ hạn, nêu lý do và ngày mới",
      skill: "politeness",
      focus: "Báo tin xấu sớm và lịch sự",
      goal: "Báo trễ hạn sớm, giải thích lý do, đưa ngày mới và xin lỗi",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "提前告知",
          "tí qián gào zhī",
          "phr",
          "lời báo trước"
        ],
        [
          "落后进度",
          "luò hòu jìn dù",
          "phr",
          "chậm tiến độ"
        ],
        [
          "意外",
          "yì wài",
          "adj",
          "ngoài dự kiến"
        ],
        [
          "不便",
          "bù biàn",
          "n",
          "sự bất tiện"
        ],
        [
          "持续更新",
          "chí xù gēng xīn",
          "phr",
          "cập nhật thường xuyên"
        ]
      ],
      frames: [
        {
          en: "我想提前告知您，…。",
          vi: "Tôi muốn báo trước với anh/chị rằng …",
          structure: "我想提前告知您，+ tin chưa tốt",
          usage: "提前告知 báo sớm. 您 với khách hoặc cấp trên."
        },
        {
          en: "我们在…时发现了…。",
          vi: "Chúng tôi phát hiện … trong lúc …",
          structure: "我们在 + giai đoạn + 时发现了 + vấn đề",
          usage: "在…时 = trong lúc. Giải thích lý do trễ khách quan."
        },
        {
          en: "…的新日期是…。",
          vi: "Ngày mới cho … là …",
          structure: "… + 的新日期是 + ngày",
          usage: "Luôn đưa ngày mới cụ thể khi báo trễ."
        },
        {
          en: "对…带来的不便，我很抱歉。",
          vi: "Tôi xin lỗi vì …",
          structure: "对 + 不便 + 带来的，我很抱歉",
          usage: "对…抱歉 lịch sự hơn chỉ nói 对不起."
        }
      ],
      dialogue: [
        "你好，周五一切准备好了吗？",
        "还不太行。我想提前告知您，我们落后进度了。",
        "哎呀。怎么回事？",
        "我们在测试时发现了一个意外问题。",
        "什么时候能完成？",
        "发布的新日期是下周二。",
        "嗯，比我希望的晚。",
        "我知道。对带来的不便，我很抱歉。我会每天持续更新。"
      ],
      roleplay: [
        "期待周五交活的{a_person}",
        "Báo trễ hạn sớm, giải thích lý do, đưa ngày mới và xin lỗi; dùng đủ 4 mẫu câu của bài",
        "嗨！确认一下，周五一切正常，对吧？"
      ]
    },
    {
      title: "就问题联系{a_person}",
      situation: "Gọi cho {person_vi} để báo sự cố với phần mềm hoặc thiết bị họ cung cấp",
      skill: "reflex",
      focus: "Báo sự cố và đề nghị xử lý gấp",
      goal: "Báo sự cố, đọc mã yêu cầu và đề nghị xử lý khẩn",
      with: [
        "partners"
      ],
      words: [
        [
          "许可证",
          "xǔ kě zhèng",
          "n",
          "giấy phép bản quyền"
        ],
        [
          "工单号",
          "gōng dān hào",
          "n",
          "mã yêu cầu hỗ trợ"
        ],
        [
          "紧急",
          "jǐn jí",
          "adj",
          "khẩn cấp"
        ],
        [
          "受影响",
          "shòu yǐng xiǎng",
          "adj",
          "bị ảnh hưởng"
        ],
        [
          "升级处理",
          "shēng jí chǔ lǐ",
          "phr",
          "chuyển lên cấp cao hơn để xử lý"
        ]
      ],
      frames: [
        {
          en: "我打电话是关于…的问题。",
          vi: "Tôi gọi về một sự cố với …",
          structure: "我打电话是关于 + sản phẩm + 的问题",
          usage: "是关于 mở đầu cuộc gọi hỗ trợ, nói rõ mục đích."
        },
        {
          en: "我们的工单号是…。",
          vi: "Mã yêu cầu của chúng tôi là …",
          structure: "我们的工单号是 + đọc từng số",
          usage: "工单号 giúp bên kia tra hồ sơ. Đọc từng chữ số."
        },
        {
          en: "这很紧急，因为…。",
          vi: "Việc này khẩn cấp vì …",
          structure: "这很紧急，因为 + ảnh hưởng",
          usage: "因为 + lý do cụ thể (số người, tiền) thuyết phục hơn nói to."
        },
        {
          en: "您今天能把…升级处理吗？",
          vi: "Anh/chị có thể chuyển … lên … được không?",
          structure: "您今天能把 + việc + 升级处理吗？",
          usage: "升级处理 đề nghị chuyển cấp khi phản hồi chậm."
        }
      ],
      dialogue: [
        "您好，TechPro支持。需要什么帮助？",
        "你好，我打电话是关于你们软件许可证的问题。",
        "很遗憾。有工单号吗？",
        "有。我们的工单号是五六二。",
        "谢谢。我们通常两个工作日内回复。",
        "这很紧急，因为五十个用户受影响，没法工作。",
        "我理解。我会尽力。",
        "谢谢。您今天能把这事升级处理吗？"
      ],
      roleplay: [
        "你{person}方的支持接线员",
        "Báo sự cố, đọc mã yêu cầu, giải thích vì sao khẩn và đề nghị chuyển cấp; dùng đủ 4 mẫu câu của bài",
        "早上好，TechPro支持。我能帮您什么？"
      ]
    },
    {
      title: "复习：需求、估算与延期",
      situation: "Ôn tập: làm rõ yêu cầu, ước lượng thời gian, giải thích đơn giản và báo trễ hạn với {person_vi}",
      skill: "fluency",
      focus: "Nói liền mạch các tình huống tuần 2",
      goal: "Hỏi yêu cầu, ước lượng thời gian và giải thích đơn giản",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "功能",
          "gōng néng",
          "n",
          "tính năng"
        ],
        [
          "一处展示",
          "yī chù zhǎn shì",
          "phr",
          "ở cùng một chỗ"
        ],
        [
          "对接",
          "duì jiē",
          "v",
          "kết nối"
        ],
        [
          "数据源",
          "shù jù yuán",
          "n",
          "nguồn dữ liệu"
        ],
        [
          "现实一点",
          "xiàn shí yī diǎn",
          "phr",
          "thực tế, khả thi"
        ]
      ],
      frames: [
        {
          en: "…具体应该显示什么？",
          vi: "… cụ thể nên hiển thị những gì?",
          structure: "… + 具体应该显示什么？",
          usage: "具体 hỏi chi tiết khi yêu cầu chung chung."
        },
        {
          en: "我估计大概需要…。",
          vi: "Tôi nghĩ việc này sẽ mất khoảng …",
          structure: "我估计大概需要 + thời gian",
          usage: "估计 + 大概 làm ước tính mềm hơn khẳng định cứng."
        },
        {
          en: "主要原因是…。",
          vi: "Lý do chính là …",
          structure: "主要原因是 + mệnh đề",
          usage: "主要原因 giải thích vì sao lâu, một lý do rõ."
        },
        {
          en: "现实一点说，…。",
          vi: "Nói thực tế thì …",
          structure: "现实一点说，+ điều chỉnh kỳ vọng",
          usage: "现实一点说 từ chối hoặc điều chỉnh kỳ vọng lịch sự."
        }
      ],
      dialogue: [
        "我们团队需要一个新功能。",
        "好。新功能具体应该显示什么？",
        "所有团队的数据在一处展示，每天都要。",
        "明白。我估计大概需要两周。",
        "为什么这么久？听起来不难。",
        "主要原因是数据来自三个数据源。我们要分别对接。",
        "下周五能完成吗？",
        "现实一点说，不能。但下周五我可以给你看第一版。"
      ],
      roleplay: [
        "提新功能需求的{a_person}",
        "Hỏi rõ yêu cầu, ước lượng thời gian, giải thích lý do và điều chỉnh kỳ vọng; dùng đủ 4 mẫu câu của bài",
        "我有个新需求。应该不难吧？"
      ]
    },
    {
      title: "做简短演示",
      situation: "Demo nhanh tính năng mới của {system} cho {person_vi}",
      skill: "fluency",
      focus: "Demo theo từng bước",
      goal: "Demo theo bước, chỉ ra kết quả và mời đặt câu hỏi",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "演示",
          "yǎn shì",
          "n",
          "buổi trình diễn sản phẩm"
        ],
        [
          "带你过一遍",
          "dài nǐ guò yī biàn",
          "phr",
          "hướng dẫn bạn từng bước"
        ],
        [
          "点击",
          "diǎn jī",
          "v",
          "nhấp chuột"
        ],
        [
          "出现",
          "chū xiàn",
          "v",
          "xuất hiện"
        ],
        [
          "屏幕",
          "píng mù",
          "n",
          "màn hình"
        ]
      ],
      frames: [
        {
          en: "我来带你过一遍…。",
          vi: "Để tôi hướng dẫn anh/chị qua …",
          structure: "我来带你过一遍 + tính năng",
          usage: "我来 + động từ mở đầu demo chuyên nghiệp."
        },
        {
          en: "首先我…，然后我…。",
          vi: "Đầu tiên, tôi … Sau đó, tôi …",
          structure: "首先我 + 动词，然后我 + 动词",
          usage: "首先/然后 mô tả bước theo thứ tự khi thao tác."
        },
        {
          en: "如您所见，…。",
          vi: "Như anh/chị thấy, …",
          structure: "如您所见，+ kết quả",
          usage: "如您所见 chỉ kết quả trên màn hình. Nói chậm."
        },
        {
          en: "您对…有什么问题吗？",
          vi: "Anh/chị có câu hỏi nào về … không?",
          structure: "您对 + chủ đề + 有什么问题吗？",
          usage: "对 + chủ đề + 问题 mời hỏi sau mỗi phần demo."
        }
      ],
      dialogue: [
        "我们准备好看演示了。请展示新功能。",
        "好的。我来带你过一遍新的搜索功能。",
        "好。从哪里开始？",
        "首先我打开{system}，然后我点击搜索按钮。",
        "然后呢？",
        "如您所见，结果两秒内出现在屏幕上。",
        "哇，比以前快多了。",
        "是的，快三倍。您对搜索有什么问题吗？"
      ],
      roleplay: [
        "观看你演示的{a_person}",
        "Demo theo từng bước, chỉ ra kết quả và mời đặt câu hỏi; dùng đủ 4 mẫu câu của bài",
        "我有十分钟。你能展示什么？"
      ]
    },
    {
      title: "演示后回答问题",
      situation: "Lắng nghe và trả lời câu hỏi của {person_vi} sau buổi demo",
      skill: "listening",
      focus: "Trả lời rõ, hứa kiểm tra khi chưa chắc",
      goal: "Trả lời câu hỏi; khi chưa chắc thì hứa kiểm tra và phản hồi",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "离线",
          "lí xiàn",
          "adv",
          "không cần kết nối mạng"
        ],
        [
          "好问题",
          "hǎo wèn tí",
          "phr",
          "câu hỏi hay"
        ],
        [
          "目前",
          "mù qián",
          "adv",
          "hiện tại"
        ],
        [
          "路线图",
          "lù xiàn tú",
          "n",
          "lộ trình phát triển sản phẩm"
        ],
        [
          "兼容",
          "jiān róng",
          "adj",
          "tương thích"
        ]
      ],
      frames: [
        {
          en: "好问题。目前…。",
          vi: "Câu hỏi hay. Hiện tại thì …",
          structure: "好问题。目前 + tình trạng",
          usage: "好问题 ghi nhận câu hỏi, 目前 trả lời hiện tại."
        },
        {
          en: "这在我们…的路线图里。",
          vi: "Việc đó nằm trong lộ trình của chúng tôi cho …",
          structure: "这在我们 + 时间 + 的路线图里",
          usage: "路线图里 báo đã có kế hoạch, chưa hứa ngày cụ thể."
        },
        {
          en: "我不确定能不能…。",
          vi: "Tôi không chắc là …",
          structure: "我不确定能不能 + động từ",
          usage: "不确定 thừa nhận chưa biết trung thực."
        },
        {
          en: "我会查一下，…前回复您。",
          vi: "Tôi sẽ kiểm tra và phản hồi anh/chị trước …",
          structure: "我会查一下，+ 时间 + 前回复您",
          usage: "前回复 = phản hồi trước hạn. Giữ lời hứa."
        }
      ],
      dialogue: [
        "演示不错。能离线用吗？",
        "好问题。目前需要联网。",
        "以后会改吗？",
        "会。这在我们明年的路线图里。",
        "跟我们的旧软件兼容吗？",
        "我不确定能不能兼容旧版本。",
        "能帮忙查一下吗？",
        "当然。我会查一下，周五前回复您。"
      ],
      roleplay: [
        "演示后有很多问题的{a_person}",
        "Trả lời câu hỏi, nói về kế hoạch, thừa nhận khi chưa chắc và hứa phản hồi; dùng đủ 4 mẫu câu của bài",
        "演示不错。我有几个问题。没网能用吗？"
      ]
    },
    {
      title: "回应功能需求",
      situation: "{Person_vi} muốn thêm tính năng mới, bạn ghi nhận và giải thích ảnh hưởng",
      skill: "politeness",
      focus: "Ghi nhận ý kiến, giải thích đánh đổi",
      goal: "Ghi nhận yêu cầu, giải thích ảnh hưởng và đề xuất thời điểm",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "聊天",
          "liáo tiān",
          "n",
          "tính năng nhắn tin trò chuyện"
        ],
        [
          "发布",
          "fā bù",
          "n",
          "bản phát hành"
        ],
        [
          "权衡",
          "quán héng",
          "n",
          "sự đánh đổi"
        ],
        [
          "记下",
          "jì xià",
          "phrv",
          "ghi lại"
        ],
        [
          "请求",
          "qǐng qiú",
          "n",
          "yêu cầu, đề nghị"
        ]
      ],
      frames: [
        {
          en: "谢谢建议。我们可以在…里加上…。",
          vi: "Cảm ơn ý tưởng. Chúng tôi có thể thêm … vào …",
          structure: "谢谢建议。我们可以在 + 发布 + 里加上 + 功能",
          usage: "先感谢再提 thời điểm, không từ chối thẳng."
        },
        {
          en: "如果现在我们加…，…。",
          vi: "Nếu chúng ta thêm … bây giờ, thì …",
          structure: "如果现在我们加 + 功能，+ hậu quả",
          usage: "如果 + hiện tại，就/会 + hậu quả giải thích đánh đổi."
        },
        {
          en: "权衡在于…。",
          vi: "Sự đánh đổi là …",
          structure: "权衡在于 + được gì mất gì",
          usage: "权衡在于 nói rõ đánh đổi, giọng trung lập."
        },
        {
          en: "要我把…记下来给…吗？",
          vi: "Tôi ghi lại … cho … nhé?",
          structure: "要我把 + 请求 + 记下来给 + 发布吗？",
          usage: "要我把…吗 đề xuất bước tiếp lịch sự."
        }
      ],
      dialogue: [
        "能加聊天功能吗？我们团队很想要。",
        "谢谢建议。我们可以在下一版发布里加上聊天。",
        "为什么不现在？",
        "如果现在我们加聊天，上线会晚两周。",
        "嗯，这有问题。",
        "权衡在于有聊天，但会失去时间。",
        "好，我懂了。等等吧。",
        "好的。要我把你们的请求记下来给下一版发布吗？"
      ],
      roleplay: [
        "要求新功能的{a_person}",
        "Ghi nhận yêu cầu, giải thích ảnh hưởng và sự đánh đổi, đề xuất thời điểm; dùng đủ 4 mẫu câu của bài",
        "还有一件事。上线前能加新功能吗？"
      ]
    },
    {
      title: "给同事的工作提反馈",
      situation: "Góp ý lịch sự cho {person_vi} khi xem lại phần việc kỹ thuật của họ",
      skill: "politeness",
      focus: "Khen trước, góp ý cụ thể sau",
      goal: "Khen điểm tốt và góp ý 1–2 điểm cần sửa lịch sự",
      with: [
        "colleagues"
      ],
      words: [
        [
          "整体上",
          "zhěng tǐ shàng",
          "adv",
          "nhìn chung"
        ],
        [
          "逻辑",
          "luó jí",
          "n",
          "logic, cách xử lý"
        ],
        [
          "建议",
          "jiàn yì",
          "n",
          "góp ý, đề xuất"
        ],
        [
          "注释",
          "zhù shì",
          "n",
          "chú thích, ghi chú"
        ],
        [
          "易读",
          "yì dú",
          "adj",
          "dễ đọc"
        ]
      ],
      frames: [
        {
          en: "整体上…看起来不错。",
          vi: "Nhìn chung, … trông ổn.",
          structure: "整体上 + 工作 + 看起来不错",
          usage: "整体上 mở đầu bằng nhận xét tích cực."
        },
        {
          en: "我很喜欢你怎么…。",
          vi: "Tôi rất thích cách …",
          structure: "我很喜欢你怎么 + làm",
          usage: "怎么 + động từ khen điểm cụ thể chân thành."
        },
        {
          en: "一个小建议：你能不能…？",
          vi: "Một góp ý nhỏ: bạn có thể … không?",
          structure: "一个小建议：你能不能 + động từ？",
          usage: "小建议 + 能不能 giảm áp lực khi góp ý."
        },
        {
          en: "如果…，以后会更容易…。",
          vi: "Sẽ dễ … hơn nếu …",
          structure: "如果…，以后会更容易 + động từ",
          usage: "如果 giải thích lợi ích góp ý thay vì ra lệnh."
        }
      ],
      dialogue: [
        "你有空看我的工作吗？",
        "有。整体上你的工作看起来不错。",
        "谢谢！你喜欢什么？",
        "我很喜欢你怎么组织逻辑。非常清楚。",
        "很好。有问题吗？",
        "一个小建议：你能不能加一些注释？",
        "当然。还有吗？",
        "还有，用更清楚的名字。如果名字易读，以后会更容易修改。"
      ],
      roleplay: [
        "请你审阅的{a_person}",
        "Khen nhận xét chung, khen một điểm cụ thể và góp ý 1–2 điểm lịch sự; dùng đủ 4 mẫu câu của bài",
        "嘿，你有空看我的工作吗？"
      ]
    },
    {
      title: "解释一条安全规则",
      situation: "Nhắc {person_vi} một quy tắc bảo mật cơ bản như mật khẩu, email lạ",
      skill: "vocabulary",
      focus: "Từ vựng bảo mật và câu khuyên",
      goal: "Giải thích 2–3 quy tắc bảo mật bằng câu đơn giản",
      with: [
        "colleagues",
        "customers"
      ],
      words: [
        [
          "密码",
          "mì mǎ",
          "n",
          "mật khẩu"
        ],
        [
          "符号",
          "fú hào",
          "n",
          "ký hiệu đặc biệt"
        ],
        [
          "分享",
          "fēn xiǎng",
          "v",
          "chia sẻ"
        ],
        [
          "钓鱼邮件",
          "diào yú yóu jiàn",
          "n",
          "lừa đảo qua email, đường link giả"
        ],
        [
          "可疑",
          "kě yí",
          "adj",
          "đáng ngờ"
        ]
      ],
      frames: [
        {
          en: "请不要用…当…。",
          vi: "Xin đừng dùng … làm …",
          structure: "请不要用 + A + 当 + B",
          usage: "请不要 + 用…当… khuyên tránh thói quen nguy hiểm."
        },
        {
          en: "强密码应该有…。",
          vi: "Một mật khẩu mạnh nên có …",
          structure: "强密码应该有 + chữ/数字/符号",
          usage: "应该 + có nhẹ hơn 必须."
        },
        {
          en: "永远不要跟任何人分享…。",
          vi: "Đừng bao giờ chia sẻ … với …",
          structure: "永远不要 + 分享 + đối tượng",
          usage: "永远不要 mạnh cho quy tắc quan trọng."
        },
        {
          en: "如果你收到…，请报告给…。",
          vi: "Nếu bạn nhận được …, hãy báo cho …",
          structure: "如果你收到 + email，请报告给 + IT",
          usage: "如果 + hiện tại, 请 + động từ hướng dẫn xử lý."
        }
      ],
      dialogue: [
        "我能用生日当密码吗？",
        "请不要用生日当密码。太容易猜到。",
        "好。那该用什么？",
        "强密码应该有字母、数字和符号。",
        "我能分享给助理吗？",
        "不能。永远不要跟任何人分享密码。",
        "我昨天收到一封奇怪带链接的邮件。",
        "可能是钓鱼邮件。如果你收到可疑邮件，请报告给IT。"
      ],
      roleplay: [
        "不太注意安全的{a_person}",
        "Giải thích 3 quy tắc về mật khẩu, chia sẻ và email đáng ngờ; dùng đủ 4 mẫu câu của bài",
        "密码真烦。我能用生日吗？"
      ]
    },
    {
      title: "宣布计划维护",
      situation: "Thông báo cho {person_vi} lịch bảo trì hoặc cập nhật {system} và ảnh hưởng",
      skill: "structure",
      focus: "Nói lịch, thời gian ngừng và ảnh hưởng",
      goal: "Thông báo lịch, thời gian ngừng và cách thông báo",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "维护",
          "wéi hù",
          "n",
          "bảo trì"
        ],
        [
          "不可用",
          "bù kě yòng",
          "adj",
          "không sử dụng được"
        ],
        [
          "停机",
          "tíng jī",
          "n",
          "thời gian ngừng hoạt động"
        ],
        [
          "提前",
          "tí qián",
          "adv",
          "trước, sớm"
        ],
        [
          "恢复上线",
          "huī fù shàng xiàn",
          "phr",
          "hoạt động trở lại"
        ]
      ],
      frames: [
        {
          en: "我们将在…从…到…做维护。",
          vi: "Chúng tôi sẽ bảo trì vào … từ … đến …",
          structure: "我们将在 + 日期 + 从 + 时 + 到 + 时 + 做维护",
          usage: "从…到… khoảng giờ rõ. 在 + 日期."
        },
        {
          en: "…大约会不可用…。",
          vi: "… sẽ không dùng được trong khoảng …",
          structure: "… + 大约会不可用 + 时长",
          usage: "大约 + 时长 làm mềm thời gian停机."
        },
        {
          en: "我们会提前发送…。",
          vi: "Chúng tôi sẽ gửi … trước.",
          structure: "我们会提前发送 + 提醒",
          usage: "提前发送 cho biết sẽ nhắc trước."
        },
        {
          en: "…后我们会立刻通知您。",
          vi: "Chúng tôi sẽ báo anh/chị ngay khi …",
          structure: "…后我们会立刻通知您",
          usage: "后 + 立刻通知 báo ngay khi xong việc."
        }
      ],
      dialogue: [
        "听说这周末{system}要维护。",
        "是的。我们将在周六从十点到零点做维护。",
        "我们还能工作吗？",
        "不能。{System}大约会不可用两小时。",
        "停机两小时？好。会通知大家吗？",
        "会。我们会提前发送提醒邮件，提前两天。",
        "很好。维护之后呢？",
        "恢复上线后我们会立刻通知您。"
      ],
      roleplay: [
        "担心维护影响的{a_person}",
        "Thông báo lịch bảo trì, thời gian ngừng, nhắc trước và báo khi xong; dùng đủ 4 mẫu câu của bài",
        "等等，这周末要维护？什么时候？会影响我们吗？"
      ]
    },
    {
      title: "复习：演示与需求",
      situation: "Ôn tập: demo, trả lời câu hỏi và xử lý yêu cầu tính năng với {person_vi}",
      skill: "reflex",
      focus: "Phản xạ trong và sau buổi demo",
      goal: "Demo, trả lời câu hỏi và xử lý một yêu cầu mới",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "最新",
          "zuì xīn",
          "adj",
          "mới nhất"
        ],
        [
          "告警",
          "gào jǐng",
          "n",
          "cảnh báo, thông báo tự động"
        ],
        [
          "短信",
          "duǎn xìn",
          "n",
          "tin nhắn SMS"
        ],
        [
          "改进",
          "gǎi jìn",
          "n",
          "sự cải tiến"
        ],
        [
          "反馈",
          "fǎn kuì",
          "n",
          "ý kiến phản hồi"
        ]
      ],
      frames: [
        {
          en: "先快速看一下…。",
          vi: "Đây là phần xem nhanh …",
          structure: "先快速看一下 + 版本/功能",
          usage: "先 + 看一下 mở demo ngắn thân thiện."
        },
        {
          en: "现在还无法…，但是…。",
          vi: "Hiện giờ nó chưa thể …, nhưng …",
          structure: "现在还无法 + động từ，但是 + thay thế",
          usage: "还无法 nói chưa làm được, 但是 nêu điểm tích cực."
        },
        {
          en: "我们计划在…里…。",
          vi: "Chúng tôi đang dự định … vào …",
          structure: "我们计划在 + 更新 + 里 + 动词",
          usage: "计划在 nói kế hoạch chưa chắc chắn."
        },
        {
          en: "谢谢您对…的反馈。",
          vi: "Cảm ơn góp ý của anh/chị về …",
          structure: "谢谢您对 +  chủ đề + 的反馈",
          usage: "对…的反馈 kết bằng cảm ơn góp ý."
        }
      ],
      dialogue: [
        "能展示一下最新更新吗？",
        "当然。先快速看一下{system}最新版。",
        "不错。能发短信告警吗？",
        "现在还无法发短信告警，但是可以发邮件。",
        "能加短信吗？",
        "能。我们计划在下次更新里加上。对用户是很大的改进。",
        "很好。团队会喜欢的。",
        "谢谢您对告警的反馈。我会转给团队。"
      ],
      roleplay: [
        "简短演示上的{a_person}",
        "Demo nhanh, nói điều chưa làm được, nêu kế hoạch và cảm ơn góp ý; dùng đủ 4 mẫu câu của bài",
        "嗨！听说有新东西。给我看看。"
      ]
    },
    {
      title: "应对紧急问题",
      situation: "Có sự cố khẩn với {system}, bạn báo ngay cho {person_vi} và nói đang xử lý thế nào",
      skill: "reflex",
      focus: "Phản ứng nhanh, bình tĩnh",
      goal: "Xác nhận sự cố, nói đang làm gì và hẹn giờ cập nhật",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "宕机",
          "dàng jī",
          "v",
          "ngừng hoạt động, bị sập"
        ],
        [
          "排查",
          "pái chá",
          "v",
          "đang xem xét, điều tra"
        ],
        [
          "备份",
          "bèi fèn",
          "n",
          "bản dự phòng"
        ],
        [
          "临时方案",
          "lín shí fāng àn",
          "n",
          "cách xử lý tạm thời"
        ],
        [
          "根本原因",
          "gēn běn yuán yīn",
          "n",
          "nguyên nhân gốc"
        ]
      ],
      frames: [
        {
          en: "我们正在排查…。",
          vi: "Chúng tôi đang xem xét … ngay bây giờ.",
          structure: "我们正在排查 + 问题",
          usage: "正在排查 xác nhận đang xử lý, giọng bình tĩnh."
        },
        {
          en: "我…后向您更新。",
          vi: "Tôi sẽ cập nhật cho anh/chị sau …",
          structure: "我 + 时间 + 后向您更新",
          usage: "后 = sau khoảng thời gian. Hẹn cập nhật cụ thể."
        },
        {
          en: "目前请先用…作为临时方案。",
          vi: "Tạm thời, vui lòng dùng … như một cách xử lý tạm.",
          structure: "目前请先用 + 备份 + 作为临时方案",
          usage: "目前 + 请先 đưa giải pháp tạm."
        },
        {
          en: "我们还不知道…，但…。",
          vi: "Chúng tôi chưa biết …, nhưng …",
          structure: "我们还不知道 + 根本原因，但 + đang làm",
          usage: "还不知 + 但 cho thấy vẫn hành động."
        }
      ],
      dialogue: [
        "救命！{System}停了。全都宕机了！",
        "我知道。我们正在排查这个问题。",
        "要多久？",
        "还不确定。我三十分钟后向您更新。",
        "现在我们能做什么？",
        "能。目前请先用备份作为临时方案。",
        "好。知道原因吗？",
        "我们还不知道根本原因，但在查最后一次改动。"
      ],
      roleplay: [
        "故障中担心的{person}",
        "Xác nhận sự cố, hẹn giờ cập nhật, đưa cách xử lý tạm và nói về nguyên nhân; dùng đủ 4 mẫu câu của bài",
        "救命！一切都停了。怎么回事？"
      ]
    },
    {
      title: "说明原因和修复",
      situation: "Sau sự cố, giải thích cho {person_vi} nguyên nhân, cách đã khắc phục và cách phòng tránh",
      skill: "structure",
      focus: "Nguyên nhân – khắc phục – phòng tránh",
      goal: "Giải thích nguyên nhân, cách khắc phục và kế hoạch phòng tránh",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "由于",
          "yóu yú",
          "prep",
          "vì, do"
        ],
        [
          "有缺陷",
          "yǒu quē xiàn",
          "adj",
          "bị lỗi, hỏng"
        ],
        [
          "回滚",
          "huí gǔn",
          "v",
          "quay lại bản trước"
        ],
        [
          "防止",
          "fáng zhǐ",
          "v",
          "ngăn chặn, phòng tránh"
        ],
        [
          "从今往后",
          "cóng jīn wǎng hòu",
          "phr",
          "từ giờ trở đi"
        ]
      ],
      frames: [
        {
          en: "问题是由于…造成的。",
          vi: "Sự cố xảy ra vì …",
          structure: "问题是由于 + danh từ + 造成的",
          usage: "由于 + danh từ nêu nguyên nhân khách quan."
        },
        {
          en: "为了修复，我们…。",
          vi: "Để khắc phục, chúng tôi đã …",
          structure: "为了修复，我们 +  động từ quá khứ",
          usage: "为了 + mục đích, quá khứ vì đã xong."
        },
        {
          en: "为了防止再发生，我们将…。",
          vi: "Để tránh việc này, chúng tôi sẽ …",
          structure: "为了防止再发生，我们将 + kế hoạch",
          usage: "将 + tương lai nói kế hoạch phòng tránh."
        },
        {
          en: "从今往后，我们一定…。",
          vi: "Từ giờ trở đi, chúng tôi sẽ luôn …",
          structure: "从今往后，我们一定 + cam kết",
          usage: "一定 + động từ cam kết lâu dài."
        }
      ],
      dialogue: [
        "那么昨天怎么了？",
        "问题是由于一个有缺陷的更新造成的。",
        "现在修好了吗？",
        "是的。为了修复，我们回滚了更新并重启了一切。",
        "还会再发生吗？",
        "为了防止再发生，我们将先在测试服务器上测每次更新。",
        "好。还有别的吗？",
        "有。从今往后，我们一定让两个人一起检查更新。"
      ],
      roleplay: [
        "需要清楚解释的{a_person}",
        "Giải thích nguyên nhân, cách khắc phục, kế hoạch phòng tránh và cam kết; dùng đủ 4 mẫu câu của bài",
        "我要跟老板说明。到底发生了什么？"
      ]
    },
    {
      title: "比较两个技术方案",
      situation: "Trình bày hai phương án kỹ thuật với ưu, nhược điểm để {person_vi} chọn",
      skill: "fluency",
      focus: "So sánh và đưa đề xuất có lý do",
      goal: "Nêu 2 phương án, ưu nhược điểm và đưa đề xuất có lý do",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "方案",
          "fāng àn",
          "n",
          "phương án, lựa chọn"
        ],
        [
          "更便宜",
          "gèng pián yi",
          "adj",
          "rẻ hơn"
        ],
        [
          "更可靠",
          "gèng kě kào",
          "adj",
          "đáng tin cậy, ổn định"
        ],
        [
          "推荐",
          "tuī jiàn",
          "v",
          "đề xuất, khuyên dùng"
        ],
        [
          "长期",
          "cháng qī",
          "phr",
          "dài hạn"
        ]
      ],
      frames: [
        {
          en: "方案A…，但是…。",
          vi: "Phương án A thì …, nhưng …",
          structure: "方案A + 优点，但是 + nhược",
          usage: "但是 nối ưu và nhược trong một câu."
        },
        {
          en: "另一方面，方案B…。",
          vi: "Mặt khác, phương án B …",
          structure: "另一方面，方案B + mô tả",
          usage: "另一方面 chuyển sang phương án đối lập."
        },
        {
          en: "我推荐…，因为…。",
          vi: "Tôi đề xuất … vì …",
          structure: "我推荐 + 方案，因为 + lý do",
          usage: "推荐 + danh từ, 因为 + lý do rõ."
        },
        {
          en: "长期看，…。",
          vi: "Về lâu dài, …",
          structure: "长期看，+ lợi ích",
          usage: "长期看 thuyết phục lợi ích lâu dài."
        }
      ],
      dialogue: [
        "我们有两个选择。你觉得呢？",
        "方案A更便宜，但是更慢。",
        "那方案B呢？",
        "另一方面，方案B更快也更可靠，但是更贵。",
        "你推荐哪个？",
        "我推荐方案B，因为用户需要速度。",
        "但是预算紧。",
        "我理解。长期看，方案B会省下维护费用。"
      ],
      roleplay: [
        "必须做决定的{a_person}",
        "Nêu 2 phương án, ưu nhược điểm, đề xuất có lý do và lợi ích lâu dài; dùng đủ 4 mẫu câu của bài",
        "我今天要决定。哪个方案更好？"
      ]
    },
    {
      title: "教{a_person}使用新功能",
      situation: "Hướng dẫn {person_vi} sử dụng một tính năng mới theo từng bước",
      skill: "fluency",
      focus: "Hướng dẫn từng bước, kiên nhẫn",
      goal: "Hướng dẫn 3 bước sử dụng và nhắc điều cần lưu ý",
      with: [
        "customers",
        "colleagues"
      ],
      words: [
        [
          "菜单",
          "cài dān",
          "n",
          "trình đơn"
        ],
        [
          "选择",
          "xuǎn zé",
          "v",
          "chọn"
        ],
        [
          "按钮",
          "àn niǔ",
          "n",
          "nút bấm"
        ],
        [
          "务必",
          "wù bì",
          "adv",
          "đảm bảo, nhớ chắc chắn"
        ],
        [
          "保存",
          "bǎo cún",
          "v",
          "lưu"
        ]
      ],
      frames: [
        {
          en: "先打开…，接着…。",
          vi: "Đầu tiên, mở … Tiếp theo, …",
          structure: "先 + 打开，接着 + 动词",
          usage: "先/接着 hướng dẫn theo thứ tự."
        },
        {
          en: "然后点击…。",
          vi: "Sau đó, nhấp vào …",
          structure: "然后点击 + 按钮",
          usage: "点击 + đối tượng nối bước tiếp."
        },
        {
          en: "关之前务必…。",
          vi: "Nhớ … trước khi …",
          structure: "关之前务必 + 保存",
          usage: "务必 + động từ nhắc điều quan trọng."
        },
        {
          en: "现在轮到你自己…了。",
          vi: "Giờ đến lượt bạn …",
          structure: "现在轮到你自己 + 动词 + 了",
          usage: "轮到 bạn tự làm kiểm tra đã hiểu chưa."
        }
      ],
      dialogue: [
        "能教我怎么用新功能吗？",
        "当然。先打开菜单，接着选择“报告”。",
        "好。做完了。然后呢？",
        "然后点击顶部的蓝色按钮。",
        "明白。还有吗？",
        "关之前务必保存修改。",
        "好，我懂了。",
        "很好。现在轮到你自己从头到尾试一次了。"
      ],
      roleplay: [
        "学习新功能的{a_person}",
        "Hướng dẫn 3 bước, nhắc điều cần lưu ý và mời người kia làm thử; dùng đủ 4 mẫu câu của bài",
        "我不太会技术。能慢慢教我吗？"
      ]
    },
    {
      title: "帮新同事上手",
      situation: "Hướng dẫn {person_vi} mới vào nhóm về công cụ, tài liệu và người cần hỏi",
      skill: "structure",
      focus: "Chỉ dẫn nơi tìm và người cần hỏi",
      goal: "Hướng dẫn công cụ, nơi tìm tài liệu và người cần hỏi",
      with: [
        "colleagues"
      ],
      words: [
        [
          "工具",
          "gōng jù",
          "n",
          "công cụ"
        ],
        [
          "文件夹",
          "wén jiàn jiā",
          "n",
          "thư mục"
        ],
        [
          "文档",
          "wén dàng",
          "n",
          "tài liệu hướng dẫn"
        ],
        [
          "维基",
          "wéi jī",
          "n",
          "trang tài liệu nội bộ"
        ],
        [
          "入职培训",
          "rù zhí péi xùn",
          "n",
          "hướng dẫn hội nhập nhân viên mới"
        ]
      ],
      frames: [
        {
          en: "先确认你能…。",
          vi: "Trước tiên, kiểm tra xem bạn có thể … không",
          structure: "先确认你能 + 登录/打开",
          usage: "先确认 bước đầu hướng dẫn người mới."
        },
        {
          en: "你可以在…找到…。",
          vi: "Bạn có thể tìm … ở …",
          structure: "你可以在 + 维基 + 找到 + 文档",
          usage: "在 + nơi + 找到 chỉ vị trí tài liệu."
        },
        {
          en: "我会请…给你…。",
          vi: "Tôi sẽ nhờ … cấp cho bạn …",
          structure: "我会请 + IT + 给你 + 权限",
          usage: "请 + người + 给 bạn hứa xin quyền."
        },
        {
          en: "关于…有问题就问…。",
          vi: "Nếu bạn có thắc mắc về …, hãy hỏi …",
          structure: "关于 + 测试 + 有问题就问 + 人",
          usage: "就问 chỉ đúng người cần hỏi."
        }
      ],
      dialogue: [
        "嗨，今天第一天。我从哪里开始？",
        "欢迎！先确认你能登录所有工具。",
        "我打不开项目文件夹。",
        "没关系。我会请IT今天给你权限。",
        "谢谢。项目文档在哪？",
        "你可以在团队维基找到文档。",
        "好。测试方面我问谁？",
        "关于测试有问题就问小玲。她也负责入职培训。"
      ],
      roleplay: [
        "第一天到岗的新{person}",
        "Hướng dẫn kiểm tra công cụ, xin quyền, nơi tìm tài liệu và người cần hỏi; dùng đủ 4 mẫu câu của bài",
        "嗨！我是新人。能帮我上手吗？"
      ]
    },
    {
      title: "在线会议前的寒暄",
      situation: "Trò chuyện xã giao với {person_vi} trong lúc chờ mọi người vào cuộc họp trực tuyến",
      skill: "reflex",
      focus: "Kiểm tra âm thanh và nói chuyện xã giao",
      goal: "Kiểm tra âm thanh, hỏi múi giờ và duy trì 3 lượt xã giao",
      with: [
        "customers",
        "partners",
        "colleagues"
      ],
      words: [
        [
          "摄像头",
          "shè xiàng tóu",
          "n",
          "camera, máy quay"
        ],
        [
          "清楚",
          "qīng chǔ",
          "adv",
          "rõ ràng"
        ],
        [
          "在等",
          "zài děng",
          "phr",
          "đang chờ"
        ],
        [
          "时区",
          "shí qū",
          "n",
          "múi giờ"
        ],
        [
          "午饭时间",
          "wǔ fàn shí jiān",
          "n",
          "giờ ăn trưa"
        ]
      ],
      frames: [
        {
          en: "我听得到你…，你听得见我吗？",
          vi: "Tôi nghe anh/chị … Anh/chị có nghe tôi không?",
          structure: "我听得到你 + 清楚，你听得见我吗？",
          usage: "听得到 + 清楚 kiểm tra âm thanh đầu họp."
        },
        {
          en: "没关系。在等…的时候，…？",
          vi: "Không sao. Trong lúc chờ …, …",
          structure: "在等 + 人 + 的时候，+ câu hỏi",
          usage: "的时候 lấp khoảng lặng bằng hỏi xã giao."
        },
        {
          en: "…现在几点？",
          vi: "Bây giờ ở … là mấy giờ?",
          structure: "柏林/城市 + 现在几点？",
          usage: "现在几点 hỏi giờ khi khác时区."
        },
        {
          en: "在越南这边，现在是…。",
          vi: "Ở Việt Nam bây giờ là …",
          structure: "在越南这边，现在是 + giờ/午饭时间",
          usage: "这边 chỉ chỗ bạn đang ở."
        }
      ],
      dialogue: [
        "嗨！抱歉，摄像头坏了。你听得见我吗？",
        "听得见，我听得到你清楚。你听得见我吗？",
        "听得见，很好。我们还在等两个人。",
        "没关系。在等他们的时候，你这周怎么样？",
        "忙但还好。我们时区不同，我这边还早。",
        "真的吗？柏林现在几点？",
        "早上七点。喝咖啡的时候！你那边呢？",
        "在越南这边，现在是午饭时间。快一点了。"
      ],
      roleplay: [
        "在线会议上友好的{person}",
        "Kiểm tra âm thanh, hỏi chuyện trong lúc chờ, hỏi giờ và nói giờ ở Việt Nam; dùng đủ 4 mẫu câu của bài",
        "喂？嗨！抱歉摄像头不行。你听得见我吗？"
      ]
    },
    {
      title: "复习：问题、原因与方案",
      situation: "Ôn tập: xử lý sự cố khẩn, giải thích nguyên nhân, so sánh phương án và hướng dẫn với {person_vi}",
      skill: "fluency",
      focus: "Nói liền mạch về sự cố và giải pháp",
      goal: "Giải thích nguyên nhân, tình trạng hiện tại và đề xuất cải thiện",
      with: [
        "managers",
        "customers"
      ],
      words: [
        [
          "中断",
          "zhōng duàn",
          "n",
          "sự cố ngừng hoạt động"
        ],
        [
          "稳定",
          "wěn dìng",
          "adj",
          "ổn định"
        ],
        [
          "监控",
          "jiān kòng",
          "n",
          "hệ thống giám sát"
        ],
        [
          "测试环境",
          "cè shì huán jìng",
          "n",
          "môi trường kiểm thử"
        ],
        [
          "更安全",
          "gèng ān quán",
          "adj",
          "an toàn hơn"
        ]
      ],
      frames: [
        {
          en: "今早的问题是由…引起的。",
          vi: "Sự cố sáng nay là do …",
          structure: "今早的问题是由 + nguyên nhân + 引起的",
          usage: "由…引起 câu bị động khách quan."
        },
        {
          en: "现在一切都…。",
          vi: "Hiện tại, mọi thứ đều …",
          structure: "现在一切都 + 稳定",
          usage: "一切都 + 形容词 báo tình trạng hiện tại."
        },
        {
          en: "我们也在加…来…。",
          vi: "Chúng tôi cũng đang bổ sung … để …",
          structure: "我们也在加 + 监控 + 来 + 预警",
          usage: "来 + động từ chỉ mục đích cải thiện."
        },
        {
          en: "我的建议是…，因为…。",
          vi: "Đề xuất của tôi là … vì …",
          structure: "我的建议是 + 做法，因为 + lý do",
          usage: "建议是 lịch sự hơn 你必须."
        }
      ],
      dialogue: [
        "{System}今天早上停了。怎么回事？",
        "今早的问题是由一次糟糕的更新引起的。中断持续了一小时。",
        "现在都好了吗？",
        "是的。现在一切都稳定。",
        "下次怎么避免？",
        "我们也在加监控来提前预警。",
        "好。你还建议什么？",
        "我的建议是先每次在测试环境试更新，因为更安全。"
      ],
      roleplay: [
        "出问题之后的{a_person}",
        "Giải thích nguyên nhân, tình trạng hiện tại, biện pháp cải thiện và đề xuất; dùng đủ 4 mẫu câu của bài",
        "听说今天早上出问题了。能解释一下吗？"
      ]
    },
    {
      title: "上线前处理严重问题",
      situation: "Một ngày trước khi ra mắt, {person_vi} phát hiện lỗi nghiêm trọng; bạn hỏi rõ, đánh giá và đưa phương án",
      skill: "listening",
      focus: "Nghe kỹ, đánh giá rủi ro, đưa lựa chọn",
      goal: "Hỏi rõ lỗi, nói mức độ nghiêm trọng và đưa 2 phương án kèm rủi ro",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "上线",
          "shàng xiàn",
          "n",
          "buổi ra mắt sản phẩm"
        ],
        [
          "复现",
          "fù xiàn",
          "v",
          "tái hiện lỗi"
        ],
        [
          "严重",
          "yán zhòng",
          "adj",
          "nghiêm trọng"
        ],
        [
          "热修复",
          "rè xiū fù",
          "n",
          "bản sửa nhanh"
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
          en: "能告诉我确切什么时候…吗？",
          vi: "Anh/chị cho tôi biết chính xác khi nào … được không?",
          structure: "能告诉我确切什么时候 + 发生吗？",
          usage: "确切什么时候 hỏi chi tiết lỗi."
        },
        {
          en: "我们这边能复现…。",
          vi: "Chúng tôi tái hiện được … ở phía chúng tôi.",
          structure: "我们这边能复现 + 问题",
          usage: "这边 = phía chúng tôi, xác nhận đã thấy lỗi."
        },
        {
          en: "我们有两个选择：…或者…。",
          vi: "Chúng ta có hai phương án: … hoặc …",
          structure: "我们有两个选择：A或者B",
          usage: "或者 nối hai lựa chọn ngắn."
        },
        {
          en: "…的风险是…。",
          vi: "Rủi ro của … là …",
          structure: "热修复的风险是 + mệnh đề",
          usage: "的风险是 nói rủi ro trung thực."
        }
      ],
      dialogue: [
        "我们发现大问题，明天就上线！",
        "好，冷静。能告诉我确切什么时候发生吗？",
        "很多人同时用时就会停。",
        "谢谢。我们这边能复现这个问题。这是严重缺陷。",
        "那我们怎么办？",
        "我们有两个选择：今晚热修复或者推迟一周。",
        "哪个更好？",
        "热修复的风险是我们可能漏掉别的缺陷。推迟更安全。"
      ],
      roleplay: [
        "上线前一天很紧张的{person}",
        "Hỏi rõ lỗi, xác nhận mức độ, đưa 2 phương án và nói rủi ro; dùng đủ 4 mẫu câu của bài",
        "我们出严重问题了，明天上线。现在怎么办？"
      ]
    },
    {
      title: "综合：一次完整项目对话",
      situation: "Tổng kết: trao đổi trọn vẹn với {person_vi}: làm rõ yêu cầu, ước tính thời gian, giải thích đơn giản và demo",
      skill: "fluency",
      focus: "Vận dụng mọi mẫu câu đã học",
      goal: "Tự tin dẫn dắt cả cuộc trao đổi kỹ thuật trong 2–3 phút",
      with: [
        "customers",
        "managers"
      ],
      words: [
        [
          "通知",
          "tōng zhī",
          "v",
          "thông báo"
        ],
        [
          "预算",
          "yù suàn",
          "n",
          "ngân sách"
        ],
        [
          "时间线",
          "shí jiān xiàn",
          "n",
          "tiến độ, mốc thời gian"
        ],
        [
          "原型",
          "yuán xíng",
          "n",
          "bản mẫu thử"
        ],
        [
          "下一步",
          "xià yī bù",
          "n",
          "bước tiếp theo"
        ]
      ],
      frames: [
        {
          en: "…的主要目标是什么？",
          vi: "Mục tiêu chính của … là gì?",
          structure: "… + 的主要目标是什么？",
          usage: "主要目标 mở đầu hiểu yêu cầu cốt lõi."
        },
        {
          en: "据此我估算…。",
          vi: "Dựa vào đó, tôi ước tính …",
          structure: "据此我估算 + thời gian",
          usage: "据此 = dựa vào thông tin vừa nghe."
        },
        {
          en: "我先给您快速看一下…的…。",
          vi: "Để tôi cho anh/chị xem nhanh … của …",
          structure: "我先给您快速看一下 + 原型 + 的 + 部分",
          usage: "先 + 看一下 không tốn nhiều thời gian."
        },
        {
          en: "下一步，我今天会…。",
          vi: "Bước tiếp theo, tôi sẽ …",
          structure: "下一步，我今天会 + gửi kế hoạch",
          usage: "下一步 kết bằng hành động cụ thể có hạn."
        }
      ],
      dialogue: [
        "我们希望{system}为团队做更多事。",
        "好的。这次改动的主要目标是什么？",
        "出问题时要通知我们。不过预算不多。",
        "明白。据此我估算一周工作量。时间线短而简单。",
        "听起来不错。能先看一点吗？",
        "可以。我先给您快速看一下告警页面的原型。",
        "不错！接下来呢？",
        "下一步，我今天会把计划和费用发给您。"
      ],
      roleplay: [
        "带着新需求的{a_person}",
        "Dẫn dắt trọn cuộc trao đổi: hỏi mục tiêu, ước tính, cho xem bản mẫu và chốt bước tiếp theo; dùng đủ 4 mẫu câu của bài",
        "嗨。我们有新想法、预算紧、时间少。能帮吗？"
      ]
    }
  ]
};

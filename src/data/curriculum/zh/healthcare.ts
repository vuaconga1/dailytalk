import type { Cluster } from "@/domain/curriculum/types";

export const healthcareZh: Cluster = {
  id: "healthcare",
  label: "Y tế – chăm sóc sức khỏe",
  summary: "hỏi triệu chứng, giải thích tình trạng, hướng dẫn điều trị, dùng thuốc và trấn an người bệnh",
  people: {
    customers: [
      "病人",
      "bệnh nhân"
    ],
    partners: [
      "家属",
      "người nhà bệnh nhân"
    ],
    managers: [
      "科主任",
      "trưởng khoa"
    ],
    colleagues: [
      "同事",
      "đồng nghiệp"
    ]
  },
  vars: {
    place: "诊所"
  },
  days: [
    {
      title: "欢迎{a_person}来到{place}",
      situation: "Chào đón {person_vi} tại quầy tiếp nhận và hỏi thông tin ban đầu",
      skill: "reflex",
      focus: "Chào hỏi và hỏi thông tin cơ bản",
      goal: "Chào, hỏi tên, số điện thoại và mời ngồi chờ",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "登记",
          "dēng jì",
          "v",
          "làm thủ tục tiếp nhận"
        ],
        [
          "预约",
          "yù yuē",
          "n",
          "lịch hẹn"
        ],
        [
          "出生日期",
          "chū shēng rì qī",
          "n",
          "ngày sinh"
        ],
        [
          "拼写",
          "pīn xiě",
          "v",
          "đánh vần"
        ],
        [
          "候诊区",
          "hòu zhěn qū",
          "n",
          "khu vực chờ"
        ]
      ],
      frames: [
        {
          en: "早上好。欢迎来到…",
          vi: "Chào buổi sáng. Chào mừng đến …",
          structure: "早上好。欢迎来到 + tên nơi",
          usage: "Câu chào đầu ở quầy tiếp nhận. 欢迎 + 到 + địa điểm."
        },
        {
          en: "请问出生日期是…吗？",
          vi: "Xin hỏi ngày sinh là…?",
          structure: "请问 + ngày sinh + 是 + ngày?",
          usage: "Hỏi về ngày sinh của bệnh nhân."
        },
        {
          en: "能帮我拼一下…吗？",
          vi: "Có thể giúp tôi đánh vần… không?",
          structure: "能帮我 + đánh vần + 吗？",
          usage: "Yêu cầu bệnh nhân đánh vần họ tên."
        },
        {
          en: "请到…坐下。",
          vi: "Xin mời ngồi ở…",
          structure: "请到 + khu vực + 坐下。",
          usage: "Hướng dẫn bệnh nhân ngồi chờ."
        }
      ],
      dialogue: [
        "您好。我们要登记。我们九点有预约。",
        "早上好。欢迎来到{place}",
        "麦克斯·布朗。",
        "拼写。请问出生日期是哪一天吗？",
        "二〇一九年五月三日。",
        "能帮我拼一下您的姓吗？",
        "好的。B-R-O-W-N。",
        "请到候诊区坐下。"
      ],
      roleplay: [
        "到前台登记的{a_person}",
        "Chào, hỏi tên, ngày sinh, nhờ đánh vần và mời ngồi chờ; dùng đủ 4 mẫu câu của bài",
        "您好，早上好。我们有预约。是在这里登记吗？"
      ]
    },
    {
      title: "询问主要问题",
      situation: "Hỏi {person_vi} lý do đến khám và lắng nghe mô tả vấn đề chính",
      skill: "listening",
      focus: "Đặt câu hỏi mở và nghe triệu chứng chính",
      goal: "Hỏi lý do đến khám, thời điểm bắt đầu và triệu chứng kèm theo",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "咳嗽",
          "ké sòu",
          "n",
          "cơn ho"
        ],
        [
          "发烧",
          "fā shāo",
          "n",
          "sốt"
        ],
        [
          "症状",
          "zhèng zhuàng",
          "n",
          "triệu chứng"
        ],
        [
          "开始",
          "kāi shǐ",
          "v",
          "bắt đầu"
        ],
        [
          "听",
          "tīng",
          "v",
          "nghe"
        ]
      ],
      frames: [
        {
          en: "你好。请问您今天来…",
          vi: "Xin chào. Bạn đến đây vì …",
          structure: "你好。请问您今天来 + lý do",
          usage: "Câu hỏi mở để tìm hiểu lý do đến khám."
        },
        {
          en: "咳嗽是什么时候…",
          vi: "Cơn ho bắt đầu từ khi nào…",
          structure: "咳嗽是什么时候 + bắt đầu",
          usage: "Hỏi về thời điểm triệu chứng bắt đầu."
        },
        {
          en: "还有其他…吗？",
          vi: "Có triệu chứng nào khác… không?",
          structure: "还有其他 + triệu chứng + 吗？",
          usage: "Hỏi về triệu chứng kèm theo."
        },
        {
          en: "所以主要问题是…对吗？",
          vi: "Vậy vấn đề chính là… đúng không?",
          structure: "所以主要问题是 + triệu chứng + 对吗？",
          usage: "Tóm tắt vấn đề chính để xác nhận."
        }
      ],
      dialogue: [
        "您好。谢谢您今天来这里。",
        "你好。请问您今天来{place}",
        "是的，咳嗽很严重，越来越糟。",
        "听。开始。咳嗽是什么时候哪一天",
        "大约四天前。昨晚也发烧了。",
        "还有其他您的姓吗？",
        "有一点喉咙痛。没有其他症状。",
        "所以主要问题是候诊区对吗？"
      ],
      roleplay: [
        "{a_person}担心咳嗽",
        "Hỏi lý do đến khám, thời điểm bắt đầu, triệu chứng kèm theo rồi tóm tắt; dùng đủ 4 mẫu câu của bài",
        "您好。谢谢您今天来这里。我有点担心这个咳嗽。"
      ]
    },
    {
      title: "询问频率和持续时间",
      situation: "{Person_vi} kể về cơn đau lúc có lúc không, bạn hỏi tần suất và thời gian kéo dài",
      skill: "structure",
      focus: "Câu hỏi How often / How long",
      goal: "Hỏi tần suất, thời gian kéo dài và lúc nào nặng hơn",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "疼痛",
          "téng tòng",
          "n",
          "cơn đau"
        ],
        [
          "发生",
          "fā shēng",
          "v",
          "xảy ra"
        ],
        [
          "持续",
          "chí xù",
          "v",
          "kéo dài"
        ],
        [
          "食物",
          "shí wù",
          "n",
          "thức ăn"
        ],
        [
          "早上",
          "zǎo shang",
          "n",
          "buổi sáng"
        ]
      ],
      frames: [
        {
          en: "请问…疼痛发生的频率是多少？",
          vi: "Xin hỏi… tần suất đau là bao nhiêu?",
          structure: "请问 + 疼痛 + 发生的频率 + 是多少",
          usage: "用于询问疼痛的发生频率。"
        },
        {
          en: "每次疼痛持续多久…？",
          vi: "Mỗi lần đau kéo dài bao lâu…?",
          structure: "每次 + 疼痛 + 持续 + 多久",
          usage: "用于询问疼痛持续的时间。"
        },
        {
          en: "吃完食物后…会好些吗？",
          vi: "Sau khi ăn xong thức ăn… có đỡ hơn không?",
          structure: "吃完 + 食物 + 后 + 会好些吗",
          usage: "用于询问吃东西后疼痛是否减轻。"
        },
        {
          en: "早上还是晚上…更严重？",
          vi: "Buổi sáng hay buổi tối… nặng hơn?",
          structure: "早上还是 + 晚上 + 更严重",
          usage: "用于询问疼痛在不同时间的严重程度。"
        }
      ],
      dialogue: [
        "您好。疼痛有时会发生，有时不会。",
        "请问{place}疼痛发生的频率是多少？",
        "每天两到三次。",
        "每次疼痛持续多久哪一天？",
        "大约三十分钟，然后就停止。",
        "吃完食物后您的姓会好些吗？",
        "不，吃完后会更严重。",
        "早上还是晚上候诊区更严重？"
      ],
      roleplay: [
        "{a_person}描述疼痛的情况",
        "Hỏi tần suất, thời gian kéo dài, điều làm đỡ đau và lúc nào nặng hơn; dùng đủ 4 mẫu câu của bài",
        "您好，疼痛有时会发生，有时不会。"
      ]
    },
    {
      title: "询问常见症状",
      situation: "Hỏi {person_vi} lần lượt các triệu chứng thường gặp và tóm tắt lại",
      skill: "vocabulary",
      focus: "Từ vựng triệu chứng thường gặp",
      goal: "Hỏi được 4–5 triệu chứng và tóm tắt lại chính xác",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "呕吐",
          "ǒu tǔ",
          "v",
          "nôn"
        ],
        [
          "腹泻",
          "fù xiè",
          "n",
          "tiêu chảy"
        ],
        [
          "食欲",
          "shí yù",
          "n",
          "sự thèm ăn"
        ],
        [
          "皮疹",
          "pí zhěn",
          "n",
          "phát ban"
        ],
        [
          "疲劳",
          "pí láo",
          "n",
          "mệt mỏi"
        ]
      ],
      frames: [
        {
          en: "最近有没有…？",
          vi: "Dạo này có… không?",
          structure: "最近有没有 + triệu chứng",
          usage: "Hỏi về triệu chứng gần đây."
        },
        {
          en: "你觉得…怎么样？",
          vi: "Bạn thấy… thế nào?",
          structure: "你觉得 + triệu chứng + 怎么样",
          usage: "Hỏi về tình trạng triệu chứng."
        },
        {
          en: "你注意到皮肤上有…吗？",
          vi: "Bạn có thấy trên da có… không?",
          structure: "你注意到 + triệu chứng + 吗",
          usage: "Hỏi về triệu chứng trên da."
        },
        {
          en: "总结一下，…还有其他吗？",
          vi: "Tóm tắt lại, … còn gì khác không?",
          structure: "总结一下，+ triệu chứng + 还有其他吗",
          usage: "Tóm tắt triệu chứng đã hỏi."
        }
      ],
      dialogue: [
        "您好。最近有没有呕吐？",
        "最近有没有{place}？",
        "我明白了。你觉得食欲怎么样？",
        "你觉得哪一天怎么样？",
        "好的。你注意到皮肤上有皮疹吗？",
        "你注意到皮肤上有您的姓吗？",
        "总结一下，呕吐，腹泻，食欲不好和疲劳。还有其他吗？",
        "总结一下，候诊区还有其他吗？"
      ],
      roleplay: [
        "{a_person}有胃部问题",
        "Hỏi lần lượt 4–5 triệu chứng rồi tóm tắt lại; dùng đủ 4 mẫu câu của bài",
        "您好，最近有没有呕吐？"
      ]
    },
    {
      title: "解释下一步",
      situation: "Giải thích cho {person_vi} các bước khám hoặc xét nghiệm sắp làm",
      skill: "fluency",
      focus: "Giải thích theo trình tự First / Then",
      goal: "Giải thích 2–3 bước tiếp theo và trấn an về thời gian",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "温度",
          "wēn dù",
          "n",
          "nhiệt độ"
        ],
        [
          "血压",
          "xuè yā",
          "n",
          "huyết áp"
        ],
        [
          "血液",
          "xuè yè",
          "n",
          "máu"
        ],
        [
          "感觉",
          "gǎn jué",
          "n",
          "cảm giác"
        ],
        [
          "分钟",
          "fēn zhōng",
          "n",
          "phút"
        ]
      ],
      frames: [
        {
          en: "首先，我要检查…",
          vi: "Đầu tiên, tôi sẽ kiểm tra …",
          structure: "首先，我要检查 + danh từ",
          usage: "Dùng để giới thiệu bước đầu tiên trong quy trình khám."
        },
        {
          en: "然后，我们将做…",
          vi: "Sau đó, chúng ta sẽ làm …",
          structure: "然后，我们将做 + danh từ",
          usage: "Dùng để giới thiệu bước tiếp theo trong quy trình."
        },
        {
          en: "你可能会感到…",
          vi: "Bạn có thể cảm thấy …",
          structure: "你可能会感到 + cảm giác",
          usage: "Dùng để trấn an bệnh nhân về cảm giác trong quá trình khám."
        },
        {
          en: "这不会很久，大约…",
          vi: "Điều này sẽ không lâu, khoảng …",
          structure: "这不会很久，大约 + thời gian",
          usage: "Dùng để thông báo thời gian dự kiến cho quy trình."
        }
      ],
      dialogue: [
        "您好。请问接下来会发生什么？",
        "首先，我要检查{place}",
        "好的。然后呢？",
        "分钟。感觉。血液。血压。温度。然后，我们将做哪一天",
        "会疼吗？",
        "你可能会感到您的姓",
        "这一切会花多长时间？",
        "这不会很久，大约候诊区"
      ],
      roleplay: [
        "{a_person}想知道接下来会发生什么",
        "Giải thích 2–3 bước tiếp theo, báo trước cảm giác và trấn an về thời gian; dùng đủ 4 mẫu câu của bài",
        "您好，请问接下来会发生什么？"
      ]
    },
    {
      title: "给药物使用说明",
      situation: "Hướng dẫn {person_vi} liều dùng, số lần và thời điểm dùng thuốc",
      skill: "pronunciation",
      focus: "Đọc rõ liều lượng, phân biệt 15/50",
      goal: "Hướng dẫn liều, số lần, thời điểm và số ngày dùng thuốc rõ ràng",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "药片",
          "yào piàn",
          "n",
          "viên thuốc"
        ],
        [
          "剂量",
          "jì liàng",
          "n",
          "liều lượng"
        ],
        [
          "天",
          "tiān",
          "n",
          "ngày"
        ],
        [
          "吃",
          "chī",
          "v",
          "dùng"
        ],
        [
          "保持",
          "bǎo chí",
          "v",
          "tiếp tục"
        ]
      ],
      frames: [
        {
          en: "请问…药片，…次，…天。",
          vi: "Xin hỏi … viên thuốc, … lần, … ngày.",
          structure: "请问 + liều thuốc + 剂量 + 次 + 天",
          usage: "Hỏi về liều dùng thuốc, số lần và thời gian."
        },
        {
          en: "每片是…毫克。",
          vi: "Mỗi viên là … miligam.",
          structure: "每片是 + liều lượng + 毫克",
          usage: "Thông báo liều lượng trong mỗi viên thuốc."
        },
        {
          en: "这是…，不是…。",
          vi: "Đây là …, không phải ….",
          structure: "这是 + liều lượng + , 不是 + liều lượng",
          usage: "Phân biệt giữa hai liều lượng."
        },
        {
          en: "请保持…天，即使…好转。",
          vi: "Xin hãy tiếp tục … ngày, ngay cả khi … tốt hơn.",
          structure: "请保持 + thời gian + 天，即使 + tình trạng",
          usage: "Hướng dẫn tiếp tục dùng thuốc trong thời gian nhất định."
        }
      ],
      dialogue: [
        "您好。请问如何使用这药？",
        "请问{place}药片，{place}次，{place}天。",
        "每片是十五毫克。",
        "剂量。每片是哪一天毫克。",
        "这是十五，一五， 不是五十。",
        "这是您的姓，不是您的姓。",
        "请保持吃七天，即使感觉好转。",
        "请保持候诊区天，即使候诊区好转。"
      ],
      roleplay: [
        "{a_person}在诊所询问药物使用",
        "Hướng dẫn liều dùng, số lần, hàm lượng và số ngày dùng thuốc, đọc số 15/50 rõ ràng; dùng đủ 4 mẫu câu của bài",
        "您好，我有这个新药。请问如何使用？"
      ]
    },
    {
      title: "回顾：从欢迎到用药",
      situation: "Ôn tập: hỏi triệu chứng, tần suất, giải thích bước khám và hướng dẫn dùng thuốc cho {person_vi}",
      skill: "reflex",
      focus: "Nối các mẫu câu tuần 1 thành một lượt khám",
      goal: "Hỏi triệu chứng, tần suất và hướng dẫn dùng thuốc liền mạch",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "头痛",
          "tóu tòng",
          "n",
          "đau đầu"
        ],
        [
          "一侧",
          "yī cè",
          "n",
          "một bên"
        ],
        [
          "眩晕",
          "xuàn yūn",
          "n",
          "chóng mặt"
        ],
        [
          "安静",
          "ān jìng",
          "adj",
          "yên tĩnh"
        ],
        [
          "药物",
          "yào wù",
          "n",
          "thuốc"
        ]
      ],
      frames: [
        {
          en: "请告诉我更多关于…",
          vi: "Xin hãy cho tôi biết thêm về …",
          structure: "请告诉我更多关于 + triệu chứng",
          usage: "Câu hỏi để tìm hiểu thêm về triệu chứng."
        },
        {
          en: "这发生在每天还是只有有时候？…",
          vi: "Điều này xảy ra mỗi ngày hay chỉ thỉnh thoảng?",
          structure: "这发生在 + tần suất + 还是 + chỉ thỉnh thoảng",
          usage: "Hỏi về tần suất triệu chứng."
        },
        {
          en: "当它发生时，躺在安静、黑暗的房间里有帮助。…",
          vi: "Khi điều này xảy ra, nằm trong một căn phòng yên tĩnh và tối có ích.",
          structure: "当它发生时，+ mẹo xử lý",
          usage: "Đưa ra mẹo xử lý triệu chứng."
        },
        {
          en: "你可以根据需要服用…，但一天不要超过…",
          vi: "Bạn có thể dùng … khi cần, nhưng không quá … một ngày.",
          structure: "你可以根据需要服用 + thuốc +，但一天不要超过 + số lượng",
          usage: "Hướng dẫn sử dụng thuốc."
        }
      ],
      dialogue: [
        "您好。您能帮我吗？我有头痛。",
        "请告诉我更多关于{place}",
        "它在一侧，有时伴随眩晕。",
        "这发生在每天还是只有有时候？哪一天",
        "几乎每天，通常在下午。",
        "当它发生时，躺在安静、黑暗的房间里有帮助。您的姓",
        "好的，有什么药物可以用吗？",
        "你可以根据需要服用候诊区，但一天不要超过候诊区"
      ],
      roleplay: [
        "{a_person}有一个新问题",
        "Hỏi triệu chứng, tần suất, đưa mẹo xử lý và hướng dẫn thuốc; dùng đủ 4 mẫu câu của bài",
        "您好。我希望您能帮忙。这些头痛不正常。"
      ]
    },
    {
      title: "安慰担心的{person}",
      situation: "{Person_vi} rất lo lắng, bạn trấn an bằng lời nói nhẹ nhàng và thông tin rõ ràng",
      skill: "politeness",
      focus: "Trấn an bằng câu ngắn, ấm áp",
      goal: "Trấn an bằng 3 ý: phổ biến, không nghiêm trọng, khi nào khỏe lại",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "感染",
          "gǎn rǎn",
          "n",
          "nhiễm trùng"
        ],
        [
          "雨季",
          "yǔ jì",
          "n",
          "mùa mưa"
        ],
        [
          "严重",
          "yán zhòng",
          "adj",
          "nghiêm trọng"
        ],
        [
          "恢复",
          "huī fù",
          "v",
          "khôi phục"
        ],
        [
          "手",
          "shǒu",
          "n",
          "tay"
        ]
      ],
      frames: [
        {
          en: "别担心，…是很常见的。",
          vi: "Đừng lo lắng, … là rất phổ biến.",
          structure: "别担心，+ tình trạng + 是很常见的。",
          usage: "Câu trấn an, dùng để giảm bớt lo lắng cho bệnh nhân."
        },
        {
          en: "从我所看到的，…",
          vi: "Từ những gì tôi thấy, …",
          structure: "从我所看到的，+ tình trạng。",
          usage: "Dùng để đưa ra đánh giá về tình trạng sức khỏe của bệnh nhân."
        },
        {
          en: "大多数病人在…恢复。",
          vi: "Hầu hết bệnh nhân sẽ … trong.",
          structure: "大多数病人在+ thời gian+恢复。",
          usage: "Câu thông báo về thời gian phục hồi cho bệnh nhân."
        },
        {
          en: "如果你需要什么，我会在这里。…",
          vi: "Nếu bạn cần gì, tôi sẽ ở đây.",
          structure: "如果你需要什么，+ tôi sẽ ở đây。",
          usage: "Câu hứa hẹn hỗ trợ cho bệnh nhân."
        }
      ],
      dialogue: [
        "我真的很担心。这严重吗？",
        "别担心，{place}是很常见的。",
        "你确定吗？",
        "手。雨季。感染。从我所看到的，哪一天",
        "什么时候会好起来？",
        "大多数病人在您的姓恢复。",
        "谢谢。我现在感觉好一点了。",
        "如果你需要什么，我会在这里。候诊区"
      ],
      roleplay: [
        "一个非常担心的{person}",
        "Trấn an: bệnh phổ biến, không nghiêm trọng, khi nào khỏe lại và bạn luôn hỗ trợ; dùng đủ 4 mẫu câu của bài",
        "我很担心。请告诉我真相。这是坏事吗？"
      ]
    },
    {
      title: "简单解释检测结果",
      situation: "Giải thích kết quả xét nghiệm cho {person_vi} bằng từ ngữ đơn giản",
      skill: "structure",
      focus: "Dùng mẫu câu The results show that …",
      goal: "Giải thích phần bình thường, phần bất thường và bước tiếp theo",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "结果",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "正常",
          "zhèng cháng",
          "adj",
          "bình thường"
        ],
        [
          "问题",
          "wèn tí",
          "n",
          "vấn đề"
        ],
        [
          "监测",
          "jiān cè",
          "v",
          "theo dõi"
        ],
        [
          "水平",
          "shuǐ píng",
          "n",
          "mức độ"
        ]
      ],
      frames: [
        {
          en: "结果显示…",
          vi: "Kết quả cho thấy …",
          structure: "结果显示 + 具体内容",
          usage: "用来简单解释检查结果，通常后面跟着具体信息。"
        },
        {
          en: "唯一的问题是…",
          vi: "Vấn đề duy nhất là …",
          structure: "唯一的问题是 + 具体问题",
          usage: "用来指出检查结果中的异常情况。"
        },
        {
          en: "这意味着我们需要…",
          vi: "Điều này có nghĩa là chúng ta cần …",
          structure: "这意味着我们需要 + 具体行动",
          usage: "用来说明接下来的步骤。"
        },
        {
          en: "我们将在…再次检查…",
          vi: "Chúng ta sẽ kiểm tra lại vào … để kiểm tra …",
          structure: "我们将在 + 时间 + 再次检查 + 具体内容",
          usage: "用来告知患者下次检查的时间和内容。"
        }
      ],
      dialogue: [
        "您好。结果准备好了吗？我很紧张。",
        "结果显示{place}",
        "大多数？有什么问题吗？",
        "水平。监测。正常。唯一的问题是哪一天",
        "那危险吗？",
        "这意味着我们需要您的姓",
        "接下来会发生什么？",
        "我们将在候诊区再次检查候诊区"
      ],
      roleplay: [
        "{a_person}等待检查结果",
        "Giải thích kết quả: phần bình thường, phần bất thường, ý nghĩa và bước tiếp theo; dùng đủ 4 mẫu câu của bài",
        "您好，检查结果出来了吗？我很紧张。"
      ]
    },
    {
      title: "提供简单的健康建议",
      situation: "Đưa ra lời khuyên về vận động và ăn uống tại nhà cho {person_vi}",
      skill: "vocabulary",
      focus: "Từ vựng lời khuyên sức khỏe",
      goal: "Đưa ra 3 lời khuyên về vận động, ăn uống và nước uống",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "锻炼",
          "duàn liàn",
          "v",
          "tập thể dục"
        ],
        [
          "蔬菜",
          "shū cài",
          "n",
          "rau"
        ],
        [
          "盐",
          "yán",
          "n",
          "muối"
        ],
        [
          "水",
          "shuǐ",
          "n",
          "nước"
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
          en: "在家里做一些轻松的锻炼是个好主意，比如…",
          vi: "Tại nhà, tập một số bài tập nhẹ là một ý tưởng tốt, chẳng hạn như …",
          structure: "在家里做一些轻松的锻炼是个好主意，比如 + 例子",
          usage: "建议进行轻松的锻炼，后面可以加上具体的例子。"
        },
        {
          en: "尽量多吃…，少吃…",
          vi: "Cố gắng ăn nhiều … và ít …",
          structure: "尽量多吃 + 食物 + ，少吃 + 食物",
          usage: "给出饮食建议时可以使用这个句型。"
        },
        {
          en: "每天喝足够的水是很重要的。…",
          vi: "Uống đủ nước mỗi ngày là rất quan trọng.",
          structure: "每天喝 + 量 + 的水是很重要的。",
          usage: "强调喝水的重要性。"
        },
        {
          en: "像每周改变一个小习惯可以带来很大的不同。…",
          vi: "Như thay đổi một thói quen nhỏ mỗi tuần có thể tạo ra sự khác biệt lớn.",
          structure: "像 + 改变 + 习惯 + 可以带来 + 结果。",
          usage: "建议逐步改变生活习惯。"
        }
      ],
      dialogue: [
        "您好。我们可以在家里做些什么？",
        "在家里做一些轻松的锻炼是个好主意，比如{place}",
        "那饮食呢？",
        "盐。蔬菜。尽量多吃哪一天，少吃哪一天",
        "还有其他建议吗？",
        "每天喝足够的水是很重要的。您的姓",
        "这需要很多改变。",
        "像每周改变一个小习惯可以带来很大的不同。候诊区"
      ],
      roleplay: [
        "{a_person}想要在家里获得建议",
        "Đưa ra lời khuyên về vận động, ăn uống, nước uống và động viên; dùng đủ 4 mẫu câu của bài",
        "您好，有什么我们可以在家里做的来帮助吗？"
      ]
    },
    {
      title: "询问过敏和病史",
      situation: "Hỏi {person_vi} về dị ứng, thuốc đang dùng và tiền sử bệnh trong lần khám đầu",
      skill: "listening",
      focus: "Nghe và ghi chép thông tin quan trọng",
      goal: "Hỏi về dị ứng, thuốc đang dùng và tiền sử phẫu thuật, ghi chú lại",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "过敏说明",
          "guò mǐn",
          "n",
          "dị ứng"
        ],
        [
          "今日药物",
          "yào wù",
          "n",
          "thuốc"
        ],
        [
          "手术说明",
          "shǒu shù",
          "n",
          "phẫu thuật"
        ],
        [
          "家族说明",
          "jiā zú",
          "n",
          "gia đình"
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
          en: "请问您对…有过敏说明吗？",
          vi: "Xin hỏi bạn có dị ứng với … không?",
          structure: "请问您对 + 名词 + 有过敏说明吗？",
          usage: "用来询问病人是否对某种药物或食物过敏。"
        },
        {
          en: "谢谢，我会记录下来。现在有…吗？",
          vi: "Cảm ơn, tôi sẽ ghi chép lại. Hiện tại có … không?",
          structure: "谢谢，我会记录下来。现在有 + 名词 + 吗？",
          usage: "用来确认病人目前是否在使用某种药物。"
        },
        {
          en: "过去有没有…？",
          vi: "Trong quá khứ có từng … không?",
          structure: "过去有没有 + 名词 + ？",
          usage: "用来询问病人过去的病史或手术情况。"
        },
        {
          en: "很好。家里有没有…？",
          vi: "Tốt. Trong gia đình có ai mắc … không?",
          structure: "很好。家里有没有 + 名词 + ？",
          usage: "用来询问病人家族的健康状况。"
        }
      ],
      dialogue: [
        "您好。请问您对今日药物有过敏说明吗？",
        "请问您对{place}有过敏说明吗？",
        "有的，我每天早上都吃。",
        "谢谢，我会记录下来。现在有哪一天吗？",
        "有的，五年前做过一个小手术说明。",
        "过去有没有您的姓？",
        "没有，家族说明里没有这种病。",
        "很好。家里有没有候诊区？"
      ],
      roleplay: [
        "{a_person}在第一次就诊",
        "Hỏi về dị ứng, thuốc đang dùng, tiền sử phẫu thuật và bệnh trong gia đình, ghi chú lại; dùng đủ 4 mẫu câu của bài",
        "您好，这是我们的第一次就诊。您需要知道什么？"
      ]
    },
    {
      title: "预约后续检查",
      situation: "Hẹn {person_vi} ngày tái khám và xử lý khi họ muốn đổi giờ",
      skill: "reflex",
      focus: "Đề xuất và chốt lịch nhanh",
      goal: "Hẹn tái khám, đổi giờ khi được yêu cầu và xác nhận lại",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "复诊说明",
          "fù zhěn",
          "n",
          "tái khám"
        ],
        [
          "星期二",
          "xīng qī èr",
          "n",
          "thứ ba"
        ],
        [
          "完美",
          "wán měi",
          "adj",
          "hoàn hảo"
        ],
        [
          "短信说明",
          "duǎn xìn",
          "n",
          "tin nhắn"
        ],
        [
          "十点",
          "shí diǎn",
          "n",
          "mười giờ"
        ]
      ],
      frames: [
        {
          en: "请在…回来复诊说明。",
          vi: "Xin hãy trở lại … để tái khám.",
          structure: "请在 + thời gian + 回来复诊说明",
          usage: "Câu nhắc nhở bệnh nhân quay lại để tái khám."
        },
        {
          en: "星期二的…可以吗？",
          vi: "Thứ ba … có được không?",
          structure: "星期二的 + thời gian + 可以吗",
          usage: "Câu hỏi về thời gian hẹn tái khám."
        },
        {
          en: "没问题。我可以改到…",
          vi: "Không vấn đề gì. Tôi có thể đổi sang …",
          structure: "没问题。我可以改到 + thời gian",
          usage: "Câu xác nhận việc đổi thời gian hẹn."
        },
        {
          en: "我们会发…提醒您。",
          vi: "Chúng tôi sẽ gửi … để nhắc nhở bạn.",
          structure: "我们会发 + tin nhắn + 提醒您",
          usage: "Câu thông báo sẽ gửi tin nhắn nhắc nhở."
        }
      ],
      dialogue: [
        "您好。我们结束今天的看诊了吗？",
        "请在{place}回来复诊说明。",
        "好的。具体是什么时候？",
        "短信说明。星期二的哪一天可以吗？",
        "抱歉，我们可以改成别的时间吗？九点太早了。",
        "没问题。我可以改到您的姓",
        "十点完美。谢谢。",
        "我们会发候诊区提醒您。"
      ],
      roleplay: [
        "{a_person}结束看诊",
        "Hẹn tái khám, đề xuất giờ, đổi giờ khi được yêu cầu và hứa nhắc lịch; dùng đủ 4 mẫu câu của bài",
        "谢谢。我们需要回来吗？"
      ]
    },
    {
      title: "将患者交给{a_person}",
      situation: "Bàn giao tình trạng một ca bệnh cho {person_vi} khi đổi ca",
      skill: "structure",
      focus: "Bàn giao theo thứ tự: tình trạng, lưu ý, việc tiếp theo",
      goal: "Bàn giao tình trạng, điều cần theo dõi và giờ dùng thuốc tiếp theo",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "稳定事项",
          "wěn dìng",
          "adj",
          "ổn định"
        ],
        [
          "注意说明",
          "zhù yì",
          "v",
          "chú ý"
        ],
        [
          "剂量事项",
          "jì liàng",
          "n",
          "liều lượng"
        ],
        [
          "下午说明",
          "xià wǔ",
          "n",
          "buổi chiều"
        ],
        [
          "记录说明",
          "jì lù",
          "n",
          "biên bản"
        ]
      ],
      frames: [
        {
          en: "病人{person}在…是{status}。",
          vi: "Bệnh nhân {person} ở … là {status}.",
          structure: "病人 + 姓名 + 在 + 地点 + 是 + 状态",
          usage: "用来描述病人的状态和位置。"
        },
        {
          en: "请注意说明…",
          vi: "Xin chú ý …",
          structure: "请注意说明 + 事项",
          usage: "用来提醒注意事项。"
        },
        {
          en: "下一剂在…",
          vi: "Liều tiếp theo vào …",
          structure: "下一剂在 + 时间",
          usage: "用来说明下一个用药时间。"
        },
        {
          en: "一切都在…上。",
          vi: "Mọi thứ đều ở …",
          structure: "一切都在 + 记录说明 + 上",
          usage: "用来确认记录的存在。"
        }
      ],
      dialogue: [
        "您好。在您换班之前，有什么重要的事情吗？",
        "病人{person}在{place}是{status}。",
        "好的，有什么问题吗？",
        "记录说明。下午说明。剂量事项。稳定事项。请注意说明哪一天",
        "好的，下一剂在几点？",
        "下一剂在您的姓",
        "明白了，还有其他事情吗？",
        "一切都在候诊区上。"
      ],
      roleplay: [
        "{a_person}开始下一班",
        "Bàn giao tình trạng, điều cần theo dõi, giờ thuốc tiếp theo và nơi ghi chép; dùng đủ 4 mẫu câu của bài",
        "您好，我来了。今天我需要注意谁？"
      ]
    },
    {
      title: "回顾：结果、建议和后续",
      situation: "Ôn tập: trấn an, giải thích kết quả, khuyên và hẹn tái khám cho {person_vi}",
      skill: "fluency",
      focus: "Nói liền mạch các mẫu câu tuần 2",
      goal: "Trấn an, giải thích kết quả, hỏi dị ứng, khuyên và hẹn tái khám",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "轻微",
          "qīng wēi",
          "adj",
          "nhẹ"
        ],
        [
          "感染事项",
          "gǎn rǎn",
          "n",
          "sự nhiễm trùng"
        ],
        [
          "药物流程",
          "yào wù",
          "n",
          "thuốc"
        ],
        [
          "休息说明",
          "xiū xī",
          "v",
          "nghỉ ngơi"
        ],
        [
          "检查说明",
          "jiǎn chá",
          "v",
          "kiểm tra"
        ]
      ],
      frames: [
        {
          en: "别担心，结果是…",
          vi: "Đừng lo lắng, kết quả là …",
          structure: "别担心，结果是 + tình trạng",
          usage: "Dùng để trấn an bệnh nhân về kết quả."
        },
        {
          en: "在开始抗生素之前，您对…有过敏吗？",
          vi: "Trước khi bắt đầu kháng sinh, bạn có dị ứng với … không?",
          structure: "在开始 + thuốc + 之前，您对 + dị ứng + 有吗？",
          usage: "Hỏi về dị ứng trước khi kê đơn thuốc."
        },
        {
          en: "现在最好的办法是…",
          vi: "Bây giờ, cách tốt nhất là …",
          structure: "现在最好的办法是 + hành động",
          usage: "Đưa ra lời khuyên về cách xử lý tình trạng hiện tại."
        },
        {
          en: "我们星期一早上再检查说明一下。…",
          vi: "Chúng ta sẽ kiểm tra lại vào sáng thứ Hai.",
          structure: "我们 + thời gian + 再检查说明一下。",
          usage: "Hẹn tái khám cho bệnh nhân."
        }
      ],
      dialogue: [
        "结果不好吗？我很担心。",
        "别担心，结果是{place}",
        "这很严重吗？我们该怎么办？",
        "休息说明。药物流程。感染事项。轻微。在开始抗生素之前，您对哪一天有过敏吗？",
        "没有，我们知道的没有。",
        "现在最好的办法是您的姓",
        "好的。我们需要再来吗？",
        "我们星期一早上再检查说明一下。候诊区"
      ],
      roleplay: [
        "一位担心的{person}在检查后",
        "Trấn an, báo kết quả, hỏi dị ứng, khuyên nghỉ ngơi và hẹn kiểm tra lại; dùng đủ 4 mẫu câu của bài",
        "您好。检查结果怎么样？我很担心。"
      ]
    },
    {
      title: "解释副作用",
      situation: "{Person_vi} hỏi về tác dụng phụ, bạn giải thích điều bình thường và khi nào cần ngừng thuốc",
      skill: "vocabulary",
      focus: "Từ vựng về tác dụng phụ",
      goal: "Giải thích tác dụng phụ thường gặp và dấu hiệu cần ngừng thuốc",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "嗜睡",
          "shì shuì",
          "n",
          "buồn ngủ"
        ],
        [
          "肚子不舒服",
          "dù zi bù shū fu",
          "phr",
          "đau bụng"
        ],
        [
          "避免",
          "bì miǎn",
          "v",
          "tránh"
        ],
        [
          "肿胀说明",
          "zhǒng zhàng",
          "n",
          "sưng"
        ],
        [
          "皮疹事项",
          "pí zhěn",
          "n",
          "phát ban"
        ]
      ],
      frames: [
        {
          en: "常见的副作用是…",
          vi: "Một tác dụng phụ thường gặp là …",
          structure: "常见的副作用是 + 名词",
          usage: "用于描述药物的副作用。"
        },
        {
          en: "它还可能导致…",
          vi: "Nó cũng có thể gây ra …",
          structure: "它还可能导致 + 名词",
          usage: "用于说明药物可能引起的其他症状。"
        },
        {
          en: "请在服用这种药物时不要…",
          vi: "Xin đừng … trong khi dùng thuốc này.",
          structure: "请在服用这种药物时不要 + 动词",
          usage: "用于提醒病人避免的行为。"
        },
        {
          en: "如果您注意到…，请停止用药并联系我们。",
          vi: "Nếu bạn nhận thấy …, hãy ngừng thuốc và gọi cho chúng tôi.",
          structure: "如果您注意到 + 名词 + ，请停止用药并联系我们。",
          usage: "用于告知病人何时需要停止用药。"
        }
      ],
      dialogue: [
        "您有任何副作用吗？",
        "常见的副作用是{place}",
        "那危险吗？",
        "皮疹事项。肿胀说明。肚子不舒服。嗜睡。它还可能导致哪一天",
        "我们应该避免什么吗？",
        "请在服用这种药物时不要您的姓",
        "如果有不良反应怎么办？",
        "如果您注意到候诊区，请停止用药并联系我们。"
      ],
      roleplay: [
        "{a_person}询问副作用",
        "Giải thích tác dụng phụ thường gặp, việc cần tránh và khi nào cần ngừng thuốc; dùng đủ 4 mẫu câu của bài",
        "我在网上读到这个药物。它安全吗？"
      ]
    },
    {
      title: "更新{a_person}",
      situation: "{Person_vi} hỏi tình hình, bạn cập nhật nhẹ nhàng, rõ ràng và nói giờ thăm",
      skill: "politeness",
      focus: "Cập nhật tình trạng nhẹ nhàng, tế nhị",
      goal: "Cập nhật tình trạng, giờ thăm và lưu ý một cách lịch sự",
      with: [
        "partners"
      ],
      words: [
        [
          "休息事项",
          "xiū xī",
          "v",
          "nghỉ ngơi"
        ],
        [
          "今日稳定",
          "wěn dìng",
          "adj",
          "ổn định"
        ],
        [
          "改善说明",
          "gǎi shàn",
          "v",
          "cải thiện"
        ],
        [
          "探视",
          "tàn shì",
          "n",
          "thăm bệnh"
        ],
        [
          "食物事项",
          "shí wù",
          "n",
          "thức ăn"
        ]
      ],
      frames: [
        {
          en: "...正在休息事项，情况是...…",
          vi: "... đang nghỉ ngơi, tình hình là...",
          structure: "...正在休息事项，情况是 + tính từ",
          usage: "Câu thông báo tình trạng bệnh nhân."
        },
        {
          en: "我怕你现在不能…",
          vi: "Tôi e rằng bạn không thể… ngay bây giờ.",
          structure: "我怕你现在不能 + động từ",
          usage: "Câu từ chối một cách lịch sự."
        },
        {
          en: "探视时间是从…到…",
          vi: "Giờ thăm là từ … đến …",
          structure: "探视时间是从 + thời gian + 到 + thời gian",
          usage: "Câu thông báo giờ thăm."
        },
        {
          en: "请在…之前和我确认…",
          vi: "Xin vui lòng xác nhận với tôi trước khi…",
          structure: "请在 + thời gian + 之前和我确认 + nội dung",
          usage: "Câu yêu cầu xác nhận trước khi làm gì."
        }
      ],
      dialogue: [
        "您好，您能告诉我他现在的情况吗？",
        "...正在休息事项，情况是...{place}",
        "太好了。我可以去探视他吗？",
        "改善说明。今日稳定。我怕你现在不能哪一天",
        "那我什么时候可以探视？",
        "探视时间是从您的姓到您的姓",
        "好的。我可以带一些食物事项吗？",
        "请在候诊区之前和我确认候诊区"
      ],
      roleplay: [
        "一位担心的{person}在等候区",
        "Cập nhật tình trạng, từ chối khéo, báo giờ thăm và lưu ý về đồ ăn; dùng đủ 4 mẫu câu của bài",
        "您好，没人告诉我任何事情。他的情况怎么样？"
      ]
    },
    {
      title: "解释如何准备检测",
      situation: "Hướng dẫn {person_vi} cách chuẩn bị trước buổi xét nghiệm",
      skill: "structure",
      focus: "Dùng Before … please don't … và Please bring …",
      goal: "Hướng dẫn nhịn ăn, được uống gì, giờ đến và giấy tờ mang theo",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "空腹说明",
          "kōng fù",
          "n",
          "nhịn ăn"
        ],
        [
          "水事项",
          "shuǐ",
          "n",
          "nước"
        ],
        [
          "保险卡说明",
          "bǎo xiǎn kǎ",
          "n",
          "thẻ bảo hiểm"
        ],
        [
          "今日结果",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "今日问题",
          "wèn tí",
          "n",
          "câu hỏi"
        ]
      ],
      frames: [
        {
          en: "在检查之前，请不要…",
          vi: "Trước khi kiểm tra, xin đừng …",
          structure: "在检查之前，请不要 + hành động",
          usage: "Câu nhắc nhở trước khi kiểm tra, nhấn mạnh điều cần tránh."
        },
        {
          en: "您可以喝一些水事项，但不要…",
          vi: "Bạn có thể uống một ít nước, nhưng không…",
          structure: "您可以 + hành động，但不要 + hành động",
          usage: "Câu hướng dẫn về việc uống nước trước khi kiểm tra."
        },
        {
          en: "请在…到达，并带上…",
          vi: "Xin hãy đến vào … và mang theo …",
          structure: "请在 + thời gian + 到达，并带上 + vật phẩm",
          usage: "Câu hướng dẫn về thời gian và giấy tờ cần mang theo."
        },
        {
          en: "如果您有任何今日问题，请在…之前给我们打电话。",
          vi: "Nếu bạn có bất kỳ câu hỏi nào, xin hãy gọi cho chúng tôi trước …",
          structure: "如果您有任何今日问题，请在 + thời gian + 之前给我们打电话",
          usage: "Câu nhắc nhở liên lạc nếu có thắc mắc."
        }
      ],
      dialogue: [
        "您好。我们要做检查。请问我们需要做什么？",
        "在检查之前，请不要{place}",
        "我们可以喝水事项吗？",
        "今日结果。保险卡说明。空腹说明。您可以喝一些水事项，但不要哪一天",
        "我们应该在几点到达，并带上什么？",
        "请在您的姓到达，并带上您的姓",
        "好的，还有其他需要注意的吗？",
        "如果您有任何今日问题，请在候诊区之前给我们打电话。"
      ],
      roleplay: [
        "{a_person} 预约检查",
        "Hướng dẫn nhịn ăn, được uống gì, giờ đến và giấy tờ mang theo; dùng đủ 4 mẫu câu của bài",
        "您好，我们有预约。请问我们需要做什么？"
      ]
    },
    {
      title: "确认{person}理解",
      situation: "Nhờ {person_vi} nhắc lại hướng dẫn để chắc họ hiểu đúng và sửa chỗ sai",
      skill: "listening",
      focus: "Nghe người bệnh nhắc lại và sửa nhẹ nhàng",
      goal: "Nhờ nhắc lại hướng dẫn, phát hiện và sửa chỗ hiểu sai",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "今日剂量",
          "jì liàng",
          "n",
          "liều lượng"
        ],
        [
          "早上说明",
          "zǎo shàng",
          "n",
          "buổi sáng"
        ],
        [
          "晚上说明",
          "wǎn shàng",
          "n",
          "buổi tối"
        ],
        [
          "混淆说明",
          "hùn xiáo",
          "v",
          "nhầm lẫn"
        ],
        [
          "天数说明",
          "tiān shù",
          "n",
          "số ngày"
        ]
      ],
      frames: [
        {
          en: "你能告诉我…的今日剂量吗？",
          vi: "Bạn có thể cho tôi biết…liều lượng không?",
          structure: "你能告诉我 + … + 的今日剂量吗？",
          usage: "用来询问药物的剂量，强调具体内容。"
        },
        {
          en: "不太对。实际上是…",
          vi: "Không đúng lắm. Thực ra là…",
          structure: "不太对。实际上是 + …",
          usage: "用于纠正对方的错误理解。"
        },
        {
          en: "很容易混淆说明…和…",
          vi: "Rất dễ nhầm lẫn…và…",
          structure: "很容易混淆说明 + … + 和 + …",
          usage: "用于指出可能的混淆点。"
        },
        {
          en: "确切地说，…天数说明？",
          vi: "Chính xác là,…số ngày?",
          structure: "确切地说， + … + 天数说明？",
          usage: "用于确认具体的天数。"
        }
      ],
      dialogue: [
        "我觉得我理解所有内容。",
        "你能告诉我{place}的今日剂量吗？",
        "两片药在早上说明？",
        "不太对。实际上是哪一天",
        "哦，抱歉。你能再重复一遍吗？",
        "很容易混淆说明您的姓和您的姓",
        "早上说明一个，晚上说明一个。",
        "确切地说，候诊区天数说明？"
      ],
      roleplay: [
        "{a_person}混淆了指示",
        "Nhờ nhắc lại hướng dẫn, sửa nhẹ nhàng chỗ hiểu sai và kiểm tra lại; dùng đủ 4 mẫu câu của bài",
        "您好，我觉得我理解所有内容。可以开始吗？"
      ]
    },
    {
      title: "拨打{a_person}告知结果",
      situation: "Gọi điện báo kết quả xét nghiệm cho {person_vi}",
      skill: "reflex",
      focus: "Mở đầu cuộc gọi lịch sự, báo tin rõ ràng",
      goal: "Gọi điện, hỏi có tiện không, báo kết quả và hỏi thắc mắc",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "结果流程",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "电话说明",
          "diàn huà",
          "n",
          "cuộc gọi"
        ],
        [
          "关心",
          "guān xīn",
          "v",
          "quan tâm"
        ],
        [
          "好消息",
          "hǎo xiāo xī",
          "n",
          "tin tốt"
        ],
        [
          "步骤",
          "bù zhòu",
          "n",
          "bước"
        ]
      ],
      frames: [
        {
          en: "你好，我是…，来自…",
          vi: "Xin chào, tôi là …, đến từ …",
          structure: "你好，我是 + tên + ，来自 + địa điểm",
          usage: "用来介绍自己和所在的地方。"
        },
        {
          en: "现在是谈论…的好时机吗？",
          vi: "Bây giờ có phải là thời điểm tốt để nói về … không?",
          structure: "现在是谈论 + 主题 + 的好时机吗？",
          usage: "用来询问对方是否方便谈话。"
        },
        {
          en: "我很高兴告诉你…",
          vi: "Tôi rất vui khi nói với bạn rằng …",
          structure: "我很高兴告诉你 + 内容",
          usage: "用来传达好消息。"
        },
        {
          en: "你对…有什么问题吗？",
          vi: "Bạn có câu hỏi nào về … không?",
          structure: "你对 + 主题 + 有什么问题吗？",
          usage: "用来询问对方是否有疑问。"
        }
      ],
      dialogue: [
        "您好？",
        "你好，我是{place}，来自{place}",
        "哦，您好。是吗？",
        "步骤。关心。电话说明。结果流程。现在是谈论哪一天的好时机吗？",
        "是的，可以。有什么好消息吗？",
        "我很高兴告诉你您的姓",
        "太好了！非常感谢您。",
        "你对候诊区有什么问题吗？"
      ],
      roleplay: [
        "{a_person}在等待电话",
        "Gọi điện, giới thiệu, hỏi có tiện không, báo kết quả và mời đặt câu hỏi; dùng đủ 4 mẫu câu của bài",
        "您好，您是谁？"
      ]
    },
    {
      title: "向你的{person}报告事件",
      situation: "Báo cáo với {person_vi} về một sự cố nhỏ trong ca làm và việc bạn đã làm",
      skill: "fluency",
      focus: "Báo cáo theo trình tự: chuyện gì, khi nào, đã làm gì",
      goal: "Báo cáo sự cố, thời gian, việc đã làm và xin ý kiến",
      with: [
        "managers",
        "colleagues"
      ],
      words: [
        [
          "事故说明",
          "shì gù",
          "n",
          "sự cố"
        ],
        [
          "标签说明",
          "biāo qiān",
          "n",
          "nhãn"
        ],
        [
          "病人说明",
          "bìng rén",
          "n",
          "bệnh nhân"
        ],
        [
          "电话事项",
          "diàn huà",
          "n",
          "điện thoại"
        ],
        [
          "建议事项",
          "jiàn yì",
          "v",
          "đề xuất"
        ]
      ],
      frames: [
        {
          en: "我想报告一个小事故说明，发生在…",
          vi: "Tôi muốn báo cáo một sự cố nhỏ, xảy ra vào …",
          structure: "我想报告一个小事故说明，发生在 + thời gian",
          usage: "Câu báo cáo sự cố, dùng để trình bày thời gian xảy ra."
        },
        {
          en: "它发生在大约…当…",
          vi: "Nó xảy ra vào khoảng … khi …",
          structure: "它发生在大约 + thời gian + 当 + tình huống",
          usage: "Câu mô tả thời gian và tình huống xảy ra sự cố."
        },
        {
          en: "我通过…解决了这个问题。",
          vi: "Tôi đã giải quyết vấn đề này bằng cách …",
          structure: "我通过 + hành động + 解决了这个问题",
          usage: "Câu mô tả cách giải quyết vấn đề."
        },
        {
          en: "为了防止再次发生，我建议事项我们…",
          vi: "Để ngăn chặn việc này xảy ra lần nữa, tôi đề xuất chúng ta …",
          structure: "为了防止再次发生，我建议事项我们 + hành động",
          usage: "Câu đề xuất biện pháp ngăn chặn sự cố tái diễn."
        }
      ],
      dialogue: [
        "你看起来很担心。怎么了？",
        "我想报告一个小事故说明，发生在{place}",
        "好的，发生了什么？",
        "电话事项。病人说明。标签说明。它发生在大约哪一天当哪一天",
        "哦，真糟糕。你做了什么？",
        "我通过您的姓解决了这个问题。",
        "很好。有人受伤吗？",
        "为了防止再次发生，我建议事项我们候诊区"
      ],
      roleplay: [
        "你的{person}在办公室",
        "Báo cáo sự cố, thời gian, việc đã làm và đề xuất giải pháp; dùng đủ 4 mẫu câu của bài",
        "请进。你想见我吗？"
      ]
    },
    {
      title: "回顾：副作用、检测和理解",
      situation: "Ôn tập: giải thích tác dụng phụ, hướng dẫn chuẩn bị xét nghiệm và kiểm tra {person_vi} đã hiểu",
      skill: "reflex",
      focus: "Phản xạ linh hoạt khi hướng dẫn nhiều việc",
      goal: "Giải thích tác dụng phụ, chuẩn bị xét nghiệm và kiểm tra sự hiểu",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "口干",
          "kǒu gān",
          "n",
          "miệng khô"
        ],
        [
          "正常说明",
          "zhèng cháng",
          "adj",
          "bình thường"
        ],
        [
          "无糖",
          "wú táng",
          "adj",
          "không đường"
        ],
        [
          "血液检查",
          "xuè yè jiǎn chá",
          "n",
          "xét nghiệm máu"
        ],
        [
          "信息",
          "xìn xī",
          "n",
          "thông tin"
        ]
      ],
      frames: [
        {
          en: "一些病人会感到…，但这很正常说明。",
          vi: "Một số bệnh nhân có thể cảm thấy …, nhưng điều này là bình thường.",
          structure: "一些病人会感到 + triệu chứng + ，但这很正常说明。",
          usage: "Dùng để giải thích tác dụng phụ của thuốc."
        },
        {
          en: "…可以帮助解决这个问题。",
          vi: "… có thể giúp giải quyết vấn đề này.",
          structure: "无糖口香糖 + 可以帮助解决这个问题。",
          usage: "Dùng để đưa ra mẹo xử lý tác dụng phụ."
        },
        {
          en: "在…之后不要吃任何东西。",
          vi: "Đừng ăn gì sau …",
          structure: "在 + thời gian + 之后不要吃任何东西。",
          usage: "Dùng để hướng dẫn nhịn ăn trước khi xét nghiệm."
        },
        {
          en: "我们再复习…一次以确保。",
          vi: "Chúng ta cùng ôn lại … một lần nữa để đảm bảo.",
          structure: "我们再复习 + thông tin + 一次以确保。",
          usage: "Dùng để nhắc lại thông tin đã trao đổi."
        }
      ],
      dialogue: [
        "您好。请问关于这个药物我需要知道什么？",
        "一些病人会感到{place}，但这很正常说明。",
        "哦，我讨厌这种感觉。",
        "无糖。口干。哪一天可以帮助解决这个问题。",
        "好的。下周的血液检查呢？",
        "在您的姓之后不要吃任何东西。",
        "明白了。这是很多信息。",
        "我们再复习候诊区一次以确保。"
      ],
      roleplay: [
        "{a_person}有新的药物和下周的检查",
        "Giải thích tác dụng phụ, mẹo xử lý, dặn nhịn ăn và cùng ôn lại hướng dẫn; dùng đủ 4 mẫu câu của bài",
        "您好，我有新的药物和下周的检查。我需要知道什么？"
      ]
    },
    {
      title: "处理关于等待的投诉",
      situation: "{Person_vi} bực vì chờ lâu, bạn xin lỗi, giải thích lý do và cho biết còn chờ bao lâu",
      skill: "politeness",
      focus: "Xin lỗi chân thành và giải thích ngắn",
      goal: "Xin lỗi, giải thích lý do chậm và cho biết thời gian chờ",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "抱歉",
          "bào qiàn",
          "v",
          "xin lỗi"
        ],
        [
          "慢",
          "màn",
          "adj",
          "chậm"
        ],
        [
          "紧急",
          "jǐn jí",
          "adj",
          "khẩn cấp"
        ],
        [
          "等候",
          "děng hòu",
          "v",
          "chờ đợi"
        ],
        [
          "耐心",
          "nài xīn",
          "n",
          "sự kiên nhẫn"
        ]
      ],
      frames: [
        {
          en: "对不起，我知道您在等…",
          vi: "Xin lỗi, tôi biết bạn đang chờ …",
          structure: "对不起，我知道您在等 + thời gian",
          usage: "Câu xin lỗi khi có sự chậm trễ."
        },
        {
          en: "今天的情况是…",
          vi: "Tình hình hôm nay là …",
          structure: "今天的情况是 + lý do",
          usage: "Giải thích lý do chậm trễ."
        },
        {
          en: "我们有…，所以…",
          vi: "Chúng tôi có …, vì vậy …",
          structure: "我们有 + tình huống + ，所以 + kết quả",
          usage: "Giải thích lý do và kết quả của sự chậm trễ."
        },
        {
          en: "谢谢您的耐心，您马上就会…",
          vi: "Cảm ơn sự kiên nhẫn của bạn, bạn sẽ … ngay lập tức.",
          structure: "谢谢您的耐心，您马上就会 + kết quả",
          usage: "Cảm ơn bệnh nhân vì đã kiên nhẫn."
        }
      ],
      dialogue: [
        "我们等了两个小时！这太久了。",
        "对不起，我知道您在等{place}",
        "两个小时！我们今天还有其他事情要做。",
        "等候。紧急。抱歉。今天的情况是哪一天",
        "为什么今天这么慢？",
        "我们有您的姓，所以您的姓",
        "我们还要等多久？",
        "谢谢您的耐心，您马上就会候诊区"
      ],
      roleplay: [
        "在候诊室生气的{person}",
        "Xin lỗi, đồng cảm, giải thích lý do chậm và cho biết còn chờ bao lâu; dùng đủ 4 mẫu câu của bài",
        "对不起！我们等了两个小时！"
      ]
    },
    {
      title: "解释费用和保险",
      situation: "Giải thích cho {person_vi} các khoản phí, tổng tiền và phần bảo hiểm chi trả",
      skill: "pronunciation",
      focus: "Đọc rõ số tiền, phân biệt 13/30",
      goal: "Đọc đúng các khoản phí, tổng tiền và phần bảo hiểm chi trả",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "费用",
          "fèi yòng",
          "n",
          "chi phí"
        ],
        [
          "总共",
          "zǒng gòng",
          "adv",
          "tổng cộng"
        ],
        [
          "保险",
          "bǎo xiǎn",
          "n",
          "bảo hiểm"
        ],
        [
          "覆盖",
          "fù gài",
          "v",
          "bao phủ"
        ],
        [
          "收据",
          "shōu jù",
          "n",
          "biên lai"
        ]
      ],
      frames: [
        {
          en: "今天的费用是…",
          vi: "Chi phí hôm nay là …",
          structure: "今天的费用是 + 金额",
          usage: "用来询问费用的句子结构。费用 + 是 + 金额."
        },
        {
          en: "我再说一遍：…",
          vi: "Để tôi nói lại: …",
          structure: "我再说一遍： + 数字",
          usage: "用来重复信息的句子结构。再说一遍 + 数字."
        },
        {
          en: "那总共是…",
          vi: "Vậy tổng cộng là …",
          structure: "那总共是 + 金额",
          usage: "用来询问总金额的句子结构。总共是 + 金额."
        },
        {
          en: "保险覆盖…，但不覆盖…",
          vi: "Bảo hiểm bao phủ …, nhưng không bao phủ …",
          structure: "保险覆盖 + 项目 + ，但不覆盖 + 项目",
          usage: "用来说明保险覆盖范围的句子结构。保险覆盖 + 项目 + ，但不覆盖 + 项目."
        }
      ],
      dialogue: [
        "您好。今天的费用是多少？",
        "今天的费用是{place}",
        "抱歉，三十和十三？",
        "收据。我再说一遍：哪一天",
        "好的。那么总共是多少？",
        "那总共是您的姓",
        "保险覆盖任何费用吗？",
        "保险覆盖候诊区，但不覆盖候诊区"
      ],
      roleplay: [
        "{a_person}询问账单",
        "Đọc rõ các khoản phí, phân biệt 13/30, nói tổng tiền và phần bảo hiểm chi trả; dùng đủ 4 mẫu câu của bài",
        "在我离开之前，我需要支付多少？"
      ]
    },
    {
      title: "提供居家护理说明",
      situation: "Hướng dẫn {person_vi} chăm sóc vết thương tại nhà và dấu hiệu cần quay lại",
      skill: "fluency",
      focus: "Hướng dẫn chăm sóc tại nhà liền mạch",
      goal: "Hướng dẫn giữ vết thương sạch, thay băng và khi nào cần quay lại",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "伤口说明",
          "shāng kǒu",
          "n",
          "vết thương"
        ],
        [
          "更换说明",
          "gēng huàn",
          "v",
          "thay thế"
        ],
        [
          "红肿说明",
          "hóng zhǒng",
          "n",
          "sưng đỏ"
        ],
        [
          "液体说明",
          "yè tǐ",
          "n",
          "dịch lỏng"
        ],
        [
          "十天",
          "shí tiān",
          "n",
          "mười ngày"
        ]
      ],
      frames: [
        {
          en: "在家，请保持伤口说明…",
          vi: "Tại nhà, vui lòng giữ vết thương …",
          structure: "在家，请保持伤口说明 + trạng từ",
          usage: "Câu hướng dẫn chăm sóc vết thương tại nhà."
        },
        {
          en: "请每天更换说明…",
          vi: "Vui lòng thay… mỗi ngày.",
          structure: "请每天更换说明 + danh từ",
          usage: "Câu hướng dẫn thay băng."
        },
        {
          en: "如果你看到…",
          vi: "Nếu bạn thấy…",
          structure: "如果你看到 + dấu hiệu",
          usage: "Câu hướng dẫn khi nào cần quay lại."
        },
        {
          en: "我们将在…天后取出…",
          vi: "Chúng tôi sẽ lấy ra… sau… ngày.",
          structure: "我们将在 + số + 天后取出 + danh từ",
          usage: "Câu thông báo lịch cắt chỉ."
        }
      ],
      dialogue: [
        "您好。我们可以回家了吗？",
        "在家，请保持伤口说明{place}",
        "我们多久更换说明一次绷带？",
        "十天。液体说明。红肿说明。请每天更换说明哪一天",
        "有什么需要注意的吗？",
        "如果你看到您的姓",
        "好的。那么缝线呢？",
        "我们将在候诊区天后取出候诊区"
      ],
      roleplay: [
        "{a_person}在治疗后回家",
        "Hướng dẫn chăm sóc vết thương, thay băng, dấu hiệu cần quay lại và lịch cắt chỉ; dùng đủ 4 mẫu câu của bài",
        "谢谢你们的一切。我们在家应该怎么做？"
      ]
    },
    {
      title: "在紧急情况下快速提问",
      situation: "{Person_vi} hoảng hốt đưa người bệnh đến, bạn giữ bình tĩnh và hỏi nhanh những điều quan trọng",
      skill: "reflex",
      focus: "Câu hỏi ngắn, nhanh, rõ trong tình huống gấp",
      goal: "Giữ bình tĩnh, hỏi nhanh 3 câu quan trọng và hành động",
      with: [
        "partners",
        "customers"
      ],
      words: [
        [
          "呼吸",
          "hū xī",
          "v",
          "thở"
        ],
        [
          "发生说明",
          "fā shēng",
          "v",
          "xảy ra"
        ],
        [
          "头部",
          "tóu bù",
          "n",
          "đầu"
        ],
        [
          "血",
          "xuè",
          "n",
          "máu"
        ],
        [
          "等待",
          "děng dài",
          "v",
          "chờ đợi"
        ]
      ],
      frames: [
        {
          en: "请保持冷静。{person}的…?",
          vi: "Xin giữ bình tĩnh. {person} có…?",
          structure: "请保持冷静。+ {person}的 + câu hỏi",
          usage: "Câu hỏi để kiểm tra tình trạng khẩn cấp."
        },
        {
          en: "请问…发生说明在什么时候?",
          vi: "Xin hỏi… xảy ra vào lúc nào?",
          structure: "请问 + câu hỏi",
          usage: "Hỏi về thời điểm xảy ra sự việc."
        },
        {
          en: "他摔倒时…头部吗?",
          vi: "Anh ấy có… đầu không khi ngã?",
          structure: "他摔倒时 + câu hỏi",
          usage: "Hỏi về chấn thương khi ngã."
        },
        {
          en: "我们现在…请…",
          vi: "Chúng tôi đang… xin…",
          structure: "我们现在 + hành động + 请 + yêu cầu",
          usage: "Thông báo hành động và yêu cầu người khác chờ."
        }
      ],
      dialogue: [
        "救命！他摔倒了，醒不来！",
        "请保持冷静。{person}的{place}?",
        "是的，但很慢。",
        "等待。呼吸。请问哪一天发生说明在什么时候?",
        "大约五分钟前，在停车场。",
        "他摔倒时您的姓头部吗?",
        "我想是的，有一些血。",
        "我们现在候诊区请候诊区"
      ],
      roleplay: [
        "一个慌张的{person}在紧急情况下",
        "Giữ bình tĩnh, hỏi nhanh về hơi thở, thời điểm, chấn thương và hành động; dùng đủ 4 mẫu câu của bài",
        "救命！他摔倒了！快来！"
      ]
    },
    {
      title: "谈论体检和疫苗",
      situation: "Nhắc {person_vi} lịch tiêm phòng và lợi ích của khám định kỳ",
      skill: "vocabulary",
      focus: "Từ vựng về phòng bệnh",
      goal: "Nhắc lịch tiêm, giải thích lợi ích và khuyên khám định kỳ",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "疫苗",
          "yì miáo",
          "n",
          "vaccine"
        ],
        [
          "必要",
          "bì yào",
          "adj",
          "necessary"
        ],
        [
          "预防",
          "yù fáng",
          "v",
          "prevent"
        ],
        [
          "建议",
          "jiàn yì",
          "v",
          "recommend"
        ],
        [
          "检查",
          "jiǎn chá",
          "n",
          "check-up"
        ]
      ],
      frames: [
        {
          en: "根据我们的记录，…的疫苗在下个月到期。",
          vi: "Theo hồ sơ của chúng tôi, … vaccine sẽ đến hạn vào tháng tới.",
          structure: "根据我们的记录，+ 名词 + 的疫苗在 + 时间 + 到期。",
          usage: "用于提醒病人疫苗接种的时间。"
        },
        {
          en: "这确实是必要的。…",
          vi: "Điều này thực sự là cần thiết.",
          structure: "这 + 形容词 + 是 + 名词。",
          usage: "用于确认某事的重要性。"
        },
        {
          en: "它有助于预防…",
          vi: "Nó giúp phòng ngừa …",
          structure: "它有助于 + 动词。",
          usage: "用于解释某事的好处。"
        },
        {
          en: "我们建议每年进行一次检查。…",
          vi: "Chúng tôi khuyên bạn nên kiểm tra một lần mỗi năm.",
          structure: "我们建议 + 动词 + 一次 + 名词。",
          usage: "用于建议定期检查。"
        }
      ],
      dialogue: [
        "您好。请问还有其他需要吗？",
        "根据我们的记录，{place}的疫苗在下个月到期。",
        "这真的必要吗？",
        "这确实是必要的。哪一天",
        "我们多久要来检查一次？",
        "它有助于预防您的姓",
        "我们通常会忘记。",
        "我们建议每年进行一次检查。候诊区"
      ],
      roleplay: [
        "{a_person}，常常忘记检查的病人",
        "Nhắc lịch tiêm, giải thích lợi ích, khuyên khám định kỳ và đề nghị đặt lịch; dùng đủ 4 mẫu câu của bài",
        "您好，我想 hỏi về lịch tiêm phòng và khám định kỳ."
      ]
    },
    {
      title: "向{a_person}请求第二意见",
      situation: "Nhờ {person_vi} xem giúp một kết quả bạn chưa chắc chắn",
      skill: "fluency",
      focus: "Nhờ giúp và trao đổi ý kiến chuyên môn",
      goal: "Nhờ xem giúp, nêu điều chưa chắc và hỏi ý kiến",
      with: [
        "colleagues",
        "managers"
      ],
      words: [
        [
          "结果说明",
          "jié guǒ",
          "n",
          "kết quả"
        ],
        [
          "边缘",
          "biān yuán",
          "adj",
          "gần mức"
        ],
        [
          "参考范围",
          "cān kǎo fàn wéi",
          "n",
          "phạm vi tham khảo"
        ],
        [
          "重复",
          "chóng fù",
          "v",
          "lặp lại"
        ],
        [
          "安全",
          "ān quán",
          "adj",
          "an toàn"
        ]
      ],
      frames: [
        {
          en: "你能帮我看一下…吗？",
          vi: "Bạn có thể xem giúp… không?",
          structure: "你能帮我看一下 + 名词 + 吗？",
          usage: "用于请求他人帮助查看某事。"
        },
        {
          en: "我不确定…你怎么看？",
          vi: "Tôi không chắc… bạn nghĩ sao?",
          structure: "我不确定 + 名词 + 你怎么看？",
          usage: "用于表达不确定性并寻求意见。"
        },
        {
          en: "我同意。我会…并告诉你结果说明。",
          vi: "Tôi đồng ý. Tôi sẽ… và cho bạn biết kết quả.",
          structure: "我同意。我会 + 动词 + 并告诉你结果说明。",
          usage: "用于同意某个提议并说明后续行动。"
        },
        {
          en: "请再做一次…以确保安全。",
          vi: "Xin hãy làm lại… để đảm bảo an toàn.",
          structure: "请再做一次 + 名词 + 以确保安全。",
          usage: "用于建议重复某个测试以 đảm bảo an toàn."
        }
      ],
      dialogue: [
        "您好。您需要什么帮助吗？",
        "你能帮我看一下{place}吗？",
        "当然。有什么问题吗？",
        "重复。边缘。我不确定哪一天你怎么看？",
        "让我看看。它刚好在参考范围之上。",
        "我同意。我会您的姓并告诉你结果说明。",
        "是的，明天早上再做一次以确保安全。",
        "请再做一次候诊区以确保安全。"
      ],
      roleplay: [
        "一位经验丰富的{person}",
        "Nhờ xem giúp, xin ý kiến, nêu điều chưa chắc và chốt hướng xử lý; dùng đủ 4 mẫu câu của bài",
        "您好。您看起来有些困惑。我可以帮忙吗？"
      ]
    },
    {
      title: "回顾：等待、费用和居家护理",
      situation: "Ôn tập: xin lỗi vì chờ lâu, nói chi phí và hướng dẫn chăm sóc tại nhà cho {person_vi}",
      skill: "listening",
      focus: "Nghe câu hỏi và trả lời đúng trọng tâm",
      goal: "Xin lỗi vì chờ lâu, nói chi phí và hướng dẫn chăm sóc tại nhà",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "紧急说明",
          "jǐn jí",
          "adj",
          "khẩn cấp"
        ],
        [
          "费用说明",
          "fèi yòng",
          "n",
          "chi phí"
        ],
        [
          "冰袋",
          "bīng dài",
          "n",
          "túi đá"
        ],
        [
          "踝关节",
          "huái guān jié",
          "n",
          "khớp mắt cá chân"
        ],
        [
          "一周",
          "yī zhōu",
          "n",
          "một tuần"
        ]
      ],
      frames: [
        {
          en: "抱歉让您等了…",
          vi: "Xin lỗi vì đã để bạn chờ…",
          structure: "抱歉让您等了 + 事件",
          usage: "Câu xin lỗi khi khách hàng phải chờ đợi."
        },
        {
          en: "总共是…美元，保险支付…",
          vi: "Tổng cộng là … đô la, bảo hiểm chi trả …",
          structure: "总共是 + 金额 + 美元，保险支付 + 金额",
          usage: "Câu nói về chi phí và phần bảo hiểm."
        },
        {
          en: "前两天请在踝关节上放…",
          vi: "Trong hai ngày đầu, hãy đặt … lên …",
          structure: "前两天请在 + 部位 + 上放 + 物品",
          usage: "Câu hướng dẫn chăm sóc tại nhà."
        },
        {
          en: "如果…在…内没有好转，请回来。",
          vi: "Nếu … không cải thiện trong …, hãy quay lại.",
          structure: "如果 + 状态 + 在 + 时间 + 内没有好转，请回来。",
          usage: "Câu hướng dẫn về việc quay lại nếu tình trạng không cải thiện."
        }
      ],
      dialogue: [
        "终于！我们等了很久。",
        "抱歉让您等了{place}",
        "好的。我们需要支付多少费用说明？",
        "一周。冰袋。紧急说明。总共是哪一天美元，保险支付哪一天",
        "很好。那么我们在家里对踝关节该怎么做？",
        "前两天请在踝关节上放您的姓",
        "多久才能好转？",
        "如果候诊区在候诊区内没有好转，请回来。"
      ],
      roleplay: [
        "{a_person}结束了漫长的就诊",
        "Xin lỗi vì đã để bạn chờ, nói tổng tiền và phần bảo hiểm, hướng dẫn chăm sóc tại nhà; dùng đủ 4 mẫu câu của bài",
        "终于轮到我们了。能快点结束吗？"
      ]
    },
    {
      title: "说服担心的{person}继续治疗",
      situation: "{Person_vi} muốn ngừng thuốc sớm vì thấy đỡ và sợ tác dụng phụ, bạn giải thích và thuyết phục nhẹ nhàng",
      skill: "politeness",
      focus: "Đồng cảm, giải thích rủi ro và đưa giải pháp",
      goal: "Lắng nghe lo lắng, giải thích rủi ro, đưa giải pháp và thuyết phục dùng đủ liệu trình",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "感染说明",
          "gǎn rǎn",
          "n",
          "nhiễm trùng"
        ],
        [
          "食物说明",
          "shí wù",
          "n",
          "thức ăn"
        ],
        [
          "强烈",
          "qiáng liè",
          "adj",
          "mạnh mẽ"
        ],
        [
          "提醒",
          "tí xǐng",
          "v",
          "nhắc nhở"
        ],
        [
          "重要",
          "zhòng yào",
          "adj",
          "quan trọng"
        ]
      ],
      frames: [
        {
          en: "我理解你的担忧，但…",
          vi: "Tôi hiểu lo lắng của bạn, nhưng …",
          structure: "我理解你的担忧，但 + 句子",
          usage: "用于表达对病人的理解和关心。"
        },
        {
          en: "试着和食物说明一起服用…",
          vi: "Hãy thử dùng với thức ăn …",
          structure: "试着和 + 名词 + 一起 + 动词",
          usage: "用于建议病人如何服用药物以减轻副作用。"
        },
        {
          en: "如果你现在停止，感染说明可能会更强烈。…",
          vi: "Nếu bạn dừng lại bây giờ, nhiễm trùng có thể trở lại mạnh mẽ hơn.",
          structure: "如果 + 句子，+ 句子",
          usage: "用于解释风险和后果。"
        },
        {
          en: "完成整个疗程真的很重要。…",
          vi: "Hoàn thành toàn bộ liệu trình thật sự rất quan trọng.",
          structure: "完成 + 名词 + 真的很 + 形容词",
          usage: "用于强调完成治疗的重要性。"
        }
      ],
      dialogue: [
        "您好。事情看起来好多了。我们可以停止药物吗？",
        "我理解你的担忧，但{place}",
        "但是药物会引起肚子疼。",
        "提醒。试着和食物说明一起服用哪一天",
        "我们真的需要十天吗？",
        "如果你现在停止，感染说明可能会更强烈。您的姓",
        "好的，但每天记得很难。",
        "完成整个疗程真的很重要。候诊区"
      ],
      roleplay: [
        "{a_person}想要提前停止治疗",
        "Đồng cảm, đưa giải pháp cho tác dụng phụ, giải thích rủi ro và thuyết phục dùng đủ liệu trình; dùng đủ 4 mẫu câu của bài",
        "您好，我想停止药物，因为我觉得好多了。"
      ]
    },
    {
      title: "最终：从欢迎到后续的完整访问",
      situation: "Tổng kết: một buổi khám trọn vẹn với {person_vi}, từ chào hỏi, hỏi triệu chứng đến hướng dẫn và hẹn tái khám",
      skill: "fluency",
      focus: "Vận dụng mọi mẫu câu đã học",
      goal: "Tự tin dẫn dắt cả buổi khám trong 2–3 phút",
      with: [
        "customers",
        "partners"
      ],
      words: [
        [
          "发烧说明",
          "fā shāo",
          "n",
          "sốt"
        ],
        [
          "喉咙",
          "hóu lóng",
          "n",
          "họng"
        ],
        [
          "病毒",
          "bìng dú",
          "n",
          "virus"
        ],
        [
          "液体事项",
          "yè tǐ",
          "n",
          "dịch"
        ],
        [
          "几天",
          "jǐ tiān",
          "n",
          "vài ngày"
        ]
      ],
      frames: [
        {
          en: "你好，欢迎来到…",
          vi: "Xin chào, chào mừng đến …",
          structure: "你好，欢迎来到 + tên nơi",
          usage: "Câu chào đầu tại quầy tiếp nhận. 欢迎 + 到 + địa điểm."
        },
        {
          en: "让我先检查一下…",
          vi: "Để tôi kiểm tra… trước.",
          structure: "让我先检查一下 + bệnh lý",
          usage: "Câu dùng để bắt đầu khám bệnh. 检查 + bệnh lý."
        },
        {
          en: "看起来…，所以…",
          vi: "Có vẻ như…, vì vậy…",
          structure: "看起来 + tình trạng + ，所以 + biện pháp",
          usage: "Câu dùng để đưa ra kết luận và hướng dẫn. 看起来 + tình trạng + ，所以 + biện pháp."
        },
        {
          en: "多喝…，如果…再来。",
          vi: "Uống nhiều… và nếu… thì quay lại.",
          structure: "多喝 + 液体事项 + ，如果 + tình trạng + 再来。",
          usage: "Câu dùng để khuyên nhủ bệnh nhân về việc uống nước và hẹn tái khám. 多喝 + 液体 + ，如果 + tình trạng + 再来。"
        }
      ],
      dialogue: [
        "您好。我们九点有预约。",
        "你好，欢迎来到{place}",
        "从星期一开始发烧说明和喉咙很痛。",
        "几天。液体事项。病毒。让我先检查一下哪一天",
        "这严重吗？",
        "看起来您的姓，所以您的姓",
        "我们需要任何药物吗？",
        "多喝候诊区，如果候诊区再来。"
      ],
      roleplay: [
        "{a_person}有发烧和喉咙痛",
        "Dẫn dắt trọn buổi: chào, hỏi triệu chứng, khám, trấn an, dặn dò và nói khi nào cần quay lại; dùng đủ 4 mẫu câu của bài",
        "您好，我希望您不太忙。我们需要一些帮助。"
      ]
    }
  ]
};

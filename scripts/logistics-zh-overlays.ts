/** Mandarin learnable content for cluster (30 days). Metadata from English logistics.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = 
[
  {
    "title": "你好，我是{person}来自{place}",
    "words": [
      [
        "负责",
        "fù zé",
        "v",
        "chịu trách nhiệm"
      ],
      [
        "联系人",
        "lián xì rén",
        "n",
        "người liên hệ"
      ],
      [
        "账户",
        "zhàng hù",
        "n",
        "tài khoản"
      ],
      [
        "城市",
        "chéng shì",
        "n",
        "thành phố"
      ],
      [
        "名片",
        "míng piàn",
        "n",
        "danh thiếp"
      ]
    ],
    "frames": [
      {
        "en": "你好，我是…来自…",
        "vi": "Xin chào, tôi là… đến từ…",
        "structure": "你好，我是 + tên + 来自 + công ty",
        "usage": "Câu giới thiệu bản thân. 我是 + tên + 来自 + tên công ty."
      },
      {
        "en": "我负责…",
        "vi": "Tôi phụ trách…",
        "structure": "我负责 + công việc",
        "usage": "Câu giới thiệu công việc. 我负责 + công việc."
      },
      {
        "en": "我会是你们的联系人。…",
        "vi": "Tôi sẽ là người liên hệ của các bạn.",
        "structure": "我会是 + người liên hệ",
        "usage": "Câu giới thiệu vai trò liên hệ. 我会是 + người liên hệ."
      },
      {
        "en": "请随时…",
        "vi": "Xin vui lòng… bất cứ lúc nào.",
        "structure": "请随时 + liên hệ",
        "usage": "Câu mời gọi liên hệ. 请随时 + liên hệ."
      }
    ],
    "dialogue": [
      "您好，我是凯文，来自蓝洋贸易。很高兴见到您。",
      "你好，我是具体情况来自具体情况",
      "请问您在越南运输物流负责什么工作？",
      "我负责我们的日本和韩国航线。",
      "太好了。谁会每天负责我们的账户？",
      "我会是你们的联系人，负责所有的预订和文件。",
      "很好。您住在胡志明市吗？",
      "城市。是的，我住在第七区。这是我的名片，请随时给我打电话。"
    ],
    "roleplay": [
      "与新{person}的第一次会议",
      "Giới thiệu tên, công ty, việc bạn phụ trách và mời liên hệ; dùng đủ 4 mẫu câu của bài",
      "你好，我是凯文，来自蓝洋贸易。请问您叫什么名字？"
    ]
  },
  {
    "title": "您好，{person}需要发送货物到{place}",
    "words": [
      [
        "货物",
        "huò wù",
        "n",
        "hàng hóa"
      ],
      [
        "目的地",
        "mù dì dì",
        "n",
        "điểm đến"
      ],
      [
        "总数",
        "zǒng shù",
        "n",
        "tổng số"
      ],
      [
        "重量",
        "zhòng liàng",
        "n",
        "trọng lượng"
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
        "en": "请问您要发送什么样的…？",
        "vi": "Xin hỏi bạn muốn gửi loại … nào?",
        "structure": "请问您要发送 + loại hàng + 的…",
        "usage": "Hỏi về loại hàng cần gửi. 请问 + bạn + 要发送 + loại hàng + 的…"
      },
      {
        "en": "请问总共有多少…？",
        "vi": "Xin hỏi tổng cộng có bao nhiêu …?",
        "structure": "请问总共有 + số lượng + 的…",
        "usage": "Hỏi về số lượng hàng. 请问 + tổng cộng + có + số lượng + 的…"
      },
      {
        "en": "请问这个货物的…是多少？",
        "vi": "Xin hỏi trọng lượng của hàng hóa này là bao nhiêu?",
        "structure": "请问这个货物的 + trọng lượng + 是多少？",
        "usage": "Hỏi về trọng lượng hàng. 请问 + hàng hóa + 的 + trọng lượng + 是多少？"
      },
      {
        "en": "请问什么时候…可以准备好？",
        "vi": "Xin hỏi khi nào … có thể sẵn sàng?",
        "structure": "请问什么时候 + hàng hóa + 可以准备好？",
        "usage": "Hỏi về thời gian chuẩn bị hàng. 请问 + khi nào + hàng hóa + 可以准备好？"
      }
    ],
    "dialogue": [
      "您好。我们需要发送一些货物到韩国。",
      "请问您要发送什么样的货物…？",
      "厨房用品。有些是玻璃的，所以很脆弱。",
      "请问总共有多少箱…？",
      "大约有两百箱。目的地是釜山。",
      "总数。请问这个货物的重量是多少？",
      "大约三吨，我想。",
      "谢谢。请问什么时候货物可以准备好？"
    ],
    "roleplay": [
      "{a_person}需要发送货物",
      "Hỏi loại hàng, số lượng, trọng lượng và ngày hàng sẵn sàng; dùng đủ 4 mẫu câu của bài",
      "您好，我们需要发送一些货物到{place}。您能帮忙吗？"
    ]
  },
  {
    "title": "更新{cargo}的状态",
    "words": [
      [
        "发货",
        "fā huò",
        "v",
        "gửi hàng"
      ],
      [
        "卡车",
        "kǎ chē",
        "n",
        "xe tải"
      ],
      [
        "预计",
        "yù jì",
        "v",
        "dự kiến"
      ],
      [
        "到达",
        "dào dá",
        "v",
        "đến nơi"
      ],
      [
        "船只",
        "chuán zhī",
        "n",
        "tàu"
      ]
    ],
    "frames": [
      {
        "en": "{Cargo}在早上…发货。",
        "vi": "{Cargo} đã được gửi đi vào buổi sáng …",
        "structure": "{Cargo} + 在 + 时间 + 发货",
        "usage": "Câu thông báo hàng đã được gửi đi. 使用: {Cargo} + 在 + 早上 + 发货."
      },
      {
        "en": "卡车现在在…",
        "vi": "Xe tải hiện đang ở …",
        "structure": "卡车 + 现在在 + 地点",
        "usage": "Câu hỏi về vị trí của xe tải. 使用: 卡车 + 现在在 + 地点."
      },
      {
        "en": "我们预计…到达。",
        "vi": "Chúng tôi dự kiến … sẽ đến.",
        "structure": "我们预计 + 时间 + 到达",
        "usage": "Câu thông báo về thời gian đến. 使用: 我们预计 + 时间 + 到达."
      },
      {
        "en": "我会在…后再给你更新。",
        "vi": "Tôi sẽ cập nhật cho bạn sau khi …",
        "structure": "我会在 + 事件 + 后再给你更新",
        "usage": "Câu thông báo về việc cập nhật thông tin. 使用: 我会在 + 事件 + 后再给你更新."
      }
    ],
    "dialogue": [
      "您好，您有关于货物的更新吗？",
      "是的，{cargo}在早上…发货。",
      "很好。卡车现在在哪里？",
      "卡车现在在Cat Lai港。",
      "一切预计今天会装载吗？",
      "我们预计…到达。",
      "太好了，所以我们仍然按计划进行吗？",
      "我会在船只离开后再给你更新。"
    ],
    "roleplay": [
      "{a_person}想要更新货物状态",
      "Cập nhật hàng đã rời kho khi nào, đang ở đâu và dự kiến khi nào đến; dùng đủ 4 mẫu câu của bài",
      "您好，我来询问{cargo}的状态。有什么更新吗？"
    ]
  },
  {
    "title": "请告诉我{person}的集装箱号码",
    "words": [
      [
        "集装箱",
        "jí zhuāng xiāng",
        "n",
        "container"
      ],
      [
        "重量说明",
        "zhòng liàng",
        "n",
        "trọng lượng"
      ],
      [
        "月份",
        "yuè fèn",
        "n",
        "tháng"
      ],
      [
        "拼写",
        "pīn xiě",
        "v",
        "đánh vần"
      ],
      [
        "清楚",
        "qīng chǔ",
        "adj",
        "rõ ràng"
      ]
    ],
    "frames": [
      {
        "en": "集装箱号码是…",
        "vi": "Số container là …",
        "structure": "集装箱号码是 + số",
        "usage": "Dùng để thông báo số container."
      },
      {
        "en": "那是…，用于…",
        "vi": "Đó là …, dùng cho …",
        "structure": "那是 + số + ，用于 + mục đích",
        "usage": "Dùng để giải thích mục đích của số."
      },
      {
        "en": "让我再说一遍：…",
        "vi": "Để tôi nhắc lại: …",
        "structure": "让我再说一遍： + số",
        "usage": "Dùng để nhắc lại thông tin."
      },
      {
        "en": "这是…，不是…",
        "vi": "Đây là …, không phải …",
        "structure": "这是 + số + ，不是 + số",
        "usage": "Dùng để sửa lại thông tin."
      }
    ],
    "dialogue": [
      "你好。请告诉我集装箱号码。",
      "清楚。当然，集装箱号码是T-C-L-U，四八二，七一三五。",
      "抱歉，可以再拼写一下吗？是D吗？",
      "那是今天，用于今天",
      "好的，可以再说一遍整个号码吗？",
      "月份。当然，让我再说一遍：T-C-L-U，四八二，七一三五。",
      "谢谢。重量说明是八十吨吗？",
      "这是十八吨，不是八十。一，八。"
    ],
    "roleplay": [
      "{a_person}在电话中记录信息",
      "Đọc rõ số container, đánh vần chữ cái và sửa số dễ nhầm; dùng đủ 4 mẫu câu của bài",
      "你好，我需要集装箱的详细信息。请开始，我在记录。"
    ]
  },
  {
    "title": "询问{person}的运费和运输时间",
    "words": [
      [
        "运费",
        "yùn fèi",
        "n",
        "giá cước vận chuyển"
      ],
      [
        "附加费",
        "fù jiā fèi",
        "n",
        "phụ phí"
      ],
      [
        "运输时间",
        "yùn shū shí jiān",
        "n",
        "thời gian vận chuyển"
      ],
      [
        "有效期",
        "yǒu xiào qī",
        "n",
        "thời hạn hiệu lực"
      ],
      [
        "集装箱说明",
        "jí zhuāng xiāng",
        "n",
        "container"
      ]
    ],
    "frames": [
      {
        "en": "早上好。请问您能报价您的…吗？",
        "vi": "Chào buổi sáng. Bạn có thể báo giá … không?",
        "structure": "早上好。请问您能报价您的 + 名词 + 吗？",
        "usage": "用于询问价格或费用时的礼貌用语。"
      },
      {
        "en": "这个价格包括…吗？",
        "vi": "Giá này có bao gồm … không?",
        "structure": "这个价格包括 + 名词 + 吗？",
        "usage": "用于询问费用是否包含附加费等。"
      },
      {
        "en": "运输时间到…大约是多久？",
        "vi": "Thời gian vận chuyển đến … khoảng bao lâu?",
        "structure": "运输时间到 + 地点 + 大约是 + 时间 + 吗？",
        "usage": "用于询问运输所需时间。"
      },
      {
        "en": "这个价格有效期到…吗？",
        "vi": "Giá này có hiệu lực đến … không?",
        "structure": "这个价格有效期到 + 时间 + 吗？",
        "usage": "用于询问价格的有效期限。"
      }
    ],
    "dialogue": [
      "您好，蓝海航运。有什么可以帮助您的吗？",
      "早上好。请问您能报价您的具体情况吗？",
      "当然，一个集装箱说明的运费是九百美元。",
      "谢谢。这个价格包括附加费吗？",
      "不，附加费是五十美元。",
      "我明白了。运输时间到东京大约是多久？",
      "大约七天从卡 Lai 出发。",
      "很好。这个价格有效期到月底吗？"
    ],
    "roleplay": [
      "{a_person}询问运费和运输时间",
      "Hỏi giá cước, phụ phí, thời gian vận chuyển và thời hạn báo giá; dùng đủ 4 mẫu câu của bài",
      "您好，蓝海航运。请问您能报价您的运费吗？"
    ]
  },
  {
    "title": "请问{person}能否发送…",
    "words": [
      [
        "发票",
        "fā piào",
        "n",
        "hóa đơn"
      ],
      [
        "证书",
        "zhèng shū",
        "n",
        "chứng chỉ"
      ],
      [
        "清单",
        "qīng dān",
        "n",
        "danh sách"
      ],
      [
        "截止日期",
        "jié zhǐ rì qī",
        "n",
        "hạn chót"
      ],
      [
        "海关",
        "hǎi guān",
        "n",
        "hải quan"
      ]
    ],
    "frames": [
      {
        "en": "请问{person}能否发送…",
        "vi": "Xin hỏi {person} có thể gửi… không?",
        "structure": "请问 + 人名 + 能否 + 动词",
        "usage": "用来礼貌地请求某人发送文件或信息。"
      },
      {
        "en": "我们还缺少…",
        "vi": "Chúng tôi vẫn còn thiếu…",
        "structure": "我们 + 还 + 动词",
        "usage": "用来说明目前缺少的文件或信息。"
      },
      {
        "en": "我们需要…在…之前。",
        "vi": "Chúng tôi cần… trước…",
        "structure": "我们 + 需要 + 名词 + 在 + 时间 + 之前",
        "usage": "用来说明需要什么以及截止时间。"
      },
      {
        "en": "抱歉催促您，但…",
        "vi": "Xin lỗi vì đã thúc giục bạn, nhưng…",
        "structure": "抱歉 + 动词 + 你，但 + 说明",
        "usage": "用来表达催促的礼貌。"
      }
    ],
    "dialogue": [
      "您好。您那边的货物准备好了吗？",
      "海关。几乎准备好了。请问{person}能否发送装箱清单？",
      "哦，我忘记了。我今天会发送。还有其他的吗？",
      "是的。我们还缺少商业发票和原产地证书。",
      "好的。您需要它们在什么时候？",
      "我们需要所有的文件在明天上午十点之前。",
      "明天？那真是很快。",
      "截止日期。抱歉催促您，但很快"
    ],
    "roleplay": [
      "一位忙碌的{person}，忘记了一些文件",
      "Nhắc lịch sự các chứng từ còn thiếu và hạn gửi; dùng đủ 4 mẫu câu của bài",
      "您好！我们的文件准备好了吗？"
    ]
  },
  {
    "title": "您好，{person}，我负责所有发货到{place}",
    "words": [
      [
        "家具",
        "jiā jù",
        "n",
        "nội thất"
      ],
      [
        "箱子",
        "xiāng zi",
        "n",
        "thùng"
      ],
      [
        "立方米",
        "lì fāng mǐ",
        "n",
        "mét khối"
      ],
      [
        "报价",
        "bào jià",
        "v",
        "báo giá"
      ],
      [
        "清单说明",
        "qīng dān",
        "n",
        "danh sách"
      ]
    ],
    "frames": [
      {
        "en": "我负责所有发货到…",
        "vi": "Tôi phụ trách tất cả các lô hàng đến …",
        "structure": "我负责所有发货到 + địa điểm",
        "usage": "Sử dụng khi giới thiệu về trách nhiệm của mình."
      },
      {
        "en": "货物的总量是多少…？",
        "vi": "Hàng hóa tổng số là bao nhiêu…?",
        "structure": "货物的总量是多少 + …",
        "usage": "Hỏi về số lượng hàng hóa."
      },
      {
        "en": "我会在…之前给您报价。",
        "vi": "Tôi sẽ gửi cho bạn báo giá trước…",
        "structure": "我会在 + thời gian + 给您报价",
        "usage": "Thông báo về thời gian gửi báo giá."
      },
      {
        "en": "要预定空间，请发送…",
        "vi": "Để đặt chỗ, vui lòng gửi…",
        "structure": "要预定空间，请发送 + tài liệu",
        "usage": "Hướng dẫn về tài liệu cần gửi để đặt chỗ."
      }
    ],
    "dialogue": [
      "您好。我需要发一些家具到新加坡。",
      "清单说明。你好，我是兰。我负责所有发货到新加坡。请问我能帮您什么？",
      "我们有桌子和椅子，大约五十个箱子。",
      "好的。货物的总量是多少…？",
      "大约三十立方米。我认为这是一个完整的集装箱。",
      "是的，那是一个完整的集装箱。我会在今天下午之前给您报价。",
      "太好了。您需要我提供什么？",
      "要预定空间，请发送很快"
    ],
    "roleplay": [
      "{a_person}有一个新的请求",
      "Giới thiệu, hỏi thông tin hàng, hứa gửi báo giá và xin chứng từ; dùng đủ 4 mẫu câu của bài",
      "您好，我们有一个新的订单要发货。谁能帮我？"
    ]
  },
  {
    "title": "抱歉，{person}，{cargo}会晚到",
    "words": [
      [
        "延迟",
        "yán chí",
        "v",
        "trì hoãn"
      ],
      [
        "港口",
        "gǎng kǒu",
        "n",
        "cảng"
      ],
      [
        "到达日期",
        "dào dá rì qī",
        "n",
        "ngày đến"
      ],
      [
        "不便",
        "bù biàn",
        "adj",
        "bất tiện"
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
        "en": "抱歉，{person}，我担心…会延迟。",
        "vi": "Xin lỗi, {person}, tôi e rằng… sẽ bị trì hoãn.",
        "structure": "抱歉，+ 人名 + ，我担心 + 货物 + 会 + 动词。",
        "usage": "用来表达对货物延迟的歉意。"
      },
      {
        "en": "新的到达日期是…",
        "vi": "Ngày đến mới là…",
        "structure": "新的到达日期是 + 日期。",
        "usage": "用来告知新的到达日期。"
      },
      {
        "en": "我为…感到抱歉。",
        "vi": "Tôi xin lỗi vì…",
        "structure": "我为 + 不便 + 感到抱歉。",
        "usage": "用来表达对造成不便的歉意。"
      },
      {
        "en": "我会每…更新你。",
        "vi": "Tôi sẽ cập nhật cho bạn mỗi…",
        "structure": "我会每 + 时间 + 更新你。",
        "usage": "用来承诺定期更新信息。"
      }
    ],
    "dialogue": [
      "嗨，{person}。一切都按计划进行吗？",
      "抱歉，{person}，我担心具体情况会延迟。",
      "哦，不。发生了什么事？",
      "港口有延迟。新的到达日期是星期四。",
      "星期四？这对我们来说不好。",
      "我为不便感到抱歉。我现在会给你发送更新的时间表。",
      "好的。如果有什么变化，请告诉我。",
      "当然。我会每早更新你。"
    ],
    "roleplay": [
      "{a_person}等待到达",
      "Báo chậm hàng, nêu ngày mới, xin lỗi và hứa cập nhật; dùng đủ 4 mẫu câu của bài",
      "嗨，我在等货物。请问一切都好吗？"
    ]
  },
  {
    "title": "为什么{person}的货物在{place}延迟？",
    "words": [
      [
        "天气",
        "tiān qì",
        "n",
        "thời tiết"
      ],
      [
        "拥堵",
        "yōng zhǔ",
        "n",
        "tắc nghẽn"
      ],
      [
        "卸货",
        "xiè huò",
        "v",
        "dỡ hàng"
      ],
      [
        "预定",
        "yù dìng",
        "v",
        "đặt trước"
      ],
      [
        "交付",
        "jiāo fù",
        "n",
        "giao hàng"
      ]
    ],
    "frames": [
      {
        "en": "这次延迟是因为…",
        "vi": "Lần này chậm trễ là vì…",
        "structure": "这次延迟是因为 + nguyên nhân",
        "usage": "Dùng để giải thích lý do chậm trễ."
      },
      {
        "en": "还有其他问题吗？…",
        "vi": "Có vấn đề gì khác không?",
        "structure": "还有 + 其他问题 + 吗？",
        "usage": "Dùng để hỏi về vấn đề khác."
      },
      {
        "en": "为了节省时间，我们已经…",
        "vi": "Để tiết kiệm thời gian, chúng tôi đã…",
        "structure": "为了节省时间，我们已经 + hành động",
        "usage": "Dùng để nói về hành động đã thực hiện."
      },
      {
        "en": "这应该能帮助我们…",
        "vi": "Điều này nên giúp chúng tôi…",
        "structure": "这应该能帮助我们 + kết quả",
        "usage": "Dùng để nói về kết quả mong đợi."
      }
    ],
    "dialogue": [
      "您好。这次为什么有延迟？",
      "这次延迟是因为天气不好。",
      "还有其他问题吗？",
      "拥堵。还有其他问题吗？",
      "您对此有什么解决办法？",
      "卸货。为了节省时间，我们已经一下",
      "这真的能改善情况吗？",
      "预定。这应该能帮助我们加快交付速度。"
    ],
    "roleplay": [
      "{a_person}对延迟感到不满",
      "Giải thích 2 nguyên nhân chậm và nói bạn đang làm gì; dùng đủ 4 mẫu câu của bài",
      "您好，这次为什么有延迟？"
    ]
  },
  {
    "title": "确认{person}的预订信息",
    "words": [
      [
        "船名",
        "chuán míng",
        "n",
        "tên tàu"
      ],
      [
        "出发",
        "chū fā",
        "v",
        "khởi hành"
      ],
      [
        "截止",
        "jié zhǐ",
        "n",
        "giờ cắt hàng"
      ],
      [
        "确认",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "确认书",
        "quèrèn shū",
        "n",
        "xác nhận đặt chỗ"
      ]
    ],
    "frames": [
      {
        "en": "你好，我打电话来确认…",
        "vi": "Xin chào, tôi gọi để xác nhận …",
        "structure": "你好，我打电话来确认 + 预订信息",
        "usage": "用来开始确认预订的对话。确认 + 预订信息."
      },
      {
        "en": "所以出发日期是…对吗？",
        "vi": "Vậy ngày khởi hành là … đúng không?",
        "structure": "所以出发日期是 + 日期 + 对吗？",
        "usage": "用来确认日期的句子。出发日期 + 是 + 日期."
      },
      {
        "en": "让我写下…",
        "vi": "Để tôi ghi lại …",
        "structure": "让我写下 + 信息",
        "usage": "用来表示要记录信息。写下 + 信息."
      },
      {
        "en": "你能今天把…发给我吗？",
        "vi": "Bạn có thể gửi … cho tôi hôm nay không?",
        "structure": "你能今天把 + 信息 + 发给我吗？",
        "usage": "用来请求发送信息。发给我 + 信息."
      }
    ],
    "dialogue": [
      "您好，预订团队。我是梅。",
      "你好，我打电话来确认具体情况",
      "当然，船名是海洋之星，出发日期是十号。",
      "所以出发日期是十号，对吗？",
      "对的，截止时间是八号下午五点。",
      "抱歉，让我写下截止时间。八号下午五点。",
      "没错，还有其他吗？",
      "不，谢谢。你能今天把确认书发给我吗？"
    ],
    "roleplay": [
      "{a_person}快速阅读预订信息",
      "Nghe, nhắc lại để xác nhận tàu, ngày đi và giờ cắt hàng; dùng đủ 4 mẫu câu của bài",
      "您好，我有您的预订信息。准备好写下详细信息吗？"
    ]
  },
  {
    "title": "关于{person}的海关手续",
    "words": [
      [
        "发票说明",
        "fā piào",
        "n",
        "hóa đơn"
      ],
      [
        "合同",
        "hé tóng",
        "n",
        "hợp đồng"
      ],
      [
        "检查",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ],
      [
        "税",
        "shuì",
        "n",
        "thuế"
      ],
      [
        "价值",
        "jià zhí",
        "n",
        "giá trị"
      ]
    ],
    "frames": [
      {
        "en": "为了海关清关，我们需要…",
        "vi": "Để thông quan, chúng ta cần …",
        "structure": "为了 + 名词 + 我们需要 + 名词",
        "usage": "用来说明清关所需的文件。"
      },
      {
        "en": "我今天会把…放在申报单上。",
        "vi": "Hôm nay tôi sẽ đưa … vào tờ khai.",
        "structure": "我今天会把 + 名词 + 放在 + 名词 + 上",
        "usage": "用来说明将要提交的文件。"
      },
      {
        "en": "进口税是…的…",
        "vi": "Thuế nhập khẩu là … của …",
        "structure": "进口税是 + 数字 + 的 + 名词",
        "usage": "用来说明进口税的计算方式。"
      },
      {
        "en": "可能还有…",
        "vi": "Có thể còn có …",
        "structure": "可能还有 + 名词",
        "usage": "用来提示可能的额外要求。"
      }
    ],
    "dialogue": [
      "您好。这是我的第一次进口。我们需要什么来办理海关手续？",
      "发票说明。为了海关清关，我们需要具体情况",
      "好的。您需要HS编码吗？",
      "合同。我今天会把HS编码放在申报单上。",
      "谢谢。进口税是多少？",
      "进口税是五%的价值。",
      "还有什么我应该知道的吗？",
      "可能还有检查，所以请准备好文件。"
    ],
    "roleplay": [
      "{a_person}新手进口",
      "Giải thích giấy tờ cần cho thông quan, mã HS, thuế và kiểm hóa; dùng đủ 4 mẫu câu của bài",
      "您好。这是我的第一次进口。海关需要什么文件？"
    ]
  },
  {
    "title": "安排{person}的取货时间",
    "words": [
      [
        "装载",
        "zhuāng zài",
        "v",
        "xếp hàng"
      ],
      [
        "地址",
        "dì zhǐ",
        "n",
        "địa chỉ"
      ],
      [
        "确认说明",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "联系人说明",
        "liánxìrén",
        "n",
        "người liên hệ"
      ],
      [
        "仓库",
        "cāngkù",
        "n",
        "nhà kho"
      ]
    ],
    "frames": [
      {
        "en": "我们可以在…取货吗？",
        "vi": "Chúng tôi có thể lấy hàng vào… không?",
        "structure": "我们可以在 + thời gian + 取货吗？",
        "usage": "用来询问取货的时间。"
      },
      {
        "en": "…对我们来说可以。",
        "vi": "… thì với chúng tôi là được.",
        "structure": "时间 + 对我们来说可以。",
        "usage": "用来确认时间是否合适。"
      },
      {
        "en": "地址还是…吗？",
        "vi": "Địa chỉ vẫn là… phải không?",
        "structure": "地址还是 + địa chỉ + 吗？",
        "usage": "用来确认地址。"
      },
      {
        "en": "仓库的联系人说明是谁？…",
        "vi": "Người liên hệ ở kho là ai?",
        "structure": "仓库的联系人说明是谁？",
        "usage": "用来询问联系人。"
      }
    ],
    "dialogue": [
      "您好，货物已经装载好了。您的卡车什么时候来？",
      "我们可以在明天九点取货吗？",
      "九点对我们来说太早了。十一点怎么样？",
      "没问题，十一点对我们来说可以。",
      "太好了。请使用大楼后面的装载区。",
      "好的，地址还是25 Le Loi Street吗？",
      "是的，确认说明一下。我们有叉车来帮助装载。",
      "完美。仓库的联系人说明是谁？"
    ],
    "roleplay": [
      "{a_person}安排取货时间",
      "Hẹn giờ lấy hàng, đổi giờ, xác nhận địa chỉ và người liên hệ; dùng đủ 4 mẫu câu của bài",
      "您好，我们的货物已经准备好了。您什么时候可以来取？"
    ]
  },
  {
    "title": "检查{person}在{place}的货物",
    "words": [
      [
        "缺少",
        "quē shǎo",
        "v",
        "thiếu"
      ],
      [
        "损坏",
        "sǔn huài",
        "adj",
        "hư hỏng"
      ],
      [
        "箱子说明",
        "xiāng zi",
        "n",
        "hộp"
      ],
      [
        "照片",
        "zhào piàn",
        "n",
        "hình ảnh"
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
        "en": "我们收到了…箱子说明，总共…箱。",
        "vi": "Chúng tôi đã nhận được … hộp, tổng cộng … hộp.",
        "structure": "我们收到了 + 数量 + 箱子说明，总共 + 总数 + 箱。",
        "usage": "用于报告收到的货物数量。"
      },
      {
        "en": "我检查了…，它们都是正确的。",
        "vi": "Tôi đã kiểm tra …, và chúng đều đúng.",
        "structure": "我检查了 + 物品 + ，它们都是正确的。",
        "usage": "用于确认货物标签的准确性。"
      },
      {
        "en": "有…箱子说明损坏。",
        "vi": "Có … hộp bị hư hỏng.",
        "structure": "有 + 数量 + 箱子说明 + 损坏。",
        "usage": "用于报告货物损坏情况。"
      },
      {
        "en": "我拍了…的照片，并写了一份…",
        "vi": "Tôi đã chụp … hình ảnh và viết một bản …",
        "structure": "我拍了 + 物品 + 的照片，并写了一份 + 报告。",
        "usage": "用于报告损坏情况和记录。"
      }
    ],
    "dialogue": [
      "卡车刚离开。我们收到了多少箱子说明？",
      "报告。缺少。我们收到了具体情况箱子说明，总共具体情况箱。",
      "嗯。你检查了标签吗？",
      "是的，我检查了标签，它们都是正确的。",
      "很好。有东西损坏吗？",
      "是的，有三箱子说明损坏。箱子说明是湿的。",
      "你拍了照片吗？",
      "我拍了很快的照片，并写了一份很快"
    ],
    "roleplay": [
      "你的{person}在仓库",
      "Báo số lượng thực nhận, hàng thiếu, hàng hỏng và việc đã làm; dùng đủ 4 mẫu câu của bài",
      "卡车刚离开。我们收到了多少箱子？"
    ]
  },
  {
    "title": "您好，{person}，关于{project}的更新",
    "words": [
      [
        "延误",
        "yán wù",
        "n",
        "sự chậm trễ"
      ],
      [
        "文件",
        "wén jiàn",
        "n",
        "tài liệu"
      ],
      [
        "交货",
        "jiāo huò",
        "v",
        "giao hàng"
      ],
      [
        "时间",
        "shí jiān",
        "n",
        "thời gian"
      ],
      [
        "原因",
        "yuán yīn",
        "n",
        "nguyên nhân"
      ]
    ],
    "frames": [
      {
        "en": "我很抱歉，出现了一个…延误。",
        "vi": "Tôi rất tiếc, có một … sự chậm trễ.",
        "structure": "我很抱歉，出现了一个 + 名词",
        "usage": "用来表达对延误的歉意。"
      },
      {
        "en": "集装箱因为…被扣留。",
        "vi": "Container bị giữ lại vì …",
        "structure": "集装箱因为 + 原因 + 被扣留",
        "usage": "用来解释延误的原因。"
      },
      {
        "en": "我们可以在…交货。",
        "vi": "Chúng tôi có thể giao hàng vào …",
        "structure": "我们可以在 + 时间 + 交货",
        "usage": "用来安排交货时间。"
      },
      {
        "en": "八点钟对您合适吗？…",
        "vi": "Tám giờ có phù hợp với bạn không?",
        "structure": "八点钟对您 + 合适吗",
        "usage": "用来确认时间是否合适。"
      }
    ],
    "dialogue": [
      "您好，{person}，关于{project}的更新。",
      "原因。我很抱歉，出现了一个具体情况延误。",
      "哦，为什么会这样？",
      "文件。集装箱因为…被扣留。",
      "好的，那我们什么时候可以交货？",
      "我们可以在…交货。",
      "星期五可以吗？",
      "时间。八点钟对您合适吗？"
    ],
    "roleplay": [
      "{a_person}询问货物的最新情况",
      "Báo chậm, giải thích lý do hải quan và hẹn giờ giao mới; dùng đủ 4 mẫu câu của bài",
      "您好，{person}，我想问一下我们的货物进展如何？"
    ]
  },
  {
    "title": "抱歉，{person}，关于{project}的货物受损",
    "words": [
      [
        "破损",
        "pò sǔn",
        "adj",
        "hư hỏng"
      ],
      [
        "数量",
        "shù liàng",
        "n",
        "số lượng"
      ],
      [
        "照片说明",
        "zhào piàn",
        "n",
        "ảnh"
      ],
      [
        "赔偿",
        "péi cháng",
        "n",
        "bồi thường"
      ],
      [
        "保险",
        "bǎo xiǎn",
        "n",
        "bảo hiểm"
      ]
    ],
    "frames": [
      {
        "en": "我很抱歉听到这个。请问有多少…？",
        "vi": "Tôi rất tiếc khi nghe điều này. Xin hỏi có bao nhiêu…?",
        "structure": "我很抱歉听到这个。请问有多少 + danh từ",
        "usage": "用来表达歉意并询问数量。"
      },
      {
        "en": "您能给我一些…的照片说明吗？",
        "vi": "Bạn có thể gửi cho tôi một số ảnh về… không?",
        "structure": "您能给我一些 + danh từ + 的照片说明吗？",
        "usage": "用来请求查看损坏的物品。"
      },
      {
        "en": "我们会调查并…",
        "vi": "Chúng tôi sẽ xem xét và…",
        "structure": "我们会调查并 + 动词",
        "usage": "用来说明后续步骤。"
      },
      {
        "en": "我们会在…之前通知您关于…的事。",
        "vi": "Chúng tôi sẽ thông báo cho bạn về… trước…",
        "structure": "我们会在 + 时间 + 之前通知您关于 + danh từ + 的事。",
        "usage": "用来告知时间和后续信息。"
      }
    ],
    "dialogue": [
      "您好，今天早上有一些纸箱破损到达。",
      "我很抱歉听到这个。请问有多少具体情况？",
      "五个，里面的玻璃杯都碎了。",
      "数量。太糟糕了。您能给我一些破损纸箱的照片说明吗？",
      "当然。但谁会为这次破损负责？",
      "我们会调查并开始申请保险索赔。",
      "我们会得到任何赔偿吗？",
      "我想是的。我们会在周五之前通知您关于赔偿的事。"
    ],
    "roleplay": [
      "一个愤怒的{person}关于受损的货物",
      "Xin lỗi, hỏi số lượng hỏng, xin ảnh và nói bước xử lý; dùng đủ 4 mẫu câu của bài",
      "您的公司损坏了我们的货物！你们打算怎么做？"
    ]
  },
  {
    "title": "谈判{person}的运费",
    "words": [
      [
        "费用",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "每周",
        "měi zhōu",
        "adv",
        "mỗi tuần"
      ],
      [
        "容许",
        "róng xǔ",
        "v",
        "cho phép"
      ],
      [
        "数量说明",
        "shù liàng",
        "n",
        "số lượng"
      ],
      [
        "交易",
        "jiāo yì",
        "n",
        "giao dịch"
      ]
    ],
    "frames": [
      {
        "en": "我们的费用是…",
        "vi": "Chi phí của chúng tôi là …",
        "structure": "我们的费用是 + 费用",
        "usage": "用来介绍费用的句子。费用 + 是 + số tiền."
      },
      {
        "en": "如果我们每周发货，你能降低费用吗？…",
        "vi": "Nếu chúng tôi gửi hàng mỗi tuần, bạn có thể giảm giá không?",
        "structure": "如果 + 条件, 你能 + 动词 + 吗？",
        "usage": "用来提出条件以换取更好的价格。"
      },
      {
        "en": "这是你能做的最优惠的价格吗？…",
        "vi": "Đây có phải là mức giá tốt nhất bạn có thể làm không?",
        "structure": "这是 + 你能做的 + 最优惠的 + 价格吗？",
        "usage": "用来询问是否有更好的价格。"
      },
      {
        "en": "为了这个交易，我们会每月订购…",
        "vi": "Để đổi lấy giao dịch này, chúng tôi sẽ đặt hàng …",
        "structure": "为了 + 这个交易, 我们会 + 动词 + …",
        "usage": "用来说明交换条件。"
      }
    ],
    "dialogue": [
      "您好。我们的费用是九百美元每个集装箱。",
      "我们的费用是具体情况",
      "对于每周的发货，我可以做到八百五十。",
      "如果我们每周发货，你能降低费用吗？",
      "嗯，八百三十。",
      "容许。这是你能做的最优惠的价格吗？",
      "好的，八百二十是我的最终价格。",
      "数量说明。为了这个交易，我们会每月订购很快"
    ],
    "roleplay": [
      "{a_person}想要谈判价格",
      "Thương lượng giá cước bằng cam kết gửi hàng đều đặn; dùng đủ 4 mẫu câu của bài",
      "您好，我们的费用是九百美元每个集装箱。"
    ]
  },
  {
    "title": "您好，{person}，我想跟进关于{project}的事",
    "words": [
      [
        "确认事项",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "细节",
        "xìjié",
        "n",
        "chi tiết"
      ],
      [
        "提醒",
        "tíxǐng",
        "v",
        "nhắc nhở"
      ],
      [
        "截止说明",
        "jiézhǐ",
        "n",
        "thời hạn"
      ],
      [
        "紧急",
        "jǐnjí",
        "adj",
        "khẩn cấp"
      ]
    ],
    "frames": [
      {
        "en": "您好，我想跟进关于…的事。",
        "vi": "Xin chào, tôi muốn theo dõi về…",
        "structure": "您好，我想跟进关于 + 事情",
        "usage": "Câu chào khi bắt đầu cuộc gọi theo dõi."
      },
      {
        "en": "我还没有收到…",
        "vi": "Tôi vẫn chưa nhận được…",
        "structure": "我还没有收到 + 事情",
        "usage": "Câu diễn đạt việc chưa nhận được thông tin."
      },
      {
        "en": "我在提醒您，今天能…吗？",
        "vi": "Tôi đang nhắc nhở bạn, hôm nay có thể… không?",
        "structure": "我在提醒您，今天能 + 事情 + 吗？",
        "usage": "Câu nhắc nhở lịch sự về việc cần làm."
      },
      {
        "en": "这很紧急，因为…",
        "vi": "Điều này rất khẩn cấp vì…",
        "structure": "这很紧急，因为 + 原因",
        "usage": "Câu giải thích lý do khẩn cấp."
      }
    ],
    "dialogue": [
      "您好，凯文，我想跟进关于我的邮件的事。",
      "确认事项。您好，我想跟进关于具体情况的事。",
      "哦，抱歉。您说的是哪封邮件？",
      "细节。我还没有收到今天",
      "我会尽量的。真的很紧急吗？",
      "我在提醒您，今天能一下吗？",
      "我明白了。我会再发一封提醒邮件给您。",
      "截止说明。这很紧急，因为很快"
    ],
    "roleplay": [
      "一个忙碌的{person}忘记回复",
      "Nhắc lịch sự việc chưa phản hồi và nói rõ vì sao gấp; dùng đủ 4 mẫu câu của bài",
      "您好，我想跟进关于运输的事。"
    ]
  },
  {
    "title": "解释{person}在{place}的费用责任",
    "words": [
      [
        "费用说明",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "责任",
        "zé rèn",
        "n",
        "trách nhiệm"
      ],
      [
        "保险说明",
        "bǎo xiǎn",
        "n",
        "bảo hiểm"
      ],
      [
        "卖方",
        "mài fāng",
        "n",
        "người bán"
      ],
      [
        "买方",
        "mǎi fāng",
        "n",
        "người mua"
      ]
    ],
    "frames": [
      {
        "en": "在…的情况下，买方负责…",
        "vi": "Trong trường hợp…, người mua chịu trách nhiệm…",
        "structure": "在 + tình huống + 的情况下，买方负责 + chi phí",
        "usage": "Dùng để giải thích trách nhiệm chi phí của người mua."
      },
      {
        "en": "在…的情况下，卖方负责…",
        "vi": "Trong trường hợp…, người bán chịu trách nhiệm…",
        "structure": "在 + tình huống + 的情况下，卖方负责 + chi phí",
        "usage": "Dùng để giải thích trách nhiệm chi phí của người bán."
      },
      {
        "en": "主要的区别是…",
        "vi": "Sự khác biệt chính là…",
        "structure": "主要的区别是 + điểm khác biệt",
        "usage": "Dùng để chỉ ra sự khác biệt giữa hai điều kiện."
      },
      {
        "en": "在…的情况下，卖方也负责…",
        "vi": "Trong trường hợp…, người bán cũng chịu trách nhiệm…",
        "structure": "在 + tình huống + 的情况下，卖方也负责 + chi phí",
        "usage": "Dùng để giải thích trách nhiệm bổ sung của người bán."
      }
    ],
    "dialogue": [
      "您好。我们在FOB条件下购买。谁负责海运费用说明？",
      "在具体情况的情况下，买方负责具体情况",
      "那么在越南的地方费用说明呢？",
      "责任。在今天的情况下，卖方负责今天",
      "好的。那么CIF呢？这很不同吗？",
      "不太一样。主要的区别是谁负责运费和保险说明。",
      "那么在CIF的情况下，谁负责？",
      "在很快的情况下，卖方也负责很快"
    ],
    "roleplay": [
      "{a_person}对运输条款感到困惑",
      "Giải thích ai trả chi phí gì theo FOB và CIF; dùng đủ 4 mẫu câu của bài",
      "我不太明白FOB和CIF。你能解释一下吗？"
    ]
  },
  {
    "title": "您好，{person}，请问货物在哪里？",
    "words": [
      [
        "货运单号",
        "huò yùn dān hào",
        "n",
        "mã vận đơn"
      ],
      [
        "系统",
        "xì tǒng",
        "n",
        "hệ thống"
      ],
      [
        "位置",
        "wèi zhì",
        "n",
        "vị trí"
      ],
      [
        "转运",
        "zhuǎn yùn",
        "v",
        "chuyển tiếp"
      ],
      [
        "预计说明",
        "yù jì",
        "v",
        "dự kiến"
      ]
    ],
    "frames": [
      {
        "en": "您好。请问您能给我…吗？",
        "vi": "Xin chào. Bạn có thể cho tôi … được không?",
        "structure": "您好。请问您能给我 + 货运单号 + 吗？",
        "usage": "用来询问对方提供信息。请问您能给我 + 具体信息 + 吗？"
      },
      {
        "en": "谢谢。请稍等，我来…",
        "vi": "Cảm ơn. Xin vui lòng chờ, tôi sẽ …",
        "structure": "谢谢。请稍等，我来 + 检查 + 系统。",
        "usage": "用来请求对方稍等。请稍等，我来 + 动作 + 具体内容。"
      },
      {
        "en": "好的，我找到…了。",
        "vi": "Được rồi, tôi đã tìm thấy …",
        "structure": "好的，我找到 + 位置 + 了。",
        "usage": "用来告知对方找到信息。好的，我找到 + 具体信息 + 了。"
      },
      {
        "en": "预计说明到达…是…",
        "vi": "Dự kiến đến … là …",
        "structure": "预计说明到达 + 地点 + 是 + 时间。",
        "usage": "用来告知预计到达时间。预计到达 + 具体地点 + 是 + 具体时间。"
      }
    ],
    "dialogue": [
      "您好。我想知道我们的货物在哪里。",
      "货运单号。您好。请问您能给我具体情况吗？",
      "是L-V，三零九二。",
      "系统。谢谢。请稍等，我来今天",
      "没问题。我在网上找不到它。",
      "位置。好的，我找到一下了。",
      "它现在在新加坡，正在转运。",
      "预计说明到达鹿特丹是下周一。"
    ],
    "roleplay": [
      "{a_person} 打电话询问货物位置",
      "Hỏi mã vận đơn, kiểm tra và báo vị trí, ngày dự kiến đến; dùng đủ 4 mẫu câu của bài",
      "您好，我找不到我们的货物。请问它们在哪里？"
    ]
  },
  {
    "title": "协调{person}关于{project}的卡车",
    "words": [
      [
        "司机",
        "sī jī",
        "n",
        "tài xế"
      ],
      [
        "港口说明",
        "gǎng kǒu",
        "n",
        "cảng"
      ],
      [
        "早",
        "zǎo",
        "adj",
        "sớm"
      ],
      [
        "交通",
        "jiāo tōng",
        "n",
        "giao thông"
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
        "en": "我们需要多少辆卡车来…？",
        "vi": "Chúng ta cần bao nhiêu xe tải cho…?",
        "structure": "我们需要 + 多少辆 + 卡车 + 来 + 具体情况",
        "usage": "用来询问需要多少辆卡车以满足运输需求。"
      },
      {
        "en": "第一位司机将在…到达…",
        "vi": "Tài xế đầu tiên sẽ đến… vào lúc…",
        "structure": "第一位司机将在 + 时间 + 到达 + 地点",
        "usage": "用于通知司机的到达时间和地点。"
      },
      {
        "en": "让我们请…提前离开因为…",
        "vi": "Hãy nhờ… đi sớm vì…",
        "structure": "让我们请 + 人名 + 提前离开 + 因为 + 原因",
        "usage": "用于请求某人提前出发以避免延误。"
      },
      {
        "en": "请问…到达时给我打电话。",
        "vi": "Xin hãy nhờ… gọi cho tôi khi…",
        "structure": "请问 + 人名 + 到达时 + 给我 + 打电话",
        "usage": "用于请求某人在到达时联系你。"
      }
    ],
    "dialogue": [
      "您好。我们有三个集装箱要搬运。",
      "计划。我们需要多少辆卡车来早上的运输？",
      "早上需要两辆，下午需要一辆。",
      "明白了。第一位司机将在港口说明七点到达。",
      "早上的交通在港口说明很糟糕。",
      "你说得对。让我们请他提前离开因为交通高峰。",
      "好主意。我今晚会告诉他。",
      "谢谢。请问他到达时给我打电话。"
    ],
    "roleplay": [
      "{a_person}协调明天的卡车计划",
      "Thống nhất số xe, giờ đến và nhắc tài xế đi sớm; dùng đủ 4 mẫu câu của bài",
      "我们有忙碌的一天。让我们计划卡车。"
    ]
  },
  {
    "title": "对不起，{person}，关于{project}的问题",
    "words": [
      [
        "费用事项",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "建议",
        "jiàn yì",
        "v",
        "đề xuất"
      ],
      [
        "报价说明",
        "bào jià",
        "n",
        "báo giá"
      ],
      [
        "买方说明",
        "mǎi fāng",
        "n",
        "người mua"
      ],
      [
        "条件",
        "tiáo jiàn",
        "n",
        "điều kiện"
      ]
    ],
    "frames": [
      {
        "en": "对不起，我很抱歉关于…",
        "vi": "Xin lỗi, tôi rất tiếc về …",
        "structure": "对不起，我很抱歉关于 + vấn đề",
        "usage": "Câu xin lỗi về một vấn đề cụ thể."
      },
      {
        "en": "这些费用事项由…支付，依据…",
        "vi": "Những chi phí này do … trả, theo …",
        "structure": "这些费用事项由 + người + 支付，依据 + điều kiện",
        "usage": "Câu giải thích ai trả phí theo điều kiện."
      },
      {
        "en": "如果您每月预定，我们可以提供…",
        "vi": "Nếu bạn đặt hàng mỗi tháng, chúng tôi có thể cung cấp …",
        "structure": "如果您每月预定，我们可以提供 + ưu đãi",
        "usage": "Câu đề xuất ưu đãi nếu khách hàng đặt hàng thường xuyên."
      },
      {
        "en": "我可以今天给您发…吗？",
        "vi": "Tôi có thể gửi cho bạn … hôm nay không?",
        "structure": "我可以今天给您发 + tài liệu + 吗？",
        "usage": "Câu hỏi về việc gửi tài liệu cho khách hàng."
      }
    ],
    "dialogue": [
      "您好，货物到达晚了，还有两个箱子湿了。",
      "条件。对不起，我很抱歉关于具体情况",
      "另外，目的港的额外费用事项由谁支付？",
      "建议。这些费用事项由今天支付，依据今天",
      "嗯，下次能给我们更好的报价说明吗？",
      "如果您每月预定，我们可以提供一下",
      "听起来不错。我可以今天给您发新的报价说明吗？",
      "买方说明。当然，我可以今天给您发报价说明吗？"
    ],
    "roleplay": [
      "{a_person}与{person}讨论问题",
      "Xin lỗi, giải thích ai trả phí theo FOB và đề xuất giá tốt hơn; dùng đủ 4 mẫu câu của bài",
      "您好，我们有一些关于{project}的问题。我们可以谈谈吗？"
    ]
  },
  {
    "title": "本周的货物报告给{person}",
    "words": [
      [
        "发货说明",
        "fā huò",
        "v",
        "gửi hàng"
      ],
      [
        "延误说明",
        "yán wù",
        "n",
        "chậm trễ"
      ],
      [
        "原因说明",
        "yuán yīn",
        "n",
        "nguyên nhân"
      ],
      [
        "计划说明",
        "jì huà",
        "n",
        "kế hoạch"
      ],
      [
        "港口事项",
        "gǎng kǒu",
        "n",
        "cảng"
      ]
    ],
    "frames": [
      {
        "en": "本周我们处理了…",
        "vi": "Tuần này chúng tôi đã xử lý …",
        "structure": "本周我们处理了 + 数量 + 货物",
        "usage": "用来报告本周的发货数量。"
      },
      {
        "en": "…按时到达，…被延误说明。",
        "vi": "… đúng hạn, và … bị chậm trễ.",
        "structure": "数量 + 按时到达，数量 + 被延误说明。",
        "usage": "用来说明按时和延误的货物数量。"
      },
      {
        "en": "主要原因说明是…",
        "vi": "Nguyên nhân chính là …",
        "structure": "主要原因说明是 + 原因说明",
        "usage": "用来解释延误的原因。"
      },
      {
        "en": "下周我们计划说明…",
        "vi": "Tuần tới chúng tôi dự định …",
        "structure": "下周我们计划说明 + 计划说明",
        "usage": "用来说明下周的计划。"
      }
    ],
    "dialogue": [
      "您好。请问本周的货物报告是什么？",
      "本周我们处理了二十五个发货说明。",
      "很好。请问有多少个按时到达？",
      "今天按时到达，今天被延误说明。",
      "主要原因说明是什么？",
      "主要原因说明是港口事项的拥堵。",
      "我明白了。你们下周有什么计划说明？",
      "下周我们计划说明提前两天预定卡车。"
    ],
    "roleplay": [
      "在会议上向{person}报告",
      "Báo cáo số lô hàng, số chậm, nguyên nhân và kế hoạch; dùng đủ 4 mẫu câu của bài",
      "您好，今天我们来讨论本周的货物情况。"
    ]
  },
  {
    "title": "发现{person}在{place}的错误",
    "words": [
      [
        "错误",
        "cuò wù",
        "n",
        "sai sót"
      ],
      [
        "修正",
        "xiū zhèng",
        "v",
        "sửa chữa"
      ],
      [
        "收件人",
        "shōu jiàn rén",
        "n",
        "người nhận"
      ],
      [
        "重量事项",
        "zhòng liàng",
        "n",
        "trọng lượng"
      ],
      [
        "草稿",
        "cǎo gǎo",
        "n",
        "bản nháp"
      ]
    ],
    "frames": [
      {
        "en": "您好。文件中有一个错误…",
        "vi": "Xin chào. Trong tài liệu có một lỗi …",
        "structure": "您好。文件中有一个错误 + 描述错误",
        "usage": "用来指出文件中的错误。可以用来引入具体的错误描述。"
      },
      {
        "en": "它说…，但正确的…是…",
        "vi": "Nó nói …, nhưng … đúng là …",
        "structure": "它说 + 错误内容 + ，但正确的 + 正确内容 + 是 + 正确内容",
        "usage": "用来指出具体的错误及其正确形式。"
      },
      {
        "en": "您能把…修正为…吗？",
        "vi": "Bạn có thể sửa… thành… không?",
        "structure": "您能把 + 错误内容 + 修正为 + 正确内容 + 吗？",
        "usage": "用来请求对错误的修正。"
      },
      {
        "en": "请在…之前把新的草稿发给我。",
        "vi": "Xin hãy gửi cho tôi bản nháp mới trước …",
        "structure": "请在 + 截止时间 + 之前把 + 新的草稿 + 发给我",
        "usage": "用来请求在特定时间之前发送文件。"
      }
    ],
    "dialogue": [
      "您好。我已经发送了提单草稿。",
      "您好。文件中有一个错误具体情况",
      "哦，哪里出错了？",
      "它说Tan Phat，但正确的名字是Tan Phuc。",
      "抱歉，还有其他吗？",
      "收件人。是的。您能把重量事项修正为十二吨吗？",
      "当然，我今天会修正这两个错误。",
      "谢谢。请在中午之前把新的草稿发给我。"
    ],
    "roleplay": [
      "{a_person}发送了草稿文件",
      "Chỉ ra 2 lỗi trên chứng từ và nhờ sửa đúng; dùng đủ 4 mẫu câu của bài",
      "您好，您检查我发送的草稿了吗？可以吗？"
    ]
  },
  {
    "title": "关于{person}的费用和付款期限",
    "words": [
      [
        "今日费用",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "总额",
        "zǒng é",
        "n",
        "tổng số tiền"
      ],
      [
        "处理费",
        "chǔ lǐ fèi",
        "n",
        "phí xử lý"
      ],
      [
        "包括",
        "bāo kuò",
        "v",
        "bao gồm"
      ],
      [
        "到期",
        "dào qī",
        "v",
        "hạn thanh toán"
      ]
    ],
    "frames": [
      {
        "en": "这个今日费用的总额是…",
        "vi": "Tổng số tiền của khoản phí này là …",
        "structure": "这个今日费用的总额是 + 数字",
        "usage": "用来表达费用的总金额。"
      },
      {
        "en": "我说的是…，不是…",
        "vi": "Tôi nói là …, không phải …",
        "structure": "我说的是 + 数字 + ，不是 + 数字",
        "usage": "用来澄清数字的误解。"
      },
      {
        "en": "这包括…",
        "vi": "Điều này bao gồm …",
        "structure": "这包括 + 项目",
        "usage": "用来说明费用包括的内容。"
      },
      {
        "en": "付款到期在…",
        "vi": "Hạn thanh toán là vào …",
        "structure": "付款到期在 + 日期",
        "usage": "用来说明付款的截止日期。"
      }
    ],
    "dialogue": [
      "您好。我们需要支付这个今日费用吗？",
      "这个今日费用的总额是一千两百一十五美元。",
      "抱歉，是十五还是五十？",
      "我说的是十五，不是五十。一个，五。",
      "好的。这个价格包括处理费吗？",
      "是的。这包括四十美元的处理费。",
      "很好。付款到期在什么时候？",
      "付款到期在三十号，通过银行转账。"
    ],
    "roleplay": [
      "{a_person}检查发票",
      "Đọc rõ số tiền, phân biệt 15/50 và nói hạn thanh toán; dùng đủ 4 mẫu câu của bài",
      "您好，我有您的发票。我们可以讨论一下费用吗？"
    ]
  },
  {
    "title": "紧急请求{person}的货物",
    "words": [
      [
        "货物说明",
        "huò wù",
        "n",
        "hàng hóa"
      ],
      [
        "费用流程",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "选择",
        "xuǎn zé",
        "n",
        "lựa chọn"
      ],
      [
        "速度",
        "sù dù",
        "n",
        "tốc độ"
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
        "en": "如果很紧急，我们可以…",
        "vi": "Nếu gấp, chúng tôi có thể …",
        "structure": "如果很紧急，我们可以 + 选择",
        "usage": "Câu đề xuất phương án khi có yêu cầu gấp. 如果 + 形容词 + 我们可以 + 动词."
      },
      {
        "en": "空运大约需要…",
        "vi": "Vận chuyển bằng đường hàng không mất khoảng …",
        "structure": "空运大约需要 + 时间",
        "usage": "Câu hỏi về thời gian vận chuyển. 空运 + 时间."
      },
      {
        "en": "空运速度更快，但费用流程更高。…",
        "vi": "Vận chuyển hàng không nhanh hơn, nhưng chi phí cao hơn.",
        "structure": "空运速度更快，但费用流程更高。",
        "usage": "So sánh tốc độ và chi phí. 速度 + 更快，但 + 费用 + 更高."
      },
      {
        "en": "最佳选择是…",
        "vi": "Lựa chọn tốt nhất là …",
        "structure": "最佳选择是 + 方案",
        "usage": "Đề xuất phương án tốt nhất. 最佳选择是 + 方案."
      }
    ],
    "dialogue": [
      "您好，我们需要这些货物说明下周到达德国！",
      "如果很紧急，我们可以具体情况",
      "那大约需要多久？",
      "空运大约需要三天，海运需要四周。",
      "那费用流程如何？",
      "空运速度更快，但费用流程更高。",
      "嗯，我们可以把部分货物说明空运吗？",
      "最佳选择是空运五十箱，这样能及时到达。"
    ],
    "roleplay": [
      "{a_person}有紧急需求",
      "Đề xuất phương án nhanh, so sánh thời gian và chi phí; dùng đủ 4 mẫu câu của bài",
      "您好，货物必须在下周一到达德国！"
    ]
  },
  {
    "title": "请问{person}，我们的货物准备好了吗？",
    "words": [
      [
        "生产",
        "shēng chǎn",
        "n",
        "sản xuất"
      ],
      [
        "原材料",
        "yuán cái liào",
        "n",
        "nguyên liệu"
      ],
      [
        "难",
        "nán",
        "adj",
        "khó khăn"
      ],
      [
        "提前",
        "tí qián",
        "adv",
        "sớm hơn"
      ],
      [
        "船只说明",
        "chuán zhī",
        "n",
        "tàu"
      ]
    ],
    "frames": [
      {
        "en": "您好，能告诉我…的准备日期吗？",
        "vi": "Xin chào, bạn có thể cho tôi biết ngày sẵn sàng cho … không?",
        "structure": "您好，能告诉我 + 货物 + 的准备日期吗？",
        "usage": "用来询问货物的准备日期。"
      },
      {
        "en": "我们真的需要…在…之前。",
        "vi": "Chúng tôi thực sự cần … trước …",
        "structure": "我们真的需要 + 货物 + 在 + 日期 + 之前。",
        "usage": "用来表达对货物的紧急需求。"
      },
      {
        "en": "有没有办法提前…？",
        "vi": "Có cách nào để giao sớm hơn… không?",
        "structure": "有没有办法 + 提前 + 货物 + ？",
        "usage": "用来询问是否可以提前交货。"
      },
      {
        "en": "我们正在等待一些…。",
        "vi": "Chúng tôi đang chờ một số …",
        "structure": "我们正在等待一些 + 原材料 + 。",
        "usage": "用来解释延迟的原因。"
      }
    ],
    "dialogue": [
      "您好，陈先生。请问我们的货物准备好了吗？",
      "船只说明。您好，能告诉我具体情况的准备日期吗？",
      "抱歉，生产有点慢。",
      "原材料。我们真的需要今天在今天之前。",
      "我明白了。请问你们什么时候能准备好？",
      "有没有办法提前一下？",
      "周一对我们来说很难。",
      "我们正在等待一些很快。"
    ],
    "roleplay": [
      "一个进度落后的供应商",
      "Hỏi lịch sự ngày hàng sẵn sàng và đề nghị giao sớm hơn; dùng đủ 4 mẫu câu của bài",
      "您好，陈先生。哦，关于您的订单，我们有一个小问题。"
    ]
  },
  {
    "title": "和{a_person}聊聊{place}",
    "words": [
      [
        "忙碌",
        "máng lù",
        "adj",
        "bận rộn"
      ],
      [
        "假期",
        "jià qī",
        "n",
        "kỳ nghỉ"
      ],
      [
        "放松",
        "fàng sōng",
        "v",
        "thư giãn"
      ],
      [
        "想念",
        "xiǎng niàn",
        "v",
        "nhớ"
      ],
      [
        "订单",
        "dìng dān",
        "n",
        "đơn hàng"
      ]
    ],
    "frames": [
      {
        "en": "你好！最近生意怎么样…？",
        "vi": "Chào bạn! Dạo này công việc thế nào…?",
        "structure": "你好！最近生意怎么样 + …",
        "usage": "用来询问对方的工作情况。"
      },
      {
        "en": "我可以想象。我们也很忙，忙着…",
        "vi": "Tôi có thể tưởng tượng. Chúng tôi cũng rất bận, bận với…",
        "structure": "我可以想象。我们也很忙，忙着 + …",
        "usage": "用来回应对方的工作情况。"
      },
      {
        "en": "我刚从…回来。",
        "vi": "Tôi vừa trở về từ…",
        "structure": "我刚从 + … + 回来。",
        "usage": "用来分享个人经历。"
      },
      {
        "en": "太好了！你去哪里度假？…",
        "vi": "Tuyệt quá! Bạn đã đi đâu nghỉ dưỡng?",
        "structure": "太好了！你去哪里 + … + ？",
        "usage": "用来询问对方的假期经历。"
      }
    ],
    "dialogue": [
      "你好！最近生意怎么样…？",
      "忙碌。你好！最近生意怎么样具体情况？",
      "我可以想象。我们也很忙，忙着订单。",
      "假期。我可以想象。我们也很忙，忙着今天",
      "太好了！你去哪里度假？",
      "我刚从一下回来。",
      "听起来不错！我和家人去过岘港放松。",
      "想念。太好了！你去哪里度假？"
    ],
    "roleplay": [
      "在会议前和{person}聊天",
      "Duy trì cuộc nói chuyện xã giao 3–4 lượt; dùng đủ 4 mẫu câu của bài",
      "你好！最近生意怎么样…？"
    ]
  },
  {
    "title": "检查{a_person}的发票和紧急订单",
    "words": [
      [
        "净重",
        "jìng zhòng",
        "n",
        "trọng lượng tịnh"
      ],
      [
        "正确",
        "zhèng què",
        "adj",
        "đúng"
      ],
      [
        "报价事项",
        "bào jià",
        "n",
        "báo giá"
      ],
      [
        "总额说明",
        "zǒng é",
        "n",
        "tổng số tiền"
      ],
      [
        "空运",
        "kōng yùn",
        "n",
        "vận chuyển bằng đường hàng không"
      ]
    ],
    "frames": [
      {
        "en": "让我检查一下。是的，…是错的。",
        "vi": "Để tôi kiểm tra một chút. Vâng, … là sai.",
        "structure": "让我检查一下。是的，+ 错误的内容",
        "usage": "用来确认问题并指出错误。"
      },
      {
        "en": "我会给你发送一个更新的发票，包含…",
        "vi": "Tôi sẽ gửi cho bạn một hóa đơn cập nhật, bao gồm …",
        "structure": "我会给你发送一个更新的发票，包含 + 正确的内容",
        "usage": "用来承诺发送更新的文件。"
      },
      {
        "en": "现在的总额说明是…",
        "vi": "Tổng số tiền hiện tại là …",
        "structure": "现在的总额说明是 + 数字",
        "usage": "用来告知对方当前的总金额。"
      },
      {
        "en": "由于…是紧急的，我建议…",
        "vi": "Vì … là khẩn cấp, tôi đề xuất …",
        "structure": "由于 + 紧急事项，我建议 + 解决方案",
        "usage": "用来提出建议以应对紧急情况。"
      }
    ],
    "dialogue": [
      "我收到了你的发票，但我觉得有些东西是错的。",
      "空运。净重。让我检查一下。是的，具体情况是错的。",
      "你能发送一个正确的吗？",
      "我会给你发送一个更新的发票，包含今天",
      "谢谢。那么新的总额说明是多少？",
      "报价事项。现在的总额说明是八百五十美元。",
      "好的。另外，我们的下一个订单是紧急的。",
      "由于很快是紧急的，我建议很快"
    ],
    "roleplay": [
      "{a_person}有一个发票问题和一个紧急订单",
      "Sửa lỗi hóa đơn, đọc lại số tiền và đề xuất gửi hàng nhanh; dùng đủ 4 mẫu câu của bài",
      "你好，今天有两件事：你的发票和一个紧急订单。"
    ]
  },
  {
    "title": "货物在海关被扣留，{person}很担心",
    "words": [
      [
        "证书说明",
        "zhèng shū",
        "n",
        "chứng chỉ"
      ],
      [
        "计划事项",
        "jì huà",
        "n",
        "kế hoạch"
      ],
      [
        "步骤",
        "bù zhòu",
        "n",
        "bước"
      ],
      [
        "释放",
        "shì fàng",
        "v",
        "thả ra"
      ],
      [
        "保证",
        "bǎo zhèng",
        "v",
        "đảm bảo"
      ]
    ],
    "frames": [
      {
        "en": "我明白了。货物在海关被扣留是因为…",
        "vi": "Tôi hiểu rồi. Hàng bị giữ ở hải quan vì …",
        "structure": "我明白了。货物在海关被扣留是因为 + 原因",
        "usage": "用来解释为什么货物被扣留。"
      },
      {
        "en": "这是我们的计划事项。首先，…",
        "vi": "Đây là kế hoạch của chúng ta. Đầu tiên, …",
        "structure": "这是我们的计划事项。首先， + 第一步",
        "usage": "用来介绍解决方案的第一步。"
      },
      {
        "en": "之后，海关可以…",
        "vi": "Sau đó, hải quan có thể …",
        "structure": "之后，海关可以 + 进行的动作",
        "usage": "用来说明后续步骤。"
      },
      {
        "en": "我们会在…之前交付…",
        "vi": "Chúng tôi sẽ giao hàng … trước …",
        "structure": "我们会在 + 时间 + 之前交付 + 货物",
        "usage": "用来确认交付的时间。"
      }
    ],
    "dialogue": [
      "我们的货物为什么还没有到？我们的截止日期是星期五！",
      "保证。我明白了。货物在海关被扣留是因为具体情况",
      "什么证书说明？没人告诉我！",
      "这是我们的计划事项。首先，今天",
      "然后呢？",
      "步骤。之后，海关可以一下",
      "你确定我们会在星期五之前收到所有东西吗？",
      "释放。是的。我们会在星期四之前交付货物。"
    ],
    "roleplay": [
      "一个担心截止日期的{person}",
      "Giữ bình tĩnh, giải thích lý do bị giữ hàng và đưa kế hoạch từng bước; dùng đủ 4 mẫu câu của bài",
      "我们的货物被海关扣留了，截止日期是星期五。帮帮我！"
    ]
  },
  {
    "title": "处理{project}的运输与{person}",
    "words": [
      [
        "集装箱事项",
        "jí zhuāng xiāng",
        "n",
        "container"
      ],
      [
        "相关费用",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "通风",
        "tōng fēng",
        "adj",
        "thông gió"
      ],
      [
        "发货事项",
        "fā huò",
        "v",
        "giao hàng"
      ],
      [
        "清单事项",
        "qīng dān",
        "n",
        "danh sách"
      ]
    ],
    "frames": [
      {
        "en": "你好，我会处理…",
        "vi": "Xin chào, tôi sẽ xử lý …",
        "structure": "你好，我会处理 + 货物",
        "usage": "用来介绍自己负责的货物或项目。"
      },
      {
        "en": "我们的相关费用是…每个集装箱事项，包括…",
        "vi": "Chi phí của chúng tôi là … mỗi container, bao gồm …",
        "structure": "我们的相关费用是 + 相关费用 + 每个集装箱事项，包括 + 其他相关费用",
        "usage": "用来说明费用和包含的内容。"
      },
      {
        "en": "要开始，您能否发送…？",
        "vi": "Để bắt đầu, bạn có thể gửi … không?",
        "structure": "要开始，您能否发送 + 需要的文件",
        "usage": "用来请求客户提供必要的文件。"
      },
      {
        "en": "下一个航班将在…到达，所以…",
        "vi": "Chuyến tàu tiếp theo sẽ đến vào …, vì vậy …",
        "structure": "下一个航班将在 + 日期 + 到达，所以 + 需要的行动",
        "usage": "用来说明航班时间和后续步骤。"
      }
    ],
    "dialogue": [
      "您好，我们需要运送两个集装箱事项的咖啡豆到澳大利亚。",
      "清单事项。你好，我会处理具体情况",
      "太好了，咖啡需要通风的集装箱事项。你们有吗？",
      "我们的相关费用是今天每个集装箱事项，包括今天",
      "好的，你们需要我们提供什么？",
      "要开始，您能否发送一下？",
      "当然。你们能在二十号前发货事项吗？",
      "下一个航班将在很快到达，所以很快"
    ],
    "roleplay": [
      "一位新客户与{person}进行货物运输的对话",
      "Nhận yêu cầu, báo giá, xin chứng từ và xử lý ngày giao; dùng đủ 4 mẫu câu của bài",
      "你好，我们有两个集装箱的咖啡要在下个月运输。你们公司能处理吗？"
    ]
  }
]
;

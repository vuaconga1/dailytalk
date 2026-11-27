/** Mandarin learnable content for cluster (30 days). Metadata from English hospitality.ts */
import type { CurriculumDay } from "@/domain/curriculum/types";

type Overlay = Pick<CurriculumDay, "title" | "words" | "frames" | "dialogue" | "roleplay">;

export const overlays: Overlay[] = 
[
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "行李",
        "xíng lǐ",
        "n",
        "hành lý"
      ],
      [
        "帮助",
        "bāng zhù",
        "v",
        "giúp đỡ"
      ],
      [
        "水",
        "shuǐ",
        "n",
        "nước"
      ],
      [
        "座位",
        "zuò wèi",
        "n",
        "chỗ ngồi"
      ],
      [
        "访问",
        "fǎng wèn",
        "v",
        "thăm"
      ]
    ],
    "frames": [
      {
        "en": "早上好。欢迎来到…",
        "vi": "Chào buổi sáng. Chào mừng đến …",
        "structure": "早上好。欢迎来到 + tên nơi",
        "usage": "Câu chào đầu ở quầy tiếp nhận. 欢迎 + 到 + địa điểm."
      },
      {
        "en": "我叫…，请问我能帮您什么？",
        "vi": "Tôi tên là …, xin hỏi tôi có thể giúp gì cho bạn?",
        "structure": "我叫 + tên + 请问我能帮您什么？",
        "usage": "Giới thiệu tên và hỏi khách cần gì."
      },
      {
        "en": "请坐，我马上给您…",
        "vi": "Xin mời ngồi, tôi sẽ mang cho bạn… ngay.",
        "structure": "请坐，我马上给您 + 物品",
        "usage": "Mời khách ngồi và hứa sẽ mang đồ cho họ."
      },
      {
        "en": "您需要…吗？",
        "vi": "Bạn có cần… không?",
        "structure": "您需要 + 物品 + 吗？",
        "usage": "Hỏi khách xem họ có cần gì không."
      }
    ],
    "dialogue": [
      "您好。请问这是正确的地方吗？",
      "早上好。欢迎来到具体情况",
      "谢谢。这是我第一次访问，所以我不太确定该去哪里。",
      "帮助。没问题。我叫兰，请问我能帮您什么？",
      "我只需要一些信息。但我的旅程很长，行李很重。",
      "水。请坐，我马上给您一下",
      "是的，请。这太好了。",
      "座位。您需要很快吗？"
    ],
    "roleplay": [
      "{a_person}第一次到达",
      "Chào khách, giới thiệu tên, đề nghị giúp đỡ và mời khách ngồi — dùng đủ 4 mẫu câu của bài",
      "您好！这是正确的地方吗？这是我第一次来这里，我的行李很重。"
    ]
  },
  {
    "title": "请问{a_person}能帮我一个小忙吗？",
    "words": [
      [
        "毛巾",
        "máo jīn",
        "n",
        "khăn tắm"
      ],
      [
        "大",
        "dà",
        "adj",
        "to"
      ],
      [
        "薄",
        "bó",
        "adj",
        "mỏng"
      ],
      [
        "确认",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "带来",
        "dài lái",
        "v",
        "mang đến"
      ]
    ],
    "frames": [
      {
        "en": "请问，我可以要一条额外的…吗？",
        "vi": "Xin hỏi, tôi có thể xin một cái… không?",
        "structure": "请问，我可以要一条 + danh từ + 吗？",
        "usage": "Dùng để yêu cầu một vật gì đó."
      },
      {
        "en": "您想要大一点的还是小一点的…？",
        "vi": "Bạn muốn cái… lớn hơn hay nhỏ hơn?",
        "structure": "您想要 + tính từ + 的还是 + tính từ + 的…？",
        "usage": "Dùng để hỏi lựa chọn."
      },
      {
        "en": "所以就是一条…，对吗？",
        "vi": "Vậy là một cái… đúng không?",
        "structure": "所以就是一条 + danh từ + ，对吗？",
        "usage": "Dùng để xác nhận lại yêu cầu."
      },
      {
        "en": "没问题。我马上给您…。",
        "vi": "Không vấn đề gì. Tôi sẽ mang… đến cho bạn ngay.",
        "structure": "没问题。我马上给您 + danh từ + 。",
        "usage": "Dùng để xác nhận sẽ thực hiện yêu cầu."
      }
    ],
    "dialogue": [
      "您好，请问我可以要一条额外的毛巾吗？",
      "带来。请问，我可以要一条额外的具体情况吗？",
      "大一点的，谢谢。并且不要太薄。",
      "您想要大一点的还是小一点的今天？",
      "是的，没错。谢谢你。",
      "所以就是一条一下，对吗？",
      "太好了，非常感谢。",
      "确认。没问题。我马上给您很快。"
    ],
    "roleplay": [
      "{a_person}有一个小请求",
      "Nghe yêu cầu, hỏi lựa chọn, nhắc lại để xác nhận và đáp ứng — dùng đủ 4 mẫu câu của bài",
      "您好，请问我可以要一条额外的毛巾吗？"
    ]
  },
  {
    "title": "请问{a_person}在哪里{place}",
    "words": [
      [
        "洗手间",
        "xǐ shǒu jiān",
        "n",
        "nhà vệ sinh"
      ],
      [
        "转弯",
        "zhuǎn wān",
        "v",
        "rẽ"
      ],
      [
        "楼梯",
        "lóu tī",
        "n",
        "cầu thang"
      ],
      [
        "尽头",
        "jìn tóu",
        "n",
        "cuối hành lang"
      ],
      [
        "等待区",
        "děng dài qū",
        "n",
        "khu vực chờ"
      ]
    ],
    "frames": [
      {
        "en": "请问洗手间在哪里…",
        "vi": "Xin hỏi nhà vệ sinh ở đâu …",
        "structure": "请问 + 地点 + 在哪里",
        "usage": "用来询问某个地方的位置。请问 + 地点 + 在哪里。"
      },
      {
        "en": "在楼梯后面…",
        "vi": "Ở phía sau cầu thang …",
        "structure": "在 + 地点 + 后面",
        "usage": "用来描述某个地方的位置。"
      },
      {
        "en": "它在走廊的尽头…",
        "vi": "Nó ở cuối hành lang …",
        "structure": "它在 + 地点 + 的尽头",
        "usage": "用来说明某个地方的具体位置。"
      },
      {
        "en": "等待区在洗手间的对面…",
        "vi": "Khu vực chờ ở đối diện nhà vệ sinh …",
        "structure": "地点 + 在 + 另一个地点 + 的对面",
        "usage": "用来说明两个地方的相对位置。"
      }
    ],
    "dialogue": [
      "您好，请问洗手间在哪里？",
      "请问洗手间在哪里…在楼梯后面。",
      "楼梯后面吗？",
      "转弯。在楼梯后面今天",
      "谢谢。请问我可以在哪里等待我的朋友？",
      "它在走廊的尽头一下",
      "远吗？",
      "等待区在洗手间的对面很快"
    ],
    "roleplay": [
      "{a_person}在寻找洗手间",
      "Chỉ đường đến 2 nơi bằng câu ngắn, rõ — dùng đủ 4 mẫu câu của bài",
      "您好，抱歉，我有点迷路。请问洗手间在哪里？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "笔",
        "bǐ",
        "n",
        "bút"
      ],
      [
        "水壶",
        "shuǐ hú",
        "n",
        "bình nước"
      ],
      [
        "帮助说明",
        "bāng zhù",
        "v",
        "giúp đỡ"
      ],
      [
        "需要",
        "xū yào",
        "v",
        "cần"
      ],
      [
        "非常",
        "fēi cháng",
        "adv",
        "rất"
      ]
    ],
    "frames": [
      {
        "en": "请稍等，我会为您…",
        "vi": "Xin chờ một chút, tôi sẽ … cho bạn.",
        "structure": "请稍等，我会为您 + 动词",
        "usage": "用来表示需要一点时间来完成请求。"
      },
      {
        "en": "这是给您的…，您还需要…吗？",
        "vi": "这是给您的…，您还需要…吗？",
        "structure": "这是给您的 + 名词 + ，您还需要 + 名词 + 吗？",
        "usage": "用来询问客人是否需要其他东西。"
      },
      {
        "en": "没关系，我很乐意…",
        "vi": "没关系，我很乐意…",
        "structure": "没关系，我很乐意 + 动词",
        "usage": "用来表示乐意帮助客人。"
      },
      {
        "en": "请告诉我如果您…",
        "vi": "请告诉我如果您…",
        "structure": "请告诉我如果您 + 动词",
        "usage": "用来询问客人是否需要进一步的帮助。"
      }
    ],
    "dialogue": [
      "您好。请问您需要什么吗？",
      "非常。请稍等，我会为您具体情况",
      "谢谢。",
      "这是给您的笔，您还需要水壶吗？",
      "是的，请。",
      "帮助说明。没关系，我很乐意一下",
      "谢谢，您真好。",
      "我的荣幸，请告诉我如果您还需要其他东西。"
    ],
    "roleplay": [
      "{a_person}有一些小需求",
      "Phục vụ khách bằng ít nhất 4 câu lịch sự — dùng đủ 4 mẫu câu của bài",
      "您好，抱歉打扰您。我可以问您一些事情吗？"
    ]
  },
  {
    "title": "请问{person}，价格和时间是什么？",
    "words": [
      [
        "费用",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "分钟",
        "fēn zhōng",
        "n",
        "phút"
      ],
      [
        "回来",
        "huí lái",
        "v",
        "trở lại"
      ],
      [
        "半",
        "bàn",
        "adj",
        "nửa"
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
        "en": "请问，费用是…",
        "vi": "Xin hỏi, chi phí là …",
        "structure": "请问，费用是 + số tiền",
        "usage": "Dùng để hỏi về giá cả."
      },
      {
        "en": "请再说一次，…",
        "vi": "Xin vui lòng nói lại, …",
        "structure": "请再说一次，+ số",
        "usage": "Dùng để yêu cầu nhắc lại số."
      },
      {
        "en": "大约需要…分钟。",
        "vi": "Cần khoảng … phút.",
        "structure": "大约需要 + số + 分钟",
        "usage": "Dùng để nói về thời gian."
      },
      {
        "en": "请在…回来。",
        "vi": "Xin hãy trở lại vào …",
        "structure": "请在 + thời gian + 回来",
        "usage": "Dùng để chỉ thời gian quay lại."
      }
    ],
    "dialogue": [
      "您好，请问，费用是多少？",
      "清楚。请问，费用是具体情况",
      "对不起，十五还是五十？",
      "请再说一次，今天",
      "好的。那么大约需要多久？",
      "大约需要三十分钟。三，零。",
      "三十分钟。那我什么时候回来？",
      "请在两点半回来。"
    ],
    "roleplay": [
      "{a_person}询问价格和时间",
      "Đọc rõ giá, thời gian, phân biệt 15/50, 13/30 — dùng đủ 4 mẫu câu của bài",
      "您好，请问，费用是多少，和需要多久？"
    ]
  },
  {
    "title": "推荐{a_person}的热门选择",
    "words": [
      [
        "推荐",
        "tuī jiàn",
        "v",
        "gợi ý"
      ],
      [
        "特别",
        "tè bié",
        "adj",
        "đặc biệt"
      ],
      [
        "价值",
        "jià zhí",
        "n",
        "giá trị"
      ],
      [
        "完美",
        "wán měi",
        "adj",
        "hoàn hảo"
      ],
      [
        "尝试",
        "cháng shì",
        "v",
        "thử"
      ]
    ],
    "frames": [
      {
        "en": "我推荐的…是…",
        "vi": "Tôi gợi ý… là…",
        "structure": "我推荐的 + món ăn + 是 + lý do",
        "usage": "Dùng để gợi ý món ăn hoặc dịch vụ."
      },
      {
        "en": "因为它的价值很高。…",
        "vi": "Bởi vì nó có giá trị cao.",
        "structure": "因为 + lý do",
        "usage": "Dùng để giải thích lý do."
      },
      {
        "en": "它非常适合…",
        "vi": "Nó rất phù hợp cho…",
        "structure": "它 + rất + phù hợp + cho + đối tượng",
        "usage": "Dùng để chỉ ra sự phù hợp."
      },
      {
        "en": "你想尝试一下吗？…",
        "vi": "Bạn có muốn thử không?",
        "structure": "你想 + thử + 吗",
        "usage": "Dùng để mời khách thử món ăn."
      }
    ],
    "dialogue": [
      "您好，我不太确定要选择什么。",
      "我推荐的特别是我们的本周特色菜。",
      "哦？为什么选择这个？",
      "因为它的价值很高。",
      "这对我这样的客人合适吗？这是我第一次来。",
      "它非常适合第一次来访的客人。",
      "好的，听起来不错。",
      "完美。你想尝试一下吗？"
    ],
    "roleplay": [
      "{a_person}不知道选择什么",
      "Gợi ý 1 lựa chọn, nêu 2 lý do và mời khách thử — dùng đủ 4 mẫu câu của bài",
      "您好，我在这里，我想 hỏi bạn gợi ý món nào."
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "行李寄存",
        "xíng lǐ jì cún",
        "n",
        "dịch vụ gửi hành lý"
      ],
      [
        "右边",
        "yòu biān",
        "n",
        "bên phải"
      ],
      [
        "建议",
        "jiàn yì",
        "v",
        "gợi ý"
      ],
      [
        "价格",
        "jià gé",
        "n",
        "giá cả"
      ],
      [
        "特别说明",
        "tè bié",
        "adj",
        "đặc biệt"
      ]
    ],
    "frames": [
      {
        "en": "欢迎来到…！我可以为您做些什么？",
        "vi": "Chào mừng đến …! Tôi có thể làm gì cho bạn?",
        "structure": "欢迎来到 + tên nơi + ！我可以为您做些什么？",
        "usage": "Câu chào hỏi khách. 欢迎 + 到 + địa điểm + ！"
      },
      {
        "en": "您可以在右边的桌子上放行李寄存。…",
        "vi": "Bạn có thể để hành lý ở bàn bên phải.",
        "structure": "您可以在 + 方向 + 的 + 名词 + 放 + 名词。",
        "usage": "Chỉ đường đến nơi để hành lý."
      },
      {
        "en": "今天，我建议我们的特别说明菜。它的价格是…",
        "vi": "Hôm nay, tôi gợi ý món đặc biệt của chúng tôi. Giá của nó là …",
        "structure": "今天，我建议 + 名词 + 。它的价格是 + 价格。",
        "usage": "Gợi ý món ăn và nói giá."
      },
      {
        "en": "您想让我为您预订吗？…",
        "vi": "Bạn có muốn tôi đặt cho bạn không?",
        "structure": "您想让我为您 + 动词 + 吗？",
        "usage": "Đề nghị đặt món cho khách."
      }
    ],
    "dialogue": [
      "您好。我刚到。您能帮我处理一些事情吗？",
      "欢迎来到{place}！我可以为您做些什么？",
      "首先，我可以把行李寄存在哪里？",
      "您可以在右边的桌子上放行李寄存。",
      "谢谢。那么今天有什么特别说明的推荐吗？",
      "今天，我建议我们的特别说明菜。它的价格是一下",
      "二十？不是十二吗？",
      "是的，二十。您想让我为您预订吗？"
    ],
    "roleplay": [
      "{a_person}到达并有问题",
      "Chào khách, chỉ chỗ, gợi ý lựa chọn, nói giá và đề nghị đặt giúp — dùng đủ 4 mẫu câu của bài",
      "您好，我刚到。您能帮我处理一些事情吗？"
    ]
  },
  {
    "title": "检查{person}的预订",
    "words": [
      [
        "预订",
        "yù dìng",
        "n",
        "đặt chỗ"
      ],
      [
        "确认说明",
        "quèrèn",
        "v",
        "xác nhận"
      ],
      [
        "人数",
        "rén shù",
        "n",
        "số người"
      ],
      [
        "时刻",
        "shí kè",
        "n",
        "giờ"
      ],
      [
        "添加",
        "tiān jiā",
        "v",
        "thêm vào"
      ]
    ],
    "frames": [
      {
        "en": "您好。我们有一个预订，预订是在…",
        "vi": "Xin chào. Chúng tôi có một đặt chỗ, đặt chỗ là …",
        "structure": "您好。我们有一个预订，预订是在 + giờ",
        "usage": "用来询问预订的时间。预订是在 + thời gian."
      },
      {
        "en": "谢谢。预订是用什么名字？…",
        "vi": "Cảm ơn. Đặt chỗ là tên gì?",
        "structure": "谢谢。预订是用 + tên",
        "usage": "询问预订的名字。预订是用 + tên."
      },
      {
        "en": "好的。我们可以添加…",
        "vi": "Được rồi. Chúng tôi có thể thêm …",
        "structure": "好的。我们可以添加 + 人数",
        "usage": "确认是否可以添加人数。我们可以添加 + số lượng."
      },
      {
        "en": "是的。您的预订现在确认说明为…",
        "vi": "Vâng. Đặt chỗ của bạn hiện đã được xác nhận là …",
        "structure": "是的。您的预订现在确认说明为 + 人数",
        "usage": "确认预订的最终人数。您的预订现在确认为 + số lượng."
      }
    ],
    "dialogue": [
      "您好。我们有一个预订，预订是在七点。",
      "您好。我们有一个预订，预订是在具体情况",
      "安娜·史密斯。",
      "谢谢。预订是用什么名字？",
      "没错。我们可以添加一个人吗？",
      "人数。好的。我们可以添加一下",
      "太好了。所以现在是五个人吗？",
      "时刻。是的。您的预订现在确认说明为很快"
    ],
    "roleplay": [
      "{a_person}检查预订",
      "Hỏi tên, xác nhận số người, giờ và xử lý thêm người — dùng đủ 4 mẫu câu của bài",
      "您好，我今天有一个预订。您能帮我检查一下吗？"
    ]
  },
  {
    "title": "价格包括什么？",
    "words": [
      [
        "费用说明",
        "fèi yòng",
        "n",
        "chi phí"
      ],
      [
        "小吃",
        "xiǎo chī",
        "n",
        "đồ ăn nhẹ"
      ],
      [
        "茶",
        "chá",
        "n",
        "trà"
      ],
      [
        "wifi",
        "wifi",
        "n",
        "wifi"
      ],
      [
        "每人",
        "měi rén",
        "phr",
        "mỗi người"
      ]
    ],
    "frames": [
      {
        "en": "价格包括…",
        "vi": "Giá bao gồm …",
        "structure": "价格包括 + danh sách các dịch vụ",
        "usage": "Sử dụng để giải thích những gì đã bao gồm trong giá."
      },
      {
        "en": "有什么不包括的…",
        "vi": "Có gì không bao gồm…",
        "structure": "有什么不包括的 + danh sách các dịch vụ",
        "usage": "Sử dụng để hỏi về những gì không bao gồm trong giá."
      },
      {
        "en": "小吃需要额外收费…",
        "vi": "Đồ ăn nhẹ có phụ phí…",
        "structure": "小吃需要额外收费 + số tiền",
        "usage": "Sử dụng để thông báo về phụ phí cho dịch vụ."
      },
      {
        "en": "每人大约是…",
        "vi": "Mỗi người khoảng…",
        "structure": "每人大约是 + số tiền",
        "usage": "Sử dụng để thông báo chi phí cho mỗi người."
      }
    ],
    "dialogue": [
      "您好。请问价格包括什么？",
      "费用说明。价格包括茶、wifi和免费小吃。",
      "太好了。有些什么不包括的？",
      "有什么不包括的今天",
      "哦。小吃需要额外收费吗？",
      "是的，小吃需要额外收费大约三美元。",
      "那每人大约是多少？",
      "每人大约是三美元。"
    ],
    "roleplay": [
      "{a_person}询问价格包含的内容",
      "Giải thích những gì đã bao gồm, không bao gồm và phụ phí — dùng đủ 4 mẫu câu của bài",
      "您好，价格包括什么？"
    ]
  },
  {
    "title": "抱歉，{person}，{place}的六点已经满了",
    "words": [
      [
        "预约",
        "yù yuē",
        "n",
        "lịch hẹn"
      ],
      [
        "改变",
        "gǎi biàn",
        "v",
        "thay đổi"
      ],
      [
        "明天",
        "míng tiān",
        "n",
        "ngày mai"
      ],
      [
        "电话",
        "diàn huà",
        "n",
        "điện thoại"
      ],
      [
        "地方",
        "dì fāng",
        "n",
        "nơi chốn"
      ]
    ],
    "frames": [
      {
        "en": "抱歉，…已经满了。",
        "vi": "Xin lỗi, … đã đầy.",
        "structure": "抱歉，+ thời gian + 已经满了。",
        "usage": "Dùng để từ chối yêu cầu vì đã hết chỗ."
      },
      {
        "en": "那我们…怎么样？",
        "vi": "Vậy … thì sao?",
        "structure": "那我们 + thời gian + 怎么样？",
        "usage": "Dùng để đề xuất một lựa chọn khác."
      },
      {
        "en": "不幸的是，我们不能…",
        "vi": "Thật không may, chúng tôi không thể …",
        "structure": "不幸的是，我们不能 + hành động.",
        "usage": "Dùng để từ chối một yêu cầu không thể thực hiện."
      },
      {
        "en": "但是如果你愿意，我可以…",
        "vi": "Nhưng nếu bạn muốn, tôi có thể …",
        "structure": "但是如果你愿意，我可以 + hành động.",
        "usage": "Dùng để đưa ra một lựa chọn khác mà khách có thể chấp nhận."
      }
    ],
    "dialogue": [
      "您好。我可以预约今天晚上六点吗？",
      "地方。抱歉，六点已经满了。",
      "哦，不。这是我唯一有空的时间。",
      "那我们七点怎么样？",
      "七点对我来说太晚了。您能改变其他人的预约吗？",
      "不幸的是，我们不能一下",
      "我明白了。那明天呢？",
      "电话。但是如果你愿意，我可以很快"
    ],
    "roleplay": [
      "{a_person}有一个请求，但你不能满足",
      "Từ chối lịch sự, giải thích ngắn và đề xuất lựa chọn khác — dùng đủ 4 mẫu câu của bài",
      "您好，我想预约今天晚上六点。您能安排吗？"
    ]
  },
  {
    "title": "请问{a_person}有没有过敏",
    "words": [
      [
        "过敏",
        "guò mǐn",
        "n",
        "dị ứng"
      ],
      [
        "偏好",
        "piān hào",
        "n",
        "sở thích"
      ],
      [
        "特别要求",
        "tè bié yāo qiú",
        "n",
        "yêu cầu đặc biệt"
      ],
      [
        "记录",
        "jì lù",
        "v",
        "ghi chú"
      ],
      [
        "温和",
        "wēn hé",
        "adj",
        "nhẹ nhàng"
      ]
    ],
    "frames": [
      {
        "en": "在我们开始之前，您有没有…",
        "vi": "Trước khi chúng ta bắt đầu, bạn có…",
        "structure": "在我们开始之前，您有没有 + 名词",
        "usage": "用于询问客人的特殊需求或过敏情况。"
      },
      {
        "en": "谢谢。我会记录：没有…",
        "vi": "Cảm ơn. Tôi sẽ ghi chú: không có…",
        "structure": "谢谢。我会记录：没有 + 名词",
        "usage": "用于确认并记录客人的要求。"
      },
      {
        "en": "您想要…还是…？",
        "vi": "Bạn muốn…hay…?",
        "structure": "您想要 + 选项1 + 还是 + 选项2",
        "usage": "用于询问客人的偏好。"
      },
      {
        "en": "让我重复一下：…，而且没有…",
        "vi": "Để tôi nhắc lại: …, và không có…",
        "structure": "让我重复一下： + 内容 + ，而且没有 + 内容",
        "usage": "用于确认客人的要求。"
      }
    ],
    "dialogue": [
      "您好。我准备好了。",
      "在我们开始之前，您有没有具体情况",
      "是的，我对坚果过敏。",
      "偏好。谢谢。我会记录：没有今天",
      "谢谢。您接受特别要求吗？",
      "当然。您想要温和还是强烈的？",
      "我想要温和的，谢谢。",
      "让我重复一下：温和的，而且没有坚果。"
    ],
    "roleplay": [
      "{a_person} 有过敏",
      "Hỏi về dị ứng, sở thích, nhắc lại để xác nhận và ghi chú — dùng đủ 4 mẫu câu của bài",
      "您好，我准备好了。哦，我应该先告诉您一些事情。"
    ]
  },
  {
    "title": "谢谢{a_person}，欢迎再次光临{place}",
    "words": [
      [
        "刷卡",
        "shuā kǎ",
        "v",
        "quẹt thẻ"
      ],
      [
        "收据",
        "shōu jù",
        "n",
        "hóa đơn"
      ],
      [
        "愉快",
        "yú kuài",
        "adj",
        "vui vẻ"
      ],
      [
        "感谢",
        "gǎn xiè",
        "v",
        "cảm ơn"
      ],
      [
        "再次",
        "zài cì",
        "adv",
        "một lần nữa"
      ]
    ],
    "frames": [
      {
        "en": "请问您想怎么支付，使用…还是…？",
        "vi": "Xin hỏi bạn muốn thanh toán bằng… hay…?",
        "structure": "请问您想怎么支付，使用 + phương thức 1 + 还是 + phương thức 2",
        "usage": "Hỏi khách về phương thức thanh toán."
      },
      {
        "en": "请把您的卡放在机器上…",
        "vi": "Xin vui lòng quẹt thẻ của bạn lên máy…",
        "structure": "请把您的卡放在 + 设备 + 上",
        "usage": "Hướng dẫn khách cách thanh toán."
      },
      {
        "en": "这是您的收据。祝您有个…！",
        "vi": "Đây là hóa đơn của bạn. Chúc bạn có một…!",
        "structure": "这是您的收据。祝您有个 + trạng từ + 愉快",
        "usage": "Đưa hóa đơn và chúc khách một ngày tốt lành."
      },
      {
        "en": "感谢您…希望再次见到您！",
        "vi": "Cảm ơn bạn… hy vọng được gặp lại bạn!",
        "structure": "感谢您 + hành động + 希望再次见到您",
        "usage": "Cảm ơn khách và mời họ quay lại."
      }
    ],
    "dialogue": [
      "您好，我想现在付款。",
      "刷卡。请问您想怎么支付，使用具体情况还是具体情况？",
      "我想用卡支付。",
      "请把您的卡放在机器上…",
      "完成了，可以吗？",
      "愉快。这是您的收据。祝您有个一下！",
      "谢谢，一切都很好。",
      "感谢您光临我们酒店，希望再次见到您！"
    ],
    "roleplay": [
      "{a_person}准备付款并离开",
      "Hỏi cách thanh toán, đưa hóa đơn, cảm ơn và mời khách quay lại — dùng đủ 4 mẫu câu của bài",
      "您好，我想付款。请问怎么支付？"
    ]
  },
  {
    "title": "交接班给{person}",
    "words": [
      [
        "贵宾",
        "guì bīn",
        "n",
        "khách VIP"
      ],
      [
        "收据说明",
        "shōu jù",
        "n",
        "biên lai"
      ],
      [
        "投诉",
        "tóu sù",
        "n",
        "phàn nàn"
      ],
      [
        "细节",
        "xì jié",
        "n",
        "chi tiết"
      ],
      [
        "日志",
        "rì zhì",
        "n",
        "sổ ghi chép"
      ]
    ],
    "frames": [
      {
        "en": "在我离开之前，我需要告诉你关于…",
        "vi": "Trước khi tôi rời đi, tôi cần nói với bạn về …",
        "structure": "在我离开之前，我需要告诉你关于 + nội dung",
        "usage": "Dùng để giới thiệu thông tin quan trọng trước khi rời khỏi."
      },
      {
        "en": "...还在等待…",
        "vi": "...vẫn đang chờ…",
        "structure": "...还在等待 + nội dung",
        "usage": "Dùng để thông báo về một việc chưa hoàn thành."
      },
      {
        "en": "请记得…",
        "vi": "Xin nhớ rằng…",
        "structure": "请记得 + hành động",
        "usage": "Dùng để nhắc nhở về một việc cần làm."
      },
      {
        "en": "我在日志中写了…",
        "vi": "Tôi đã ghi… trong sổ ghi chép.",
        "structure": "我在日志中写了 + nội dung",
        "usage": "Dùng để thông báo về thông tin đã được ghi chép."
      }
    ],
    "dialogue": [
      "你好！我需要知道我班次的事情吗？",
      "贵宾。在我离开之前，我需要告诉你关于具体情况",
      "他几点到？",
      "六点。而李先生还在等待他的收据说明。",
      "明白了，还有别的吗？",
      "请记得在七点之前给他打电话。",
      "好的，今天有什么问题吗？",
      "有一个关于噪音的投诉。我在日志中写了细节。"
    ],
    "roleplay": [
      "{a_person}开始下一班",
      "Bàn giao 3 điểm: khách quan trọng, việc chưa xong và sự cố — dùng đủ 4 mẫu câu của bài",
      "你好，我在这里。我需要知道我班次的事情吗？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "饮料",
        "yǐn liào",
        "n",
        "đồ uống"
      ],
      [
        "套餐",
        "tào cān",
        "n",
        "gói dịch vụ"
      ],
      [
        "海鲜",
        "hǎi xiān",
        "n",
        "hải sản"
      ],
      [
        "团队",
        "tuán duì",
        "n",
        "nhóm"
      ],
      [
        "时间",
        "shí jiān",
        "n",
        "thời gian"
      ]
    ],
    "frames": [
      {
        "en": "欢迎回来。请问您的名字是…",
        "vi": "Chào mừng trở lại. Xin hỏi tên của bạn là …",
        "structure": "欢迎回来。请问您的名字是 + 姓名",
        "usage": "Câu chào hỏi tên khách hàng."
      },
      {
        "en": "饮料是套餐的一部分。…",
        "vi": "Đồ uống là một phần của gói dịch vụ.",
        "structure": "饮料是 + 套餐 + 的 + 一部分",
        "usage": "Giải thích về gói dịch vụ."
      },
      {
        "en": "谢谢您告诉我。我会让团队知道…",
        "vi": "Cảm ơn bạn đã cho tôi biết. Tôi sẽ thông báo cho nhóm …",
        "structure": "谢谢您告诉我。我会让 + 团队 + 知道 + 需求",
        "usage": "Ghi nhận yêu cầu của khách hàng."
      },
      {
        "en": "对不起，九点不可能。八点半可以吗？…",
        "vi": "Xin lỗi, chín giờ không thể. Tám giờ rưỡi có được không?",
        "structure": "对不起， + 时间 + 不可能。 + 另一个时间 + 可以吗？",
        "usage": "Từ chối khéo và đề xuất thời gian khác."
      }
    ],
    "dialogue": [
      "您好。我上周为两个人预订了。",
      "时间。欢迎回来。请问您的名字是具体情况",
      "汤姆·贝克。饮料是套餐的一部分吗？",
      "是的，饮料是套餐的一部分。",
      "很好。哦，我们其中一个人不能吃海鲜。",
      "谢谢您告诉我。我会让团队知道一下",
      "太好了。我们能晚一点来吗，九点？",
      "对不起，九点不可能。八点半可以吗？"
    ],
    "roleplay": [
      "{a_person}有一个预订和问题",
      "Kiểm tra đặt chỗ, giải thích gói dịch vụ, ghi nhận yêu cầu và đề xuất giờ khác — dùng đủ 4 mẫu câu của bài",
      "您好，我上周预订了。所有准备好了吗？"
    ]
  },
  {
    "title": "抱歉，{person}，请告诉我…",
    "words": [
      [
        "服务",
        "fú wù",
        "n",
        "dịch vụ"
      ],
      [
        "地板",
        "dì bǎn",
        "n",
        "sàn nhà"
      ],
      [
        "清理",
        "qīng lǐ",
        "v",
        "dọn dẹp"
      ],
      [
        "发生",
        "fā shēng",
        "v",
        "xảy ra"
      ],
      [
        "帮助事项",
        "bāng zhù",
        "v",
        "giúp đỡ"
      ]
    ],
    "frames": [
      {
        "en": "抱歉，{person}，请告诉我…",
        "vi": "Xin lỗi, {person}, hãy cho tôi biết…",
        "structure": "抱歉，+ 人名 + ，请告诉我 + 问题",
        "usage": "用于表达歉意并询问具体问题。"
      },
      {
        "en": "所以你是说…对吗？",
        "vi": "Vậy bạn đang nói rằng… đúng không?",
        "structure": "所以你是说 + 问题 + 对吗？",
        "usage": "用于确认对方所说的问题。"
      },
      {
        "en": "谢谢你告诉我…",
        "vi": "Cảm ơn bạn đã cho tôi biết…",
        "structure": "谢谢你告诉我 + 问题",
        "usage": "用于感谢客户提供反馈。"
      },
      {
        "en": "让我…现在就…",
        "vi": "Để tôi… ngay bây giờ…",
        "structure": "让我 + 行动 + 现在就 + 行动",
        "usage": "用于表示立即采取行动。"
      }
    ],
    "dialogue": [
      "您好。我今天对服务不满意。",
      "抱歉，{person}，请告诉我具体情况",
      "我等了三十分钟，没人来帮我。",
      "所以你是说没人帮助事项你三十分钟，对吗？",
      "是的。旁边的地板也脏。",
      "谢谢你告诉我这个，我真的很抱歉。",
      "那你打算怎么做？",
      "发生。让我现在就清理一下并找人来帮助事项你。"
    ],
    "roleplay": [
      "一位不满意的{person}",
      "Lắng nghe, hỏi chuyện gì xảy ra, nhắc lại vấn đề và hành động ngay — dùng đủ 4 mẫu câu của bài",
      "您好，我需要和某人谈谈。我对这个不满意。"
    ]
  },
  {
    "title": "对不起，{person}，我会马上修正…",
    "words": [
      [
        "错误",
        "cuò wù",
        "n",
        "sai sót"
      ],
      [
        "更换",
        "gēng huàn",
        "v",
        "thay đổi"
      ],
      [
        "理解",
        "lǐ jiě",
        "v",
        "hiểu"
      ],
      [
        "提供",
        "tí gōng",
        "v",
        "cung cấp"
      ],
      [
        "免费",
        "miǎn fèi",
        "adj",
        "miễn phí"
      ]
    ],
    "frames": [
      {
        "en": "对不起，我的…",
        "vi": "Xin lỗi, tôi…",
        "structure": "对不起，我的 + lỗi",
        "usage": "Câu xin lỗi khi có sai sót trong phục vụ."
      },
      {
        "en": "我会…为您更换。",
        "vi": "Tôi sẽ… để thay đổi cho bạn.",
        "structure": "我会 + hành động + 为您更换",
        "usage": "Câu khẳng định sẽ sửa lỗi ngay lập tức."
      },
      {
        "en": "我理解。这只需要…",
        "vi": "Tôi hiểu. Điều này chỉ mất…",
        "structure": "我理解。这只需要 + thời gian",
        "usage": "Câu khẳng định thời gian cần thiết để sửa lỗi."
      },
      {
        "en": "为了解决这个问题，我们可以提供…",
        "vi": "Để giải quyết vấn đề này, chúng tôi có thể cung cấp…",
        "structure": "为了解决这个问题，我们可以提供 + bù đắp",
        "usage": "Câu đề nghị bù đắp cho sai sót."
      }
    ],
    "dialogue": [
      "对不起，这不是我要求的。",
      "免费。错误。对不起，我的具体情况",
      "我要求的是小号，而不是大号。",
      "我会马上为您更换。",
      "好的。但是我很着急。",
      "我理解。这只需要一下",
      "好的。但这是今天第二次了。",
      "为了解决这个问题，我们可以提供很快"
    ],
    "roleplay": [
      "{a_person} 说错了的订单",
      "Xin lỗi, sửa lỗi nhanh, trấn an và đưa ra bù đắp — dùng đủ 4 mẫu câu của bài",
      "对不起，这个是错的。我没有要求这个。"
    ]
  },
  {
    "title": "对不起，{person}，在{place}有些延迟",
    "words": [
      [
        "忙碌",
        "máng lù",
        "adj",
        "bận rộn"
      ],
      [
        "十",
        "shí",
        "n",
        "mười"
      ],
      [
        "等待",
        "děng dài",
        "v",
        "chờ đợi"
      ],
      [
        "水说明",
        "shuǐ",
        "n",
        "nước"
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
        "en": "对不起。因为我们今天很忙，所以有些延迟…",
        "vi": "Xin lỗi. Bởi vì hôm nay chúng tôi rất bận, nên có một chút chậm trễ …",
        "structure": "对不起。因为 + lý do + 所以 + có sự chậm trễ",
        "usage": "Câu xin lỗi và giải thích lý do chậm trễ."
      },
      {
        "en": "大约需要再等…分钟。",
        "vi": "Cần chờ thêm khoảng … phút.",
        "structure": "大约需要再等 + thời gian",
        "usage": "Câu thông báo thời gian chờ."
      },
      {
        "en": "您想要…吗？",
        "vi": "Bạn có muốn … không?",
        "structure": "您想要 + dịch vụ + 吗？",
        "usage": "Câu hỏi về dịch vụ bổ sung trong thời gian chờ."
      },
      {
        "en": "我会在…分钟后回来更新您。",
        "vi": "Tôi sẽ trở lại cập nhật cho bạn trong … phút.",
        "structure": "我会在 + thời gian + 后回来更新您",
        "usage": "Câu hứa hẹn cập nhật thông tin."
      }
    ],
    "dialogue": [
      "您好，为什么要等这么久？",
      "忙碌。对不起。因为我们今天很忙，所以有些延迟具体情况",
      "我需要等多久？",
      "大约需要再等十分钟。",
      "十分钟？好的，但请快一点。",
      "等待。当然。您想要水说明吗？",
      "是的，请。请告诉我如果更长时间。",
      "好的。我会在五分钟后回来更新您。"
    ],
    "roleplay": [
      "{a_person} 等待太久了",
      "Xin lỗi, giải thích lý do chậm, nói thời gian chờ và hứa cập nhật — dùng đủ 4 mẫu câu của bài",
      "您好，我等了二十分钟！"
    ]
  },
  {
    "title": "慢慢说，{person}，请在{place}等候",
    "words": [
      [
        "朋友",
        "péng yǒu",
        "n",
        "bạn"
      ],
      [
        "等候区",
        "děng hòu qū",
        "n",
        "khu vực chờ"
      ],
      [
        "门口",
        "mén kǒu",
        "n",
        "cửa ra vào"
      ],
      [
        "跟随",
        "gēn suí",
        "v",
        "theo sau"
      ],
      [
        "慢",
        "màn",
        "adj",
        "chậm"
      ]
    ],
    "frames": [
      {
        "en": "没问题。让我再说一遍，慢慢地…",
        "vi": "Không vấn đề gì. Để tôi nói lại, từ từ …",
        "structure": "没问题。让我再说一遍，慢慢地 + nội dung",
        "usage": "Dùng để nhắc lại thông tin một cách chậm rãi."
      },
      {
        "en": "你是说…?",
        "vi": "Ý bạn là…?",
        "structure": "你是说 + nội dung",
        "usage": "Dùng để xác nhận thông tin mà người khác vừa nói."
      },
      {
        "en": "等候区在那边，靠近…",
        "vi": "Khu vực chờ ở bên kia, gần…",
        "structure": "等候区在那边，靠近 + địa điểm",
        "usage": "Dùng để chỉ dẫn vị trí."
      },
      {
        "en": "请跟随我到…",
        "vi": "Xin hãy theo tôi đến…",
        "structure": "请跟随我到 + địa điểm",
        "usage": "Dùng để hướng dẫn khách đến một địa điểm cụ thể."
      }
    ],
    "dialogue": [
      "对不起，我的英语不好。你说得太快了。",
      "没问题。让我再说一遍，慢慢地具体情况",
      "我的朋友…我等我的朋友。",
      "你是说等候区吗？",
      "是的，是的。等候区。",
      "等候区在那边，靠近一下",
      "靠近…门口？",
      "是的。请跟随我到等候区。"
    ],
    "roleplay": [
      "{a_person}说英语很少",
      "Nói chậm, dùng câu ngắn, đoán ý và dẫn đường — dùng đủ 4 mẫu câu của bài",
      "对不起，我的英语不好。我需要帮助。"
    ]
  },
  {
    "title": "建议{a_person}升级到更好的选项",
    "words": [
      [
        "选项",
        "xuǎn xiàng",
        "n",
        "lựa chọn"
      ],
      [
        "舒适",
        "shū shì",
        "adj",
        "thoải mái"
      ],
      [
        "饮料说明",
        "yǐn liào",
        "n",
        "đồ uống"
      ],
      [
        "差异",
        "chā yì",
        "n",
        "khác biệt"
      ],
      [
        "值得",
        "zhí de",
        "v",
        "đáng giá"
      ]
    ],
    "frames": [
      {
        "en": "当然。只需…多一点，你可以得到…",
        "vi": "Chắc chắn rồi. Chỉ cần… thêm một chút, bạn có thể nhận được…",
        "structure": "当然。只需 + số tiền + 多一点，你可以得到 + lựa chọn",
        "usage": "Sử dụng để gợi ý nâng cấp với mức giá."
      },
      {
        "en": "主要的差异是…",
        "vi": "Khác biệt chính là…",
        "structure": "主要的差异是 + sự khác biệt",
        "usage": "Dùng để nêu rõ sự khác biệt giữa hai lựa chọn."
      },
      {
        "en": "许多人说这值得。…",
        "vi": "Nhiều người nói rằng điều này đáng giá.",
        "structure": "许多人说 + 这值得",
        "usage": "Dùng để nhấn mạnh rằng nhiều người đã trải nghiệm và thấy giá trị."
      },
      {
        "en": "您想升级到…吗？",
        "vi": "Bạn có muốn nâng cấp lên… không?",
        "structure": "您想升级到 + lựa chọn + 吗",
        "usage": "Dùng để hỏi khách hàng về việc nâng cấp."
      }
    ],
    "dialogue": [
      "我想要基本的选项。",
      "当然。只需具体情况多一点，你可以得到具体情况",
      "嗯，主要的差异是什么？",
      "主要的差异是它更大，更舒适。",
      "真的值得吗？",
      "许多人说这值得。它还包括一杯免费的饮料说明。",
      "好的，听起来不错。",
      "您想升级到高级选项吗？"
    ],
    "roleplay": [
      "{a_person}选择基本选项",
      "Gợi ý nâng cấp, nêu khác biệt và hỏi khách có muốn không — dùng đủ 4 mẫu câu của bài",
      "我只想要基本的选项，没 gì đặc biệt。"
    ]
  },
  {
    "title": "报告给{person}关于问题",
    "words": [
      [
        "投诉说明",
        "tóu sù",
        "n",
        "phàn nàn"
      ],
      [
        "等待说明",
        "děng dài",
        "v",
        "chờ đợi"
      ],
      [
        "原因",
        "yuán yīn",
        "n",
        "nguyên nhân"
      ],
      [
        "建议说明",
        "jiàn yì",
        "v",
        "đề xuất"
      ],
      [
        "员工",
        "yuán gōng",
        "n",
        "nhân viên"
      ]
    ],
    "frames": [
      {
        "en": "今天有什么问题吗？我听说…",
        "vi": "Hôm nay có vấn đề gì không? Tôi nghe nói …",
        "structure": "今天有什么问题吗？我听说 + vấn đề",
        "usage": "Câu hỏi để kiểm tra tình hình, thường dùng để bắt đầu cuộc trò chuyện."
      },
      {
        "en": "我首先…，然后…",
        "vi": "Trước tiên tôi …, sau đó …",
        "structure": "我首先 + hành động， 然后 + hành động",
        "usage": "Dùng để mô tả trình tự hành động đã thực hiện."
      },
      {
        "en": "问题是…",
        "vi": "Vấn đề là …",
        "structure": "问题是 + nguyên nhân",
        "usage": "Dùng để giải thích nguyên nhân của vấn đề."
      },
      {
        "en": "下次我建议说明…",
        "vi": "Lần sau tôi đề xuất …",
        "structure": "下次我建议说明 + hành động",
        "usage": "Dùng để đưa ra đề xuất cho lần sau."
      }
    ],
    "dialogue": [
      "今天有什么问题吗？我听说有客人投诉说明了。",
      "今天有什么问题吗？我听说具体情况",
      "哦，真糟糕。你做了什么？",
      "我首先听她说， 然后给她提供了一杯免费的饮料。",
      "好的。为什么等待说明时间这么长？",
      "原因。问题是我们缺少员工。",
      "我明白了。她现在还好吗？",
      "是的。下次我建议说明我们在午餐时间增加一个员工。"
    ],
    "roleplay": [
      "你的{person}在一天结束时",
      "Báo sự cố, việc đã làm, nguyên nhân và đề xuất cho lần sau — dùng đủ 4 mẫu câu của bài",
      "今天有什么问题吗？我听说有客人投诉了。"
    ]
  },
  {
    "title": "对不起，{person}，我们正在…",
    "words": [
      [
        "等待事项",
        "děng dài",
        "v",
        "chờ đợi"
      ],
      [
        "原因说明",
        "yuán yīn",
        "n",
        "lý do"
      ],
      [
        "准备",
        "zhǔn bèi",
        "v",
        "chuẩn bị"
      ],
      [
        "折扣",
        "zhé kòu",
        "n",
        "giảm giá"
      ],
      [
        "满意",
        "mǎn yì",
        "adj",
        "hài lòng"
      ]
    ],
    "frames": [
      {
        "en": "对不起，您必须…",
        "vi": "Xin lỗi, bạn phải …",
        "structure": "对不起，您必须 + 动词",
        "usage": "用来表达歉意和请求。"
      },
      {
        "en": "原因说明是…",
        "vi": "Lý do là …",
        "structure": "原因说明是 + 解释",
        "usage": "用来解释情况。"
      },
      {
        "en": "应该在…准备好",
        "vi": "Nó nên được chuẩn bị trong …",
        "structure": "应该在 + 时间 + 准备好",
        "usage": "用来给出预计时间。"
      },
      {
        "en": "谢谢您的耐心。我们想给您…",
        "vi": "Cảm ơn bạn đã kiên nhẫn. Chúng tôi muốn tặng bạn …",
        "structure": "谢谢您的耐心。我们想给您 + 奖励",
        "usage": "用来表达感谢和提供补偿。"
      }
    ],
    "dialogue": [
      "对不起，您必须等待事项。我们正在处理您的订单。",
      "对不起，您必须具体情况",
      "四十分钟了！为什么还没有准备好？",
      "原因说明是今天有两名员工生病了。",
      "我还要等多久？",
      "应该在五分钟内准备好。",
      "好的，但我不太满意。",
      "折扣。谢谢您的耐心。我们想给您很快"
    ],
    "roleplay": [
      "一个愤怒的{person}，等了太久",
      "Xin lỗi, giải thích lý do, ước lượng thời gian và đưa ra bù đắp — dùng đủ 4 mẫu câu của bài",
      "这太过分了。我等了太久！"
    ]
  },
  {
    "title": "欢迎{a_person}来到越南",
    "words": [
      [
        "潮湿",
        "cháo shī",
        "adj",
        "ẩm ướt"
      ],
      [
        "游览",
        "yóu lǎn",
        "v",
        "tham quan"
      ],
      [
        "天气",
        "tiān qì",
        "n",
        "thời tiết"
      ],
      [
        "一周",
        "yī zhōu",
        "n",
        "một tuần"
      ],
      [
        "欢迎",
        "huān yíng",
        "v",
        "chào mừng"
      ]
    ],
    "frames": [
      {
        "en": "你好！欢迎来到…",
        "vi": "Chào bạn! Chào mừng đến …",
        "structure": "你好！欢迎来到 + tên nơi",
        "usage": "Câu chào thân thiện khi gặp khách."
      },
      {
        "en": "你在…待多久？",
        "vi": "Bạn ở … bao lâu?",
        "structure": "你在 + địa điểm + 待 + 多久",
        "usage": "Hỏi về thời gian lưu trú của khách."
      },
      {
        "en": "你是来…还是工作？",
        "vi": "Bạn đến đây để… hay để làm việc?",
        "structure": "你是来 + du lịch/工作 + 还是 + 工作",
        "usage": "Hỏi về mục đích chuyến đi của khách."
      },
      {
        "en": "希望你享受…",
        "vi": "Hy vọng bạn sẽ thích …",
        "structure": "希望你享受 + hoạt động",
        "usage": "Chúc khách có một chuyến đi vui vẻ."
      }
    ],
    "dialogue": [
      "哇，今天真的很潮湿！",
      "你好！欢迎来到具体情况",
      "我两天前到的。",
      "欢迎！你在越南待多久？",
      "一周。然后我去会安。",
      "很好。你是来游览还是工作？",
      "只是游览。我喜欢这里的天气，即使很潮湿。",
      "太好了。希望你享受你的旅行。"
    ],
    "roleplay": [
      "一个友好的外国{person}",
      "Nói chuyện xã giao 3–4 lượt về chuyến đi của khách — dùng đủ 4 mẫu câu của bài",
      "你好！哇，今天真热。这里总是这样吗？"
    ]
  },
  {
    "title": "推荐{a_person}附近的{place}",
    "words": [
      [
        "餐馆",
        "cān guǎn",
        "n",
        "nhà hàng"
      ],
      [
        "市场",
        "shì chǎng",
        "n",
        "chợ"
      ],
      [
        "著名",
        "zhù míng",
        "adj",
        "nổi tiếng"
      ],
      [
        "步行",
        "bù xíng",
        "v",
        "đi bộ"
      ],
      [
        "出租车",
        "chū zū chē",
        "n",
        "taxi"
      ]
    ],
    "frames": [
      {
        "en": "附近有一个…",
        "vi": "Gần đây có một …",
        "structure": "附近有一个 + 名称",
        "usage": "用来介绍附近的地方。"
      },
      {
        "en": "它以…著名。",
        "vi": "Nó nổi tiếng về …",
        "structure": "它以 + 特点 + 著名",
        "usage": "用来描述地方的特色。"
      },
      {
        "en": "步行大约…分钟。",
        "vi": "Đi bộ khoảng … phút.",
        "structure": "步行大约 + 数字 + 分钟",
        "usage": "用来说明步行的时间。"
      },
      {
        "en": "我可以写下…给你。",
        "vi": "Tôi có thể ghi lại … cho bạn.",
        "structure": "我可以写下 + 地址 + 给你",
        "usage": "用来提供地址或信息。"
      }
    ],
    "dialogue": [
      "您好。附近有好的餐馆吗？",
      "附近有一个小餐馆，它以 pho 著名。",
      "太好了。我怎么去那里？",
      "市场。它以今天著名。",
      "谢谢。今晚我还可以做些什么？",
      "步行大约一下分钟。",
      "离这里远吗？",
      "大约十五分钟的出租车。我可以写下地址给你。"
    ],
    "roleplay": [
      "{a_person}询问附近的地方",
      "Gợi ý 2 địa điểm, nói nổi tiếng về gì và cách đi — dùng đủ 4 mẫu câu của bài",
      "您好，我有一个空闲的晚上。我应该在这里做些什么？"
    ]
  },
  {
    "title": "抱歉，{person}丢了钱包",
    "words": [
      [
        "特征",
        "tè zhēng",
        "n",
        "đặc điểm"
      ],
      [
        "入口",
        "rù kǒu",
        "n",
        "cửa ra vào"
      ],
      [
        "检查",
        "jiǎn chá",
        "v",
        "kiểm tra"
      ],
      [
        "电话号码",
        "diàn huà hào mǎ",
        "n",
        "số điện thoại"
      ],
      [
        "担心",
        "dān xīn",
        "v",
        "lo lắng"
      ]
    ],
    "frames": [
      {
        "en": "别担心。你的钱包是什么样的…",
        "vi": "Đừng lo lắng. Ví của bạn trông như thế nào…",
        "structure": "别担心。你的钱包是什么样的 + 描述",
        "usage": "用来询问物品的特征。是什么样的 + 名词."
      },
      {
        "en": "你最后一次看到它是什么时候？…",
        "vi": "Khi nào bạn lần cuối thấy nó?",
        "structure": "你最后一次看到它是 + 时间",
        "usage": "询问物品丢失的时间。最后一次 + 动词 + 时间."
      },
      {
        "en": "让我为你检查一下失物招领…",
        "vi": "Để tôi kiểm tra mất đồ…",
        "structure": "让我为你检查一下 + 物品",
        "usage": "用来表示要检查失物招领。检查 + 名词."
      },
      {
        "en": "我可以要你的…吗，以防我们找到它？",
        "vi": "Tôi có thể xin… của bạn được không, phòng khi chúng tôi tìm thấy nó?",
        "structure": "我可以要你的 + 信息 + 吗",
        "usage": "请求联系信息以便后续联系。要 + 名词 + 吗."
      }
    ],
    "dialogue": [
      "对不起，我找不到我的钱包！",
      "特征。别担心。你的钱包是什么样的具体情况",
      "它是棕色的，而且相当小。",
      "好的，你最后一次看到它是什么时候？",
      "我最后一次看到它是在入口附近，大约一个小时前。",
      "让我为你检查一下失物招领…",
      "非常感谢。我真的很担心。",
      "电话号码。我可以要你的很快吗，以防我们找到它？"
    ],
    "roleplay": [
      "{a_person}丢了钱包",
      "Hỏi đặc điểm, thời gian, nơi mất và xin thông tin liên lạc — dùng đủ 4 mẫu câu của bài",
      "对不起，我找不到我的钱包！你能帮我吗？"
    ]
  },
  {
    "title": "请{a_person}在{place}休息一下",
    "words": [
      [
        "水事项",
        "shuǐ",
        "n",
        "nước"
      ],
      [
        "深呼吸",
        "shēn hū xī",
        "v",
        "hít thở sâu"
      ],
      [
        "医生",
        "yī shēng",
        "n",
        "bác sĩ"
      ],
      [
        "立刻",
        "lì kè",
        "adv",
        "ngay lập tức"
      ],
      [
        "头痛",
        "tóu tòng",
        "n",
        "đau đầu"
      ]
    ],
    "frames": [
      {
        "en": "请在这里坐下…",
        "vi": "Xin hãy ngồi ở đây …",
        "structure": "请在这里坐下 + 物品",
        "usage": "Câu mời ngồi, sử dụng để trấn an khách."
      },
      {
        "en": "请深呼吸…",
        "vi": "Xin hãy hít thở sâu …",
        "structure": "请深呼吸 + 动作",
        "usage": "Câu khuyên khách hít thở sâu để bình tĩnh."
      },
      {
        "en": "您需要我叫…吗？",
        "vi": "Bạn có cần tôi gọi … không?",
        "structure": "您需要我叫 + 人",
        "usage": "Câu hỏi về việc gọi sự trợ giúp."
      },
      {
        "en": "我立刻…",
        "vi": "Tôi sẽ … ngay lập tức.",
        "structure": "我立刻 + 动作",
        "usage": "Câu khẳng định về việc sẽ làm gì ngay."
      }
    ],
    "dialogue": [
      "您好。我感觉不太舒服。",
      "哦，不。请在这里坐下。我去给您拿水事项。",
      "谢谢。我感到很头晕。",
      "我明白。请深呼吸，试着慢慢呼吸。",
      "好的……好一点，但我的头痛。",
      "您需要我叫医生吗？",
      "是的，也许这是个好主意。",
      "好的。我立刻叫我们的急救人员。请和我待在这里。"
    ],
    "roleplay": [
      "{a_person}突然感到头晕",
      "Trấn an, mời ngồi, hỏi cần gì và gọi hỗ trợ — dùng đủ 4 mẫu câu của bài",
      "您好，我感觉不太舒服。所有的东西都在旋转。"
    ]
  },
  {
    "title": "感谢{person}的反馈",
    "words": [
      [
        "音乐",
        "yīn yuè",
        "n",
        "âm nhạc"
      ],
      [
        "友好",
        "yǒu hǎo",
        "adj",
        "thân thiện"
      ],
      [
        "反馈",
        "fǎn kuì",
        "n",
        "góp ý"
      ],
      [
        "下次",
        "xià cì",
        "n",
        "lần sau"
      ],
      [
        "评论",
        "píng lùn",
        "n",
        "đánh giá"
      ]
    ],
    "frames": [
      {
        "en": "谢谢您的光临。关于…，您觉得怎么样？",
        "vi": "Cảm ơn bạn đã đến. Về …, bạn cảm thấy thế nào?",
        "structure": "谢谢您的光临。关于 + dịch vụ + ，您觉得怎么样？",
        "usage": "Hỏi ý kiến khách hàng về dịch vụ đã sử dụng."
      },
      {
        "en": "感谢您的反馈。我们会在…",
        "vi": "Cảm ơn bạn đã góp ý. Chúng tôi sẽ…",
        "structure": "感谢您的反馈。我们会在 + tình huống + …",
        "usage": "Ghi nhận góp ý và hứa sẽ cải thiện."
      },
      {
        "en": "很高兴听到您喜欢我们的…",
        "vi": "Rất vui khi nghe bạn thích…",
        "structure": "很高兴听到您喜欢我们的 + đội ngũ + …",
        "usage": "Thể hiện sự vui mừng khi khách hàng hài lòng."
      },
      {
        "en": "您能帮我们…吗？",
        "vi": "Bạn có thể giúp chúng tôi… không?",
        "structure": "您能帮我们 + làm gì + 吗？",
        "usage": "Yêu cầu khách hàng để lại đánh giá."
      }
    ],
    "dialogue": [
      "您好。我们要登记。我们九点有预约。",
      "谢谢您的光临。关于具体情况，您觉得怎么样？",
      "大部分都很好。但是音乐太响了。",
      "感谢您的反馈。我们会在今天",
      "好的。员工非常友好。",
      "很高兴听到您喜欢我们的团队。",
      "是的，真的。我会再来。",
      "下次。您能帮我们留下评论吗？"
    ],
    "roleplay": [
      "{a_person}要离开",
      "Hỏi ý kiến và ghi nhận góp ý lịch sự — dùng đủ 4 mẫu câu của bài",
      "您好，感谢您的光临。关于服务，您觉得怎么样？"
    ]
  },
  {
    "title": "确认{a_person}的团体预订",
    "words": [
      [
        "团体",
        "tuán tǐ",
        "n",
        "đoàn"
      ],
      [
        "到达",
        "dào dá",
        "v",
        "đến"
      ],
      [
        "素食者",
        "sù shí zhě",
        "n",
        "người ăn chay"
      ],
      [
        "冷饮",
        "lěng yǐn",
        "n",
        "đồ uống lạnh"
      ],
      [
        "最终",
        "zuì zhōng",
        "adj",
        "cuối cùng"
      ]
    ],
    "frames": [
      {
        "en": "你好。关于团体的确认，人数是…对吗？",
        "vi": "Xin chào. Để xác nhận đoàn, số lượng là … đúng không?",
        "structure": "你好。关于团体的确认，人数是 + 数量 + 对吗？",
        "usage": "用来确认团体人数的句子。"
      },
      {
        "en": "明白了。他们到达是在…，对吗？",
        "vi": "Đã hiểu. Họ đến vào lúc… đúng không?",
        "structure": "明白了。他们到达是在 + 时间 + 对吗？",
        "usage": "用来确认到达时间的句子。"
      },
      {
        "en": "我们会为他们准备一些…",
        "vi": "Chúng tôi sẽ chuẩn bị một số… cho họ.",
        "structure": "我们会为他们准备一些 + 食物/饮品 +。",
        "usage": "用来确认准备食物或饮品的句子。"
      },
      {
        "en": "请在…之前发送最终人数。",
        "vi": "Xin vui lòng gửi số lượng cuối cùng trước…",
        "structure": "请在 + 截止日期 + 之前发送最终人数。",
        "usage": "用来请求发送最终人数的句子。"
      }
    ],
    "dialogue": [
      "您好。我打电话是关于来自韩国的团体。",
      "你好。关于团体的确认，人数是具体情况对吗？",
      "是的，二十个成年人。其中三个是素食者。",
      "明白了。他们到达是在今天，对吗？",
      "没错。他们在长途旅行后会很累。",
      "我们会为他们准备一些冷饮。",
      "完美。您还需要我提供其他信息吗？",
      "是的。请在星期四之前发送最终人数。"
    ],
    "roleplay": [
      "{a_person}来自旅行社",
      "Xác nhận số khách, giờ đến, yêu cầu ăn uống và hạn chốt số lượng — dùng đủ 4 mẫu câu của bài",
      "您好，关于下周的大团体，您有时间吗？"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "咖啡馆",
        "kā fēi guǎn",
        "n",
        "quán cà phê"
      ],
      [
        "角落",
        "jiǎo luò",
        "n",
        "góc"
      ],
      [
        "帽子",
        "mào zi",
        "n",
        "mũ"
      ],
      [
        "入口说明",
        "rù kǒu",
        "n",
        "lối vào"
      ],
      [
        "寻找",
        "xún zhǎo",
        "v",
        "tìm kiếm"
      ]
    ],
    "frames": [
      {
        "en": "你好！你有机会去…看看吗？",
        "vi": "Chào bạn! Bạn đã có cơ hội đi … xem chưa?",
        "structure": "你好！你有机会去 + địa điểm + 看看吗？",
        "usage": "用来询问对方是否有时间去某个地方。"
      },
      {
        "en": "附近就有一个…",
        "vi": "Gần đây có một …",
        "structure": "附近就有一个 + 名词",
        "usage": "用来推荐附近的地方。"
      },
      {
        "en": "别担心。你是不是把它留在…？",
        "vi": "Đừng lo. Bạn có để nó ở … không?",
        "structure": "别担心。你是不是把它留在 + 地点 + ？",
        "usage": "用来安慰对方并询问物品的去向。"
      },
      {
        "en": "我现在去找…",
        "vi": "Tôi sẽ đi tìm … ngay bây giờ.",
        "structure": "我现在去找 + 名词",
        "usage": "用来表示自己将去寻找某物。"
      }
    ],
    "dialogue": [
      "你好！我昨天来到越南。这里真美。",
      "寻找。你好！你有机会去具体情况看看吗？",
      "还没有。附近有一个不错的咖啡馆吗？",
      "是的，附近就有一个咖啡馆，就在角落。",
      "太好了。哦不，我的帽子在哪里？我找不到了。",
      "别担心。你是不是把它留在一下？",
      "也许。它是一顶蓝色的帽子。",
      "入口说明。好的，蓝色的帽子。我现在去找它。请在这里等一下。"
    ],
    "roleplay": [
      "与{person}聊天",
      "Trò chuyện, gợi ý quán gần đó và giúp tìm đồ thất lạc — dùng đủ 4 mẫu câu của bài",
      "你好！这是我第一次来亚洲。这里真美！"
    ]
  },
  {
    "title": "处理非常生气的{a_person}",
    "words": [
      [
        "信息",
        "xìn xī",
        "n",
        "thông tin"
      ],
      [
        "今日等待",
        "děng dài",
        "v",
        "chờ đợi"
      ],
      [
        "失去",
        "shī qù",
        "v",
        "mất"
      ],
      [
        "道歉",
        "dào qiàn",
        "v",
        "xin lỗi"
      ],
      [
        "补偿",
        "bǔ cháng",
        "n",
        "bù đắp"
      ]
    ],
    "frames": [
      {
        "en": "我完全理解，…",
        "vi": "Tôi hoàn toàn hiểu,…",
        "structure": "我完全理解，+ 道歉",
        "usage": "用于表达同情和理解对方的感受。"
      },
      {
        "en": "谢谢，…我找到了你的…",
        "vi": "Cảm ơn,… tôi đã tìm thấy…",
        "structure": "谢谢，+ 先生/女士 + 我找到了你的 + 信息",
        "usage": "用于确认找到对方的预订信息。"
      },
      {
        "en": "别担心。我们会…你，马上。",
        "vi": "Đừng lo lắng. Chúng tôi sẽ… bạn, ngay bây giờ.",
        "structure": "别担心。我们会 + 优先服务 + 你，马上。",
        "usage": "用于安抚客人并承诺优先服务。"
      },
      {
        "en": "你说得对。作为补偿，我们可以…",
        "vi": "Bạn nói đúng. Như một sự bù đắp, chúng tôi có thể…",
        "structure": "你说得对。作为补偿，我们可以 + 提供 + 优惠",
        "usage": "用于承认客人的不满并提供补偿。"
      }
    ],
    "dialogue": [
      "我的预订不见了，我等了一个小时！这太糟糕了！",
      "我完全理解，…我很抱歉。请问您的名字？",
      "大卫·布朗。我两周前预订的！",
      "今日等待。谢谢，布朗先生…我找到了你的信息。",
      "终于！那接下来会发生什么？",
      "别担心。我们会一下你，马上。",
      "好吧。但我失去了一个小时的时间。",
      "道歉。你说得对。作为补偿，我们可以很快"
    ],
    "roleplay": [
      "一位非常生气的{a_person}，预订丢失了",
      "Giữ bình tĩnh, xin lỗi, tìm thông tin, ưu tiên phục vụ và bù đắp — dùng đủ 4 mẫu câu của bài",
      "我想现在就和某人说话！我的预订在哪里？这太糟糕了！"
    ]
  },
  {
    "title": "欢迎{a_person}来到{place}",
    "words": [
      [
        "建议事项",
        "jiàn yì",
        "v",
        "gợi ý"
      ],
      [
        "账单",
        "zhàng dān",
        "n",
        "hóa đơn"
      ],
      [
        "理解说明",
        "lǐ jiě",
        "v",
        "hiểu"
      ],
      [
        "等待流程",
        "děng dài",
        "v",
        "chờ đợi"
      ],
      [
        "特别事项",
        "tè bié",
        "adj",
        "đặc biệt"
      ]
    ],
    "frames": [
      {
        "en": "欢迎来到…",
        "vi": "Chào mừng đến …",
        "structure": "欢迎来到 + tên nơi",
        "usage": "Câu chào mừng khách đến nơi."
      },
      {
        "en": "我们的热门选择是…",
        "vi": "Lựa chọn phổ biến của chúng tôi là …",
        "structure": "我们的热门选择是 + món ăn",
        "usage": "Giới thiệu món ăn nổi bật."
      },
      {
        "en": "对不起，我会帮您解决…",
        "vi": "Xin lỗi, tôi sẽ giúp bạn giải quyết …",
        "structure": "对不起，我会帮您解决 + vấn đề",
        "usage": "Xin lỗi về vấn đề và hứa sẽ giúp."
      },
      {
        "en": "这是…希望您再次光临！",
        "vi": "Đây là … hy vọng bạn sẽ quay lại!",
        "structure": "这是 + hóa đơn + 希望您再次光临",
        "usage": "Kết thúc phục vụ và mời khách quay lại."
      }
    ],
    "dialogue": [
      "您好！我没有预约，可以吗？",
      "建议事项。欢迎来到{place}。没有问题，我来为您找到一个地方。",
      "谢谢。今天有什么推荐的？",
      "我们的热门选择是特别事项。我想您会喜欢。",
      "听起来不错。但是我一开始等待流程了有点久。",
      "理解说明。对不起，我会帮您解决一下",
      "没关系。一切都很好。我可以现在付款吗？",
      "当然，这是账单。希望您再次光临！"
    ],
    "roleplay": [
      "{a_person}第一次来访",
      "Phục vụ trọn vẹn: chào đón, gợi ý, xử lý phàn nàn nhỏ, thanh toán và tạm biệt — dùng đủ 4 mẫu câu của bài",
      "您好！我没有预约。您能帮我吗？我第一次来这里。"
    ]
  }
]
;

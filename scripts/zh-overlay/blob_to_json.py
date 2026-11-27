"""Expand compact day blobs into full overlay JSON. Run from repo root."""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "scripts" / "zh-overlay"


def blob_day(title, ws, fs, dlg, rp):
    words = [[w, py, pos, vi] for w, py, pos, vi in ws]
    frames = [{"en": e, "vi": v, "structure": s, "usage": u} for e, v, s, u in fs]
    return {"title": title, "words": words, "frames": frames, "dialogue": dlg, "roleplay": list(rp)}


def write_cluster(name, days):
    p = OUT / f"{name}.json"
    p.write_text(json.dumps({"exportName": f"{name}Zh", "days": days}, ensure_ascii=False, indent=2), encoding="utf-8")
    text = p.read_text(encoding="utf-8")
    text = re.sub(r",(\s*[\]}])", r"\1", text)
    p.write_text(text, encoding="utf-8")
    print(name, len(days), "days ->", p)


# --- ENGINEERING (30) ---
E = []
E.append(blob_day(
    "入职第一天自我介绍",
    [("第一天", "dì yī tiān", "n", "ngày đầu"), ("班次", "bān cì", "n", "ca làm"), ("部门", "bù mén", "n", "bộ phận"), ("参观", "cān guān", "v", "dẫn xem"), ("休息", "xiū xi", "n", "giờ nghỉ")],
    [("您好，我是…，新来的…", "Chào, tôi là … mới", "您好，我是 + 名，新来的 + 职位", "新来的 = nhân viên mới."),
     ("我将在…工作", "Tôi sẽ làm ở …", "我将在 + 班组 + 工作", "将在 = sẽ làm."),
     ("您能告诉我…该问谁吗？", "Hỏi ai?", "您能告诉我 + 事 + 该问谁吗？", "该问谁 = hỏi đúng người."),
     ("很高兴认识您。我很期待…", "Mong được …", "很高兴认识您。我很期待 + 共事", "期待 = mong.")],
    ["您好，我们好像没见过。您是新来的吗？", "是的。您好，我是小鸿，新来的{job}。今天是我的第一天。", "欢迎。您上哪个班次？", "我将在您的早班团队工作。", "我们部门有十二个人。有问题吗？", "有。您能告诉我安全规章该问谁吗？", "问我或阿梅。休息后我可以带您参观。", "谢谢。很高兴认识您。我很期待和大家共事。"],
    ("入职第一天遇见你的{a_person}", "Giới thiệu tên, ca, hỏi người an toàn, dùng đủ 4 mẫu", "您好，没见过您。您是新人吗？"),
))
E.append(blob_day(
    "听从工作指令",
    [("指令", "zhǐ lìng", "n", "chỉ thị"), ("重复", "chóng fù", "v", "nhắc lại"), ("确认", "què rèn", "v", "xác nhận"), ("顺序", "shùn xù", "n", "thứ tự"), ("明白", "míng bái", "v", "hiểu")],
    [("请重复一下…", "Nhắc lại …", "请重复一下 + 任务", "重复一下 = nhắc lại."),
     ("第一步是…", "Bước một …", "第一步是 + 动作", "第一步 mở quy trình."),
     ("然后我…", "Sau đó …", "然后我 + 动词", "然后 = tiếp."),
     ("我这样理解…对吗", "Hiểu đúng không?", "我这样理解 + 内容 + 对吗", "对吗 xác nhận.")],
    ["上午任务是装面板。听我指令。", "请重复一下任务：装十个面板。", "对。还说步骤。", "第一步是检查零件，然后我清洁表面再固定。", "顺序呢？", "顺序是检查、清洁、固定。我明白。我这样理解整个顺序对吗？请确认。", "很好。", "对。我按这个顺序做。"],
    ("上午布置任务的{a_person}", "Nhắc lại chỉ thị, thứ tự và xác nhận, dùng đủ 4 mẫu", "听好指令。重复一遍。"),
))

# To save space in this response, generate remaining engineering days from templates
eng_titles = [
    "谈工具和安全装备", "理解安全规则", "请对方重复一遍", "报告小问题", "复习：入职第一周",
    "给{a_person}简单指令", "把数字和尺寸说清楚", "谈质量检查", "报告质量问题", "警告有人有危险",
    "汇报进度", "复习：质量、安全与进度", "订购零件或材料", "跟进延迟交货", "带{a_person}参观{site}",
    "解释延误原因", "交接班次", "报告事故", "复习：供应商、访客与延误", "说明如何使用{equipment}",
    "报告故障和维修计划", "提出改进建议", "检查期间回答问题", "计划明天的工作", "谈天气和工作条件",
    "复习：故障、维修与建议", "处理延误施工的故障", "期末：完整的工作汇报",
]
# Unique word pools (5 words each) — indices 2..29
eng_word_packs = [
    [("扳手", "bān shǒu", "n", "cờ lê"), ("护目镜", "hù mù jìng", "n", "kính BH"), ("手套", "shǒu tào", "n", "găng"), ("磨损", "mó sǔn", "adj", "mòn"), ("领取", "lǐng qǔ", "v", "nhận")],
    [("规章", "guī zhāng", "n", "quy định"), ("禁止", "jìn zhǐ", "v", "cấm"), ("必须", "bì xū", "v", "phải"), ("消防", "xiāo fáng", "n", "PCCC"), ("出口", "chū kǒu", "n", "lối thoát")],
    [("再说", "zài shuō", "v", "nói lại"), ("慢点", "màn diǎn", "adv", "chậm"), ("噪音", "zào yīn", "n", "ồn"), ("号码", "hào mǎ", "n", "mã"), ("写下来", "xiě xià lái", "phr", "ghi lại")],
    [("渗漏", "shèn lòu", "n", "rò rỉ"), ("异响", "yì xiǎng", "n", "tiếng lạ"), ("轻微", "qīng wēi", "adj", "nhẹ"), ("记录", "jì lù", "v", "ghi"), ("上报", "shàng bào", "v", "báo")],
    [("护具", "hù jù", "n", "đồ BH"), ("巡检", "xún jiǎn", "v", "tuần tra"), ("汇报", "huì bào", "v", "báo cáo"), ("手册", "shǒu cè", "n", "sách HD"), ("工单", "gōng dān", "n", "phiếu việc")],
    [("螺丝", "luó sī", "n", "ốc"), ("拧紧", "nǐn jǐn", "v", "siết"), ("先…再…", "xiān zài", "phr", "trước rồi sau"), ("步骤", "bù zhòu", "n", "bước"), ("提醒", "tí xǐng", "v", "nhắc")],
    [("毫米", "háo mǐ", "n", "mm"), ("厘米", "lí mǐ", "n", "cm"), ("长度", "cháng dù", "n", "chiều dài"), ("核对", "hé duì", "v", "đối chiếu"), ("正确", "zhèng què", "adj", "đúng")],
    [("抽检", "chōu jiǎn", "v", "kiểm ngẫu nhiên"), ("合格", "hé gé", "adj", "đạt"), ("不良", "bù liáng", "adj", "lỗi"), ("标准", "biāo zhǔn", "n", "tiêu chuẩn"), ("样品", "yàng pǐn", "n", "mẫu")],
    [("批次", "pī cì", "n", "lô"), ("隔离", "gé lí", "v", "cách ly"), ("原因", "yuán yīn", "n", "nguyên nhân"), ("返工", "fǎn gōng", "v", "làm lại"), ("拍照", "pāi zhào", "v", "chụp ảnh")],
    [("危险", "wēi xiǎn", "n", "nguy hiểm"), ("远离", "yuǎn lí", "v", "tránh xa"), ("警示", "jǐng shì", "n", "cảnh báo"), ("立即", "lì jí", "adv", "ngay"), ("停机", "tíng jī", "v", "dừng máy")],
    [("进度", "jìn dù", "n", "tiến độ"), ("完成", "wán chéng", "v", "hoàn thành"), ("延误", "yán wù", "v", "trễ"), ("预计", "yù jì", "v", "dự kiến"), ("今晚", "jīn wǎn", "n", "tối nay")],
    [("质量", "zhì liàng", "n", "chất lượng"), ("安全", "ān quán", "n", "an toàn"), ("总结", "zǒng jié", "v", "tóm tắt"), ("改进", "gǎi jìn", "v", "cải thiện"), ("例行", "lì xíng", "adj", "định kỳ")],
    [("订购", "dìng gòu", "v", "đặt hàng"), ("数量", "shù liàng", "n", "số lượng"), ("到货", "dào huò", "n", "hàng đến"), ("库存", "kù cún", "n", "tồn kho"), ("紧急", "jǐn jí", "adj", "khẩn")],
    [("供应商", "gōng yìng shāng", "n", "NCC"), ("催货", "cuī huò", "v", "đòi hàng"), ("承诺", "chéng nuò", "v", "hứa"), ("追踪", "zhuī zōng", "v", "theo dõi"), ("延迟", "yán chí", "v", "chậm")],
    [("厂区", "chǎng qū", "n", "khu xưởng"), ("仓库", "cāng kù", "n", "kho"), ("禁区", "jìn qū", "n", "vùng cấm"), ("登记", "dēng jì", "v", "đăng ký"), ("陪同", "péi tóng", "v", "đi cùng")],
    [("堵车", "dǔ chē", "v", "kẹt xe"), ("物流", "wù liú", "n", "logistics"), ("抱歉", "bào qiàn", "v", "xin lỗi"), ("补救", "bǎo jiù", "v", "khắc phục"), ("新计划", "xīn jì huà", "n", "kế mới")],
    [("交班", "jiāo bān", "v", "giao ca"), ("遗留", "yí liú", "v", "để lại"), ("注意事项", "zhù yì shì xiàng", "n", "lưu ý"), ("签收", "qiān shōu", "v", "ký nhận"), ("日志", "rì zhì", "n", "nhật ký")],
    [("事故", "shì gù", "n", "tai nạn"), ("受伤", "shòu shāng", "v", "bị thương"), ("救护", "jiù hù", "n", "sơ cứu"), ("封锁", "fēng suǒ", "v", "phong tỏa"), ("报告", "bào gào", "v", "báo cáo")],
    [("访客", "fǎng kè", "n", "khách thăm"), ("迟滞", "chí zhì", "v", "chậm trễ"), ("协调", "xié tiáo", "v", "phối hợp"), ("物料", "wù liào", "n", "vật tư"), ("复盘", "fù pán", "v", "rút kinh nghiệm")],
    [("开关", "kāi guān", "n", "công tắc"), ("按钮", "àn niǔ", "n", "nút"), ("警告", "jǐng gào", "n", "cảnh báo"), ("关停", "guān tíng", "v", "tắt máy"), ("示范", "shì fàn", "v", "demo")],
    [("故障", "gù zhàng", "n", "sự cố"), ("维修", "wéi xiū", "v", "sửa"), ("估计", "gū jì", "v", "ước tính"), ("备件", "bèi jiàn", "n", "linh kiện"), ("恢复", "huī fù", "v", "phục hồi")],
    [("建议", "jiàn yì", "n", "đề xuất"), ("效率", "xiào lǜ", "n", "hiệu suất"), ("试点", "shì diǎn", "v", "thí điểm"), ("采纳", "cǎi nà", "v", "chấp nhận"), ("反馈", "fǎn kuì", "n", "phản hồi")],
    [("检查", "jiǎn chá", "v", "kiểm tra"), ("依据", "yī jù", "n", "căn cứ"), ("文件", "wén jiàn", "n", "tài liệu"), ("签字", "qiān zì", "v", "ký"), ("合规", "hé guī", "adj", "tuân thủ")],
    [("明天", "míng tiān", "n", "ngày mai"), ("安排", "ān pái", "v", "sắp xếp"), ("人力", "rén lì", "n", "nhân lực"), ("优先", "yōu xiān", "v", "ưu tiên"), ("核实", "hé shí", "v", "xác nhận")],
    [("天气", "tiān qì", "n", "thời tiết"), ("高温", "gāo wēn", "n", "nóng"), ("防暑", "fáng shǔ", "v", "chống nóng"), ("工间", "gōng jiān", "n", "giờ nghỉ"), ("补水", "bǔ shuǐ", "v", "uống nước")],
    [("断电", "duàn diàn", "v", "mất điện"), ("抢修", "qiǎng xiū", "v", "sửa gấp"), ("经验", "jīng yàn", "n", "kinh nghiệm"), ("预防", "yù fáng", "v", "phòng ngừa"), ("台账", "tái zhàng", "n", "sổ ghi")],
    [("停产", "tíng chǎn", "v", "ngừng SX"), ("加班", "jiā bān", "v", "tăng ca"), ("赶工", "gǎn gōng", "v", "làm gấp"), ("分派", "fēn pài", "v", "phân công"), ("支撑", "zhī chēng", "v", "hỗ trợ")],
    [("汇总", "huì zǒng", "v", "tổng hợp"), ("数据", "shù jù", "n", "số liệu"), ("结论", "jié lùn", "n", "kết luận"), ("下周", "xià zhōu", "n", "tuần sau"), ("跟进", "gēn jìn", "v", "theo dõi")],
]


def std_dialogue(title: str, wp) -> list[str]:
    ws = [t[0] for t in wp]
    return [
        f"你好，今天谈{title[:8]}。",
        f"关于{ws[0]}，我会先{ws[1]}并写进记录。",
        "然后呢？",
        f"请先完成{ws[2]}，核对{ws[3]}数据。",
        "明白。",
        f"然后我处理{ws[3]}，更新{ws[4]}。",
        "可以了吗？",
        f"这样安排{ws[4]}可以吗？",
    ]


def std_frames():
    return [
        ("关于…，我会…", "Về …", "关于 + 主题，我会 + 动作", "Mở chủ đề."),
        ("请先…", "Trước …", "请先 + 动词", "Làm trước."),
        ("然后我…", "Sau đó …", "然后我 + 动词", "Bước tiếp."),
        ("这样…可以吗？", "… OK?", "这样 + 做法 + 可以吗？", "Xác nhận."),
    ]


for idx, title in enumerate(eng_titles):
    wp = eng_word_packs[idx]
    d = blob_day(title, wp, std_frames(), std_dialogue(title, wp), (f"工位上的{{a_person}}", f"Trao đổi {title}, dùng đủ 4 mẫu", f"请说明：{title}。"))
    E.append(d)

write_cluster("engineering", E)

# --- LOGISTICS (30) ---
L = []
log_titles = [
    "向新{person}自我介绍", "询问货运细节", "更新{ cargo}进度".replace(" ", ""), "把数字和代码说清楚", "询问运费报价",
    "索要缺失单证", "复习：从询价到新货", "向{a_person}说明延误", "解释延误原因", "电话确认订舱",
    "谈清关", "安排提货时间", "仓库验货", "复习：延误、订舱与清关", "处理货损投诉",
    "谈更优惠运价", "催促迟回复", "说明谁付什么费用", "接跟踪电话", "与团队排车",
    "复习：投诉、运价与条款", "向{person}汇报周发货", "更正单证错误", "谈费用与付款", "处理紧急请求",
    "催供应商备妥日期", "与{a_person}闲聊", "复习：单证、付款与急单", "处理海关扣货", "期末：从报价到交付",
]
# fix typo
log_titles[2] = "更新{cargo}进度"
log_word_packs = [
    [("负责", "fù zé", "v", "phụ trách"), ("路线", "lù xiàn", "n", "tuyến"), ("联络", "lián luò", "v", "liên hệ"), ("总部", "zǒng bù", "n", "trụ sở"), ("名片", "míng piàn", "n", "danh thiếp")],
    [("柜型", "guì xíng", "n", "loại cont"), ("毛重", "máo zhòng", "n", "trọng tải"), ("目的地", "mù dì dì", "n", "điểm đến"), ("熏蒸", "xūn zhēng", "v", "hun trùng"), ("旺季", "wàng jì", "n", "mùa cao điểm")],
    [("提单", "tí dān", "n", "vận đơn"), ("在途", "zài tú", "phr", "đang vận chuyển"), ("到港", "dào gǎng", "v", "cập cảng"), ("更新", "gēng xīn", "v", "cập nhật"), ("预计", "yù jì", "v", "dự kiến")],
    [("重读", "chóng dú", "v", "đọc lại"), ("箱号", "xiāng hào", "n", "số cont"), ("核对", "hé duì", "v", "đối chiếu"), ("清楚", "qīng chu", "adj", "rõ"), ("邮件", "yóu jiàn", "n", "email")],
    [("报价", "bào jià", "n", "báo giá"), ("运费", "yùn fèi", "n", "cước"), ("条款", "tiáo kuǎn", "n", "điều khoản"), ("有效期", "yǒu xiào qī", "n", "hiệu lực"), ("含", "hán", "v", "bao gồm")],
    [("单证", "dān zhèng", "n", "chứng từ"), ("缺", "quē", "v", "thiếu"), ("补发", "bǔ fā", "v", "gửi bổ sung"), ("产地证", "chǎn dì zhèng", "n", "C/O"), ("发票", "fā piào", "n", "hóa đơn")],
    [("询价", "xún jià", "v", "hỏi giá"), ("核对", "hé duì", "v", "đối chiếu"), ("流程", "liú chéng", "n", "quy trình"), ("复盘", "fù pán", "v", "ôn lại"), ("交接", "jiāo jiē", "v", "bàn giao")],
    [("抱歉", "bào qiàn", "v", "xin lỗi"), ("延误", "yán wù", "v", "trễ"), ("通知", "tōng zhī", "v", "thông báo"), ("新船期", "xīn chuán qī", "n", "chuyến mới"), ("理解", "lǐ jiě", "v", "thông cảm")],
    [("原因", "yuán yīn", "n", "lý do"), ("塞港", "sāi gǎng", "n", "cảng tắc"), ("转运", "zhuǎn yùn", "v", "trung chuyển"), ("因此", "yīn cǐ", "conj", "vì vậy"), ("方案", "fāng àn", "n", "phương án")],
    [("订舱", "dìng cāng", "v", "book chỗ"), ("截关", "jié guān", "n", "hạn cắt"), ("确认", "què rèn", "v", "xác nhận"), ("航线", "háng xiàn", "n", "hàng"), ("备注", "bèi zhù", "n", "ghi chú")],
    [("清关", "qīng guān", "v", "thông quan"), ("报关", "bào guān", "v", "khai báo"), ("关税", "guān shuì", "n", "thuế"), ("代理", "dài lǐ", "n", "đại lý"), ("放行", "fàng xíng", "v", "thông quan xong")],
    [("提货", "tí huò", "v", "lấy hàng"), ("车队", "chē duì", "n", "đội xe"), ("时段", "shí duàn", "n", "khung giờ"), ("预约", "yù yuē", "v", "hẹn"), ("仓库", "cāng kù", "n", "kho")],
    [("破损", "pò sǔn", "n", "hư hỏng"), ("清点", "qīng diǎn", "v", "kiểm đếm"), ("签收", "qiān shōu", "v", "ký nhận"), ("差异", "chā yì", "n", "chênh lệch"), ("拍照", "pāi zhào", "v", "chụp ảnh")],
    [("订舱", "dìng cāng", "v", "đặt chỗ"), ("滞港", "zhì gǎng", "v", "ở cảng lâu"), ("协调", "xié tiáo", "v", "phối hợp"), ("总结", "zǒng jié", "v", "tổng kết"), ("教训", "jiào xun", "n", "bài học")],
    [("索赔", "suǒ péi", "v", "đòi bồi thường"), ("保险", "bǎo xiǎn", "n", "bảo hiểm"), ("证据", "zhèng jù", "n", "bằng chứng"), ("处理", "chǔ lǐ", "v", "xử lý"), ("满意", "mǎn yì", "adj", "hài lòng")],
    [("运价", "yùn jià", "n", "giá cước"), ("议价", "yì jià", "v", "thương lượng"), ("长期", "cháng qī", "adj", "dài hạn"), ("合作", "hé zuò", "v", "hợp tác"), ("让步", "ràng bù", "v", "nhượng bộ")],
    [("催促", "cuī cù", "v", "thúc giục"), ("回复", "huí fù", "v", "trả lời"), ("已读", "yǐ dú", "phr", "đã đọc"), ("跟进", "gēn jìn", "v", "theo dõi"), ("截止", "jié zhǐ", "n", "hạn")],
    [("预付", "yù fù", "v", "trả trước"), ("到付", "dào fù", "v", "trả khi nhận"), ("分摊", "fēn tān", "v", "chia phí"), ("买方", "mǎi fāng", "n", "bên mua"), ("卖方", "mài fāng", "n", "bên bán")],
    [("跟踪", "gēn zōng", "v", "theo dõi"), ("单号", "dān hào", "n", "mã vận đơn"), ("查询", "chá xún", "v", "tra cứu"), ("最新", "zuì xīn", "adj", "mới nhất"), ("位置", "wèi zhì", "n", "vị trí")],
    [("排车", "pái chē", "v", "xếp xe"), ("装柜", "zhuāng guì", "v", "đóng cont"), ("优先级", "yōu xiān jí", "n", "ưu tiên"), ("趟", "tàng", "n", "chuyến"), ("协调", "xié tiáo", "v", "phối hợp")],
    [("条款", "tiáo kuǎn", "n", "điều khoản"), ("争议", "zhēng yì", "n", "tranh chấp"), ("折中", "zhé zhōng", "v", "thỏa hiệp"), ("书面", "shū miàn", "adj", "bằng văn bản"), ("签署", "qiān shǔ", "v", "ký")],
    [("周报", "zhōu bào", "n", "báo cáo tuần"), ("柜量", "guì liàng", "n", "số cont"), ("同比", "tóng bǐ", "adv", "so cùng kỳ"), ("异常", "yì cháng", "adj", "bất thường"), ("汇报", "huì bào", "v", "báo cáo")],
    [("更正", "gēng zhèng", "v", "sửa"), ("抬头", "tái tóu", "n", "tên công ty"), ("金额", "jīn é", "n", "số tiền"), ("改单", "gǎi dān", "v", "sửa chứng từ"), ("确认", "què rèn", "v", "xác nhận")],
    [("费用", "fèi yòng", "n", "phí"), ("账期", "zhàng qī", "n", "kỳ thanh toán"), ("到账", "dào zhàng", "v", "tiền về"), ("催款", "cuī kuǎn", "v", "đòi tiền"), ("开票", "kāi piào", "v", "xuất hóa đơn")],
    [("加急", "jiā jí", "v", "làm gấp"), ("舱位", "cāng wèi", "n", "slot tàu"), ("插队", "chā duì", "v", "chen hàng"), ("尽力", "jìn lì", "v", "cố gắng"), ("承诺", "chéng nuò", "v", "hứa")],
    [("备货", "bèi huò", "v", "chuẩn bị hàng"), ("就绪", "jiù xù", "adj", "sẵn sàng"), ("出厂", "chū chǎng", "v", "xuất xưởng"), ("催促", "cuī cù", "v", "đòi"), ("日期", "rì qī", "n", "ngày")],
    [("行业", "háng yè", "n", "ngành"), ("展会", "zhǎn huì", "n", "triển lãm"), ("交换", "jiāo huàn", "v", "trao đổi"), ("经验", "jīng yàn", "n", "kinh nghiệm"), ("保持", "bǎo chí", "v", "giữ liên lạc")],
    [("付款", "fù kuǎn", "v", "thanh toán"), ("急件", "jí jiàn", "n", "hàng gấp"), ("流程", "liú chéng", "n", "quy trình"), ("复核", "fù hé", "v", "kiểm lại"), ("归档", "guī dàng", "v", "lưu hồ sơ")],
    [("扣货", "kòu huò", "v", "giữ hàng"), ("海关", "hǎi guān", "n", "hải quan"), ("检验", "jiǎn yàn", "v", "kiểm tra"), ("补充", "bǔ chōng", "v", "bổ sung"), ("放行", "fàng xíng", "v", "thả hàng")],
    [("交付", "jiāo fù", "v", "bàn giao"), ("签收", "qiān shōu", "v", "ký nhận"), ("闭环", "bì huán", "v", "khép vòng"), ("复盘", "fù pán", "v", "ôn"), ("全程", "quán chéng", "n", "toàn trình")],
]

for idx, title in enumerate(log_titles):
    wp = log_word_packs[idx]
    clean = title.replace("{person}", "客户").replace("{cargo}", "货物")
    dlg = std_dialogue(clean, wp)
    if idx == 2:
        ws = [t[0] for t in wp]
        dlg[1] = f"关于{{cargo}}，我会先{ws[0]}并核对{ws[1]}。"
        dlg[5] = f"然后我处理{ws[2]}，更新{ws[3]}和{ws[4]}。"
    if idx == 0:
        ws = [t[0] for t in wp]
        dlg = [
            "早上好，我是凯文，来自蓝海贸易。很高兴认识您。",
            f"您好，我是小兰，来自越转运。我{ws[0]}日本韩国航线。",
            "您在越转运做什么？",
            f"我是{{a_job}}。我还负责路线和{ws[1]}。",
            "谁日常跟进我们账户？",
            f"关于客户，我会是您的联络人，这是{ws[4]}。",
            "您在哪办公？",
            f"我总部在七区。请随时{ws[2]}我。",
        ]
        frames = [
            ("您好，我是…，来自…", "Chào …", "您好，我是 + 名，来自 + 公司", "Giới thiệu."),
            ("我负责…", "Phụ trách …", "我负责 + 范围", "负责."),
            ("我会是您的联络人…", "Đầu mối …", "我会是您的联络人 + 关于", "联络."),
            ("请随时…", "Cứ …", "请随时 + 动词 + 我", "Mời liên hệ."),
        ]
    else:
        frames = std_frames()
    L.append(blob_day(title, wp, frames, dlg, (f"物流场景中的{{a_person}}", f"Trao đổi {title}, dùng đủ 4 mẫu", f"用中文处理：{title}。")))

write_cluster("logistics", L)

# --- HOSPITALITY (30) ---
H = []
hosp_titles = [
    "欢迎{a_person}", "接收简单请求", "指路", "用礼貌服务用语", "把价格和时间说清楚",
    "推荐热门选择", "复习：迎接、帮助与推荐", "核对{person}预订", "说明包含什么", "礼貌拒绝并提供选项",
    "询问特殊需求", "收款并道别", "交接班给{a_person}", "复习：预订、需求与选项", "倾听投诉",
    "道歉并解决问题", "说明短暂延误", "慢说并确认听懂", "建议升级服务", "向{person}汇报问题",
    "复习：投诉与延误", "与{a_person}闲聊", "推荐附近地点", "协助寻找遗失物", "照顾感到不适的{a_person}",
    "征求反馈", "确认团体预订", "复习：聊天、建议与关怀", "安抚非常生气的{person}", "期末：从迎接到道别",
]
hosp_word_packs = [
    [("光临", "guāng lín", "phr", "đón khách"), ("入座", "rù zuò", "v", "mời ngồi"), ("行李", "xíng li", "n", "hành lý"), ("初次", "chū cì", "adv", "lần đầu"), ("口渴", "kǒu kě", "adj", "khát")],
    [("麻烦", "má fan", "v", "làm phiền"), ("毛巾", "máo jīn", "n", "khăn"), ("尽快", "jǐn kuài", "adv", "sớm"), ("送到", "sòng dào", "v", "gửi đến"), ("满意", "mǎn yì", "adj", "hài lòng")],
    [("电梯", "diàn tì", "n", "thang máy"), ("前台", "qián tái", "n", "lễ tân"), ("右转", "yòu zhuǎn", "v", "rẽ phải"), ("走廊", "zǒu láng", "n", "hành lang"), ("直达", "zhí dá", "v", "đi thẳng")],
    [("请问", "qǐng wèn", "phr", "xin hỏi"), ("荣幸", "róng xìng", "n", "hân hạnh"), ("稍后", "shāo hòu", "adv", "lát nữa"), ("效劳", "xiào láo", "v", "phục vụ"), ("客气", "kè qì", "adj", "lịch sự")],
    [("价格", "jià gé", "n", "giá"), ("含早", "hán zǎo", "phr", "bao sáng"), ("每晚", "měi wǎn", "n", "mỗi đêm"), ("折扣", "zhé kòu", "n", "giảm giá"), ("结账", "jié zhàng", "v", "thanh toán")],
    [("推荐", "tuī jiàn", "v", "gợi ý"), ("招牌", "zhāo pái", "n", "đặc sản"), ("人气", "rén qì", "n", "đông khách"), ("口味", "kǒu wèi", "n", "khẩu vị"), ("辣", "là", "adj", "cay")],
    [("预订", "yù dìng", "v", "đặt trước"), ("迎宾", "yíng bīn", "v", "đón"), ("引导", "yǐn dǎo", "v", "dẫn"), ("体验", "tǐ yàn", "n", "trải nghiệm"), ("总结", "zǒng jié", "v", "ôn")],
    [("预订号", "yù dìng hào", "n", "mã đặt"), ("护照", "hù zhào", "n", "hộ chiếu"), ("双人", "shuāng rén", "n", "đôi"), ("入住", "rù zhù", "v", "check-in"), ("押金", "yā jīn", "n", "cọc")],
    [("包含", "bāo hán", "v", "bao gồm"), ("不含", "bù hán", "v", "không gồm"), ("WiFi", "wài fāi", "n", "wifi"), ("健身", "jiàn shēn", "n", "gym"), ("说明", "shuō míng", "v", "giải thích")],
    [("抱歉", "bào qiàn", "v", "xin lỗi"), ("满房", "mǎn fáng", "adj", "hết phòng"), ("替代", "tì dài", "n", "thay thế"), ("升级", "shēng jí", "v", "nâng hạng"), ("安排", "ān pái", "v", "sắp xếp")],
    [("过敏", "guò mǐn", "n", "dị ứng"), ("无障碍", "wú zhàng ài", "adj", "hỗ trợ"), ("婴儿床", "yīng ér chuáng", "n", "cũi"), ("备注", "bèi zhù", "n", "ghi chú"), ("特殊", "tè shū", "adj", "đặc biệt")],
    [("账单", "zhàng dān", "n", "hóa đơn"), ("现金", "xiàn jīn", "n", "tiền mặt"), ("刷卡", "shuā kǎ", "v", "quẹt thẻ"), ("找零", "zhǎo líng", "n", "tiền thừa"), ("慢走", "màn zǒu", "phr", "tạm biệt")],
    [("交班", "jiāo bān", "v", "giao ca"), ("留言", "liú yán", "v", "nhắn"), ("VIP", "wēi ài pī", "n", "VIP"), ("待办", "dài bàn", "n", "việc chờ"), ("重点", "zhòng diǎn", "n", "ưu tiên")],
    [("选项", "xuǎn xiàng", "n", "lựa chọn"), ("需求", "xū qiú", "n", "nhu cầu"), ("确认", "què rèn", "v", "xác nhận"), ("跟进", "gēn jìn", "v", "theo dõi"), ("复盘", "fù pán", "v", "ôn")],
    [("投诉", "tóu sù", "v", "phàn nàn"), ("倾听", "qīng tīng", "v", "lắng nghe"), ("记录", "jì lù", "v", "ghi"), ("情绪", "qíng xù", "n", "cảm xúc"), ("冷静", "lěng jìng", "adj", "bình tĩnh")],
    [("失误", "shī wù", "n", "sai sót"), ("补偿", "bǔ cháng", "v", "đền bù"), ("更换", "gēng huàn", "v", "đổi"), ("立刻", "lì kè", "adv", "ngay"), ("致歉", "zhì qiàn", "v", "xin lỗi")],
    [("延误", "yán wù", "v", "trễ"), ("预计", "yù jì", "v", "dự kiến"), ("等候", "děng hòu", "v", "chờ"), ("茶水", "chá shuǐ", "n", "nước trà"), ("理解", "lǐ jiě", "v", "thông cảm")],
    [("慢慢", "màn màn", "adv", "chậm"), ("听懂", "tīng dǒng", "v", "hiểu"), ("重复", "chóng fù", "v", "lặp lại"), ("简单", "jiǎn dān", "adj", "đơn giản"), ("确认", "què rèn", "v", "xác nhận")],
    [("套房", "tào fáng", "n", "suite"), ("海景", "hǎi jǐng", "n", "view biển"), ("差价", "chā jià", "n", "chênh giá"), ("体验", "tǐ yàn", "n", "trải nghiệm"), ("值得", "zhí dé", "v", "đáng")],
    [("报修", "bào xiū", "v", "báo sửa"), ("工程部", "gōng chéng bù", "n", "kỹ thuật"), ("安全", "ān quán", "n", "an toàn"), ("马上", "mǎ shàng", "adv", "lập tức"), ("跟进", "gēn jìn", "v", "theo dõi")],
    [("总结", "zǒng jié", "v", "tổng kết"), ("歉意", "qiàn yì", "n", "lỗi"), ("改进", "gǎi jìn", "v", "cải thiện"), ("承诺", "chéng nuò", "v", "hứa"), ("再次", "zài cì", "adv", "lần nữa")],
    [("闲聊", "xián liáo", "v", "tán gẫu"), ("旅行", "lǚ xíng", "n", "du lịch"), ("家乡", "jiā xiāng", "n", "quê"), ("夸奖", "kuā jiǎng", "v", "khen"), ("话题", "huà tí", "n", "chủ đề")],
    [("附近", "fù jìn", "adj", "gần"), ("景点", "jǐng diǎn", "n", "điểm"), ("小吃", "xiǎo chī", "n", "ẩm thực"), ("步行", "bù xíng", "v", "đi bộ"), ("地图", "dì tú", "n", "bản đồ")],
]
hosp_word_packs += [
    [("遗失", "yí shī", "v", "mất"), ("寄存", "jì cún", "v", "gửi"), ("监控", "jiān kòng", "n", "camera"), ("寻找", "xún zhǎo", "v", "tìm"), ("联系", "lián xì", "v", "liên hệ")],
    [("不适", "bù shì", "adj", "không khỏe"), ("急救", "jí jiù", "n", "sơ cứu"), ("躺下", "tǎng xià", "v", "nằm"), ("医生", "yī shēng", "n", "bác sĩ"), ("体温", "tǐ wēn", "n", "nhiệt độ")],
    [("反馈", "fǎn kuì", "n", "góp ý"), ("评分", "píng fēn", "v", "chấm điểm"), ("改进", "gǎi jìn", "v", "cải thiện"), ("感谢", "gǎn xiè", "v", "cảm ơn"), ("填写", "tián xiě", "v", "điền")],
    [("团体", "tuán tǐ", "n", "đoàn"), ("名单", "míng dān", "n", "danh sách"), ("房表", "fáng biǎo", "n", "rooming"), ("用餐", "yòng cān", "v", "ăn"), ("确认", "què rèn", "v", "xác nhận")],
    [("关怀", "guān huái", "v", "quan tâm"), ("建议", "jiàn yì", "n", "gợi ý"), ("提醒", "tí xǐng", "v", "nhắc"), ("贴心", "tiē xīn", "adj", "chu đáo"), ("回访", "huí fǎng", "v", "gọi lại")],
    [("怒气", "nù qì", "n", "tức giận"), ("安抚", "ān fǔ", "v", "xoa dịu"), ("主管", "zhǔ guǎn", "n", "quản lý"), ("权限", "quán xiàn", "n", "thẩm quyền"), ("解决", "jiě jué", "v", "giải quyết")],
    [("全流程", "quán liú chéng", "n", "toàn trình"), ("道别", "dào bié", "v", "tạm biệt"), ("满意", "mǎn yì", "adj", "hài lòng"), ("欢迎", "huān yíng", "v", "chào đón"), ("再次", "zài cì", "adv", "lần nữa")],
]

for idx, title in enumerate(hosp_titles):
    wp = hosp_word_packs[idx]
    w0 = wp[0][0]
    place = "{place}" if idx < 12 else ""
    dlg = [
        f"您好，欢迎来到{place or '酒店'}。",
        f"关于您的请求，我先安排{w0}相关服务。",
        "谢谢。",
        f"请先在前台登记{wp[1][0]}。",
        "好的。",
        f"然后我为您{wp[2][0]}。",
        "还有吗？",
        f"这样为您{wp[3][0]}可以吗？",
    ]
    if idx == 0:
        ws = [t[0] for t in wp]
        dlg = [
            "请问这儿对吗？",
            f"是的。早上好，欢迎光临{{place}}！请进。",
            "谢谢。这是我初次来，有点口渴。",
            f"请进。我叫小兰。今天需要什么？先帮您拿行李，再安排{ws[0]}。",
            "想了解信息。行李很重。",
            f"需要我帮您拿行李吗？待会请您入座休息。",
            "好的，谢谢。",
            f"请坐，我马上送水来，您慢慢看{ws[4]}信息。",
        ]
        frames = [
            ("早上好，欢迎光临…！", "Chào mừng", "早上好，欢迎光临 + 地点", "欢迎光临."),
            ("我叫…。今天需要什么？", "Tôi là …", "我叫 + 名。今天需要什么？", "问需求."),
            ("需要我帮您…吗？", "Giúp …", "需要我帮您 + 事 + 吗？", "主动帮忙."),
            ("请坐，我马上…", "Mời ngồi", "请坐，我马上 + 动词", "请坐 chờ."),
        ]
    else:
        dlg = std_dialogue(title, wp)
        frames = std_frames()
    H.append(blob_day(title, wp, frames, dlg, (f"服务场景中的{{a_person}}", f"Xử lý {title}, dùng đủ 4 mẫu", "您好，需要帮助吗？")))

write_cluster("hospitality", H)
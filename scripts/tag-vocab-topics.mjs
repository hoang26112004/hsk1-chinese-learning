/**
 * Assign one primary study topic to each Chinese and English vocabulary item.
 * Output: js/vocab-topics.js
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { EN_TOPIC_OVERRIDES, ZH_TOPIC_OVERRIDES } from "./topic-overrides.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadGlobal(file, name) {
  const context = { console };
  vm.createContext(context);
  vm.runInContext(`${fs.readFileSync(path.join(root, file), "utf8")}\nthis.${name} = ${name};`, context);
  return context[name];
}

function parseCsv(file) {
  const text = fs.readFileSync(path.join(root, file), "utf8").replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/).filter(Boolean);
  const header = lines[0].split(",");
  return lines.slice(1).map(line => {
    const cols = line.split(",");
    const row = {};
    header.forEach((key, i) => {
      row[key] = cols[i] || "";
    });
    return row;
  });
}

const TOPICS = [
  "greetings", "people", "family", "numbers", "time", "food", "home", "school",
  "work", "shopping", "travel", "nature", "health", "emotion", "hobby", "describe",
  "verbs", "function", "tourism", "tech", "society", "business", "science",
  "culture", "abstract", "other"
];

const HSK1_MANUAL = {
  1: "emotion", 2: "numbers", 3: "family", 4: "function", 5: "time", 6: "numbers",
  7: "numbers", 8: "food", 9: "home", 10: "numbers", 11: "travel", 12: "health",
  13: "function", 14: "greetings", 15: "function", 16: "food", 17: "food", 18: "hobby",
  19: "shopping", 20: "travel", 21: "food", 22: "travel", 23: "home", 24: "tech",
  25: "describe", 26: "people", 27: "school", 28: "school", 29: "travel", 30: "function",
  31: "numbers", 32: "family", 33: "time", 34: "shopping", 35: "tech", 36: "tech",
  37: "hobby", 38: "hobby", 39: "hobby", 40: "home", 41: "function", 42: "school",
  43: "school", 44: "function", 45: "greetings", 46: "describe", 47: "numbers",
  48: "family", 49: "numbers", 50: "food", 51: "food", 52: "home", 53: "function",
  54: "travel", 55: "time", 56: "time", 57: "emotion", 58: "hobby", 59: "family",
  60: "numbers", 61: "verbs", 62: "work", 63: "work", 64: "nature", 65: "shopping",
  66: "travel", 67: "function", 68: "family", 69: "school", 70: "school", 71: "describe",
  72: "food", 73: "describe", 74: "describe", 75: "hobby", 76: "time", 77: "food",
  78: "function", 79: "function", 80: "travel", 81: "travel", 82: "verbs", 83: "travel",
  84: "food", 85: "numbers", 86: "family", 87: "family", 88: "verbs", 89: "numbers",
  90: "food", 91: "greetings", 92: "family", 93: "time", 94: "time", 95: "numbers",
  96: "verbs", 97: "verbs", 98: "travel", 99: "verbs", 100: "health", 101: "verbs",
  102: "verbs", 103: "school", 104: "health", 105: "numbers", 106: "travel", 107: "school",
  108: "function", 109: "nature", 110: "travel", 111: "numbers", 112: "numbers",
  113: "numbers", 114: "family", 115: "function", 116: "shopping", 117: "shopping",
  118: "emotion", 119: "nature", 120: "greetings", 121: "greetings", 122: "function",
  123: "family", 124: "function", 125: "food", 126: "food", 127: "food", 128: "time",
  129: "time", 130: "greetings", 131: "function", 132: "function", 133: "travel",
  134: "travel", 135: "function", 136: "function", 137: "travel", 138: "function",
  139: "travel", 140: "travel", 141: "function", 142: "people", 143: "family",
  144: "function", 145: "verbs", 146: "people", 147: "greetings", 148: "people",
  149: "time", 150: "people", 151: "food", 152: "people", 153: "family", 154: "family",
  155: "people", 156: "family", 157: "shopping", 158: "describe", 159: "food",
  160: "numbers", 161: "time", 162: "numbers", 163: "travel", 164: "shopping",
  165: "greetings", 166: "greetings", 167: "travel", 168: "time", 169: "nature",
  170: "people", 171: "greetings", 172: "time", 173: "numbers", 174: "shopping",
  175: "travel", 176: "work", 177: "school", 178: "time", 179: "school", 180: "describe",
  181: "people", 182: "function", 183: "health", 184: "numbers", 185: "time",
  186: "time", 187: "other", 188: "function", 189: "tech", 190: "school", 191: "school",
  192: "food", 193: "food", 194: "time", 195: "time", 196: "verbs", 197: "verbs",
  198: "numbers", 199: "time", 200: "people", 201: "people", 202: "people",
  203: "people", 204: "people", 205: "people", 206: "function", 207: "time",
  208: "nature", 209: "verbs", 210: "verbs", 211: "school", 212: "travel",
  213: "travel", 214: "hobby", 215: "time", 216: "food", 217: "time", 218: "greetings",
  219: "verbs", 220: "school", 221: "people", 222: "people", 223: "numbers",
  224: "food", 225: "emotion", 226: "travel", 227: "nature", 228: "work", 229: "school",
  230: "time", 231: "people", 232: "time", 233: "verbs", 234: "describe", 235: "family",
  236: "time", 237: "school", 238: "school", 239: "numbers", 240: "school",
  241: "greetings", 242: "describe", 243: "time", 244: "time", 245: "time",
  246: "time", 247: "school", 248: "school", 249: "school", 250: "school",
  251: "nature", 252: "verbs", 253: "function", 254: "numbers", 255: "home",
  256: "health", 257: "health", 258: "numbers", 259: "numbers", 260: "home",
  261: "numbers", 262: "numbers", 263: "function", 264: "function", 265: "function",
  266: "function", 267: "nature", 268: "shopping", 269: "time", 270: "function",
  271: "function", 272: "greetings", 273: "time", 274: "food", 275: "time",
  276: "function", 277: "function", 278: "verbs", 279: "function", 280: "travel",
  281: "function", 282: "travel", 283: "travel", 284: "function", 285: "function",
  286: "function", 287: "numbers", 288: "verbs", 289: "travel", 290: "school",
  291: "time", 292: "school", 293: "school", 294: "home", 295: "home", 296: "school",
  297: "time", 298: "travel", 299: "verbs", 300: "food"
};

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean);
}

const ZH_EXACT = {
  greetings: words("你好 您好 谢谢 感谢 不客气 对不起 抱歉 没关系 没事 再见 请问 请 喂 欢迎 介绍 认识 名字 贵姓 打扰 劳驾 恭喜 祝贺 晚安 早上好 不好意思 名"),
  people: words("我 你 您 他 她 它 我们 你们 他们 她们 它们 大家 人 谁 自己 别人 男人 女人 男 女 先生 女士 小姐 大人 青年 少年 儿童 咱们 各位 本人 男孩儿 女孩儿 男孩 女孩 人们 人口"),
  family: words("爸爸 妈妈 父亲 母亲 哥哥 姐姐 弟弟 妹妹 儿子 女儿 孩子 家人 家 朋友 男朋友 女朋友 爷爷 奶奶 外公 外婆 叔叔 阿姨 舅舅 姑姑 丈夫 妻子 爱人 亲戚 邻居 小朋友 父母 兄弟 姐妹 夫妻 对象 姥姥 姥爷 孙子 孙女"),
  numbers: words("一 二 两 三 四 五 六 七 八 九 十 百 千 万 零 半 一半 多少 几 第 个 本 件 只 块 些 一点儿 一些 次 遍 双 条 张 把 位 层 倍 多数 少数 全部 部分 许多 大量 大约 左右"),
  time: words("今天 明天 昨天 今年 明年 去年 年 月 日 号 星期 星期天 星期日 点 分 分钟 小时 早上 上午 中午 下午 晚上 白天 现在 时候 时间 岁 刚才 马上 已经 以前 以后 后来 周末 平时 最近 将来 过去 春 夏 秋 冬 季节 春节 半夜 傍晚 及时 按时 从来 永远 暂时 从小 经常 快要 生日 手表 一会儿 忽然 突然 终于 平时 日常"),
  food: words("吃 喝 菜 茶 饭 米饭 面包 面条 面条儿 包子 饺子 鸡蛋 牛奶 水 水果 苹果 好吃 早饭 午饭 晚饭 做饭 饭店 饭馆 餐厅 菜单 饿 饱 渴 糖 盐 油 肉 鱼 鸡 牛肉 猪肉 啤酒 咖啡 果汁 蛋糕 饼干 汤 筷子 碗 盘子 勺子 味道 甜 酸 辣 咸 香 食堂 小吃 火锅 红茶 绿茶 饮料 早餐 午餐 晚餐 点菜 好吃"),
  home: words("房间 桌子 椅子 东西 衣服 穿 住 床 门 窗 窗户 厨房 厕所 卫生间 客厅 卧室 灯 沙发 冰箱 洗衣机 空调 钥匙 包 背包 鞋 帽子 裤子 裙子 袜子 打扫 搬家 地址 楼 墙 地毯 镜子 毛巾 牙膏 牙刷 门口 本子 笔 洗衣机 家具 床单 被子 枕头"),
  school: words("学习 学生 老师 学校 课 上课 下课 上学 大学 大学生 小学 小学生 中学 中学生 同学 书 读书 读 写 字 汉字 汉语 中文 书店 问题 作业 考试 教室 班 班级 高中 毕业 笔记 词 词典 图书馆 校长 教授 论文 成绩 请假 报名 报考 本科 专业 留学 教 考 题 博士 硕士 语法 句子 课文 练习"),
  work: words("工作 公司 上班 下班 办公室 同事 经理 老板 职业 工资 加班 会议 开会 工厂 工人 农民 司机 护士 警察 律师 记者 演员 办公 办理 办事"),
  shopping: words("买 卖 钱 贵 便宜 商店 超市 店 元 价格 价钱 打折 现金 信用卡 顾客 售货员 市场 商场 免费 付 付款 零钱 发票 包装 保质期 百货 购物 便宜 贵"),
  travel: words("去 来 回 到 车 出租车 火车 飞机 开车 坐 哪里 哪儿 这里 这儿 这边 那边 那里 那儿 前 后 上 下 里 外 边 中国 国 机场 机票 车站 地铁 公交车 打车 出国 路 街 地图 左 右 左边 右边 东 西 南 北 方向 附近 远 近 过 进 出 进来 进去 出来 出去 回来 回去 过来 过去 走路 骑 船 票 护照 签证 行李 酒店 宾馆 旅馆 旅游 旅行 导游 风景 出门 飞 离 旁边 上来 上去 下来 下去 起来 外国 地方 对面 中间 周围"),
  nature: words("天气 冷 热 雨 下雨 雪 猫 狗 花 树 草 山 河 湖 海 江 风 云 晴 阴 暖和 凉快 动物 鸟 马 牛 羊 猪 虫 森林 环境 地球 太阳 月亮 星星 春天 夏天 秋天 冬天 植物 叶子 石头 沙滩 岸 空气 污染"),
  health: words("病 生病 看病 医生 医院 口 身体 头 眼睛 耳朵 鼻子 嘴 牙 手 脚 腿 肚子 心 药 疼 痛 感冒 发烧 咳嗽 健康 锻炼 受伤 手术 病人 体检 保健 按摩 累 舒服 个子"),
  emotion: words("爱 喜欢 高兴 忙 快乐 难过 生气 害怕 担心 紧张 着急 满意 失望 感动 幸福 孤独 害羞 骄傲 后悔 羡慕 讨厌 爱情 爱心 安慰 抱怨 悲伤 悲观 尊重 尊敬 希望 愿意 害怕 着急 不满 表扬"),
  hobby: words("唱 歌 电影 电影院 电视 玩 好玩儿 爱好 画 音乐 跳舞 足球 篮球 比赛 游戏 照相 照片 相机 钢琴 吉他 小说 节目 新闻 表演 兴趣 棋 牌 棒球 瑜伽 跑步 跑 踢 游泳"),
  describe: words("大 小 多 少 好 新 好看 好听 漂亮 高 矮 长 短 胖 瘦 快 慢 早 晚 难 容易 干净 脏 安静 热闹 安全 危险 重要 方便 特别 一样 不同 真 假 对 错 白色 黑色 红色 蓝色 绿色 黄色 颜色 深 浅 厚 薄 圆 方 亮 暗 美 丑 强 弱 重 轻 坏 不便 差点儿"),
  verbs: words("给 会 见 觉得 开 看 看见 可以 来 能 说 说话 听 听见 问 想 要 找 知道 做 帮 帮忙 帮助 等 懂 记得 告诉 让 叫 拿 放 送 带 用 开始 结束 完成 改变 变成 变化 保持 包括 表示 表现 发现 发生 出现 成为 需要 应该 必须 愿意 打算 决定 选择 准备 同意 反对 接受 拒绝 参加 离开 到达 打 打开 动 可能 完 忘 洗 擦 猜 查找 超过 按 抱 背"),
  function: words("吧 不 不要 的 都 和 很 还 了 吗 没 没有 们 呢 是 太 也 有 有的 有点儿 有些 再 在 怎么 怎么样 这 这个 这些 真 正在 啊 别 但 但是 得 地 从 就 还是 比 最 更 又 才 被 把 向 往 为 为了 因为 所以 如果 虽然 而且 或者 然后 于是 不过 只是 就是 可是 而 并 并且 以及 关于 对于 按照 根据 通过 由于 除了 无论 不管 即使 哪怕 跟 为什么 间"),
  tech: words("电话 打电话 手机 电脑 网络 上网 网站 邮件 短信 微信 软件 程序 密码 打印 下载 视频 机器人 数据 信息 科技 电子 屏幕 键盘 鼠标 网上"),
  society: words("社会 国家 政府 法律 警察 规定 禁止 允许 权利 责任 公民 城市 农村 交通 保护 战争 和平 犯罪 法院 报道 公众 社区 安检"),
  business: words("经济 企业 生意 合同 利润 投资 银行 保险 收入 消费 产品 客户 管理 计划 项目 贸易 出口 进口 广告 品牌 表格"),
  science: words("科学 研究 实验 技术 数学 物理 化学 生物 医学 理论 发明 能源 新能源 机器 工程 测量 分析 证明 材料"),
  culture: words("文化 历史 传统 节日 过年 拜年 艺术 书法 京剧 风俗 习惯 宗教 语言 文学 诗 博物馆 展览"),
  tourism: words("旅游 旅行 护照 签证 行李 导游 景点 风景 酒店 宾馆 旅馆 出国 游客"),
  abstract: words("安排 保证 标准 本来 便于 把握 包含 摆脱 伴随 保障 暴露 爆发 概念 态度 观点 意见 原因 结果 目的 方法 过程 情况 条件 关系 影响 作用 意义 价值 能力 机会 方式 程度 范围 基础 重点 特点 优点 缺点")
};

const ZH_CONTAINS = [
  ["school", ["学校", "学生", "老师", "教室", "作业", "考试", "毕业", "大学", "中学", "小学", "汉语", "汉字", "词典", "图书馆", "留学", "论文"]],
  ["food", ["米饭", "面条", "饺子", "包子", "鸡蛋", "牛奶", "水果", "咖啡", "果汁", "餐厅", "饭店", "饭馆", "好吃", "做饭"]],
  ["health", ["医院", "医生", "生病", "看病", "感冒", "发烧", "健康", "身体"]],
  ["travel", ["机场", "机票", "车站", "地铁", "火车", "飞机", "出租车", "公交车", "护照", "签证", "外国", "方向"]],
  ["home", ["房间", "厨房", "厕所", "卫生间", "客厅", "卧室", "冰箱", "洗衣机", "空调", "家具"]],
  ["family", ["男朋友", "女朋友", "家人", "父母", "亲戚"]],
  ["work", ["工作", "公司", "办公室", "工资", "会议", "同事"]],
  ["shopping", ["商店", "超市", "商场", "价格", "顾客", "购物"]],
  ["tech", ["电脑", "手机", "网络", "软件", "邮件", "视频", "网上"]],
  ["nature", ["天气", "动物", "森林", "环境", "污染"]],
  ["time", ["时间", "星期", "小时", "分钟", "早上", "晚上", "生日"]],
  ["hobby", ["音乐", "电影", "比赛", "游戏", "足球", "篮球"]],
  ["culture", ["文化", "节日", "传统", "艺术", "历史"]],
  ["science", ["科学", "研究", "实验", "能源"]],
  ["society", ["社会", "法律", "政府", "警察", "公民"]],
  ["business", ["经济", "合同", "投资", "银行", "保险", "贸易"]],
  ["tourism", ["旅游", "旅行", "导游", "景点"]]
];

const VI_RULES = [
  ["greetings", ["xin chào", "cảm ơn", "xin lỗi", "tạm biệt", "không có gì", "xin hỏi", "chúc mừng", "giới thiệu"]],
  ["family", ["bố", "ba", "mẹ", "má", "anh trai", "chị gái", "em trai", "em gái", "gia đình", "bạn bè", "vợ", "chồng", "ông nội", "bà nội", "họ hàng", "bà con"]],
  ["people", ["cậu bé", "cô gái", "người", "đàn ông", "phụ nữ", "ai"]],
  ["food", ["ăn", "uống", "cơm", "món ăn", "trà", "sữa", "hoa quả", "trái cây", "bánh", "thịt", "rau", "đói", "no", "ngon", "nhà hàng"]],
  ["school", ["học", "trường", "giáo viên", "học sinh", "sinh viên", "bài tập", "kỳ thi", "sách", "lớp học", "dạy", "tiến sĩ"]],
  ["work", ["công việc", "làm việc", "công ty", "văn phòng", "đồng nghiệp", "lương", "xử lý"]],
  ["shopping", ["mua", "bán", "tiền", "giá", "cửa hàng", "siêu thị", "rẻ", "đắt"]],
  ["travel", ["xe", "tàu", "máy bay", "đường", "bến xe", "sân bay", "bên trái", "bên phải", "ra ngoài", "đi lên", "nước ngoài", "bên cạnh"]],
  ["health", ["bệnh", "bác sĩ", "bệnh viện", "thuốc", "đau", "sức khỏe", "cơ thể", "mệt", "thoải mái", "chiều cao"]],
  ["time", ["hôm nay", "ngày mai", "hôm qua", "giờ", "phút", "tuần", "tháng", "năm", "buổi sáng", "buổi tối", "sinh nhật", "thường xuyên", "từ nhỏ", "sắp"]],
  ["nature", ["thời tiết", "mưa", "tuyết", "gió", "núi", "sông", "biển", "hoa", "cây", "động vật"]],
  ["emotion", ["vui", "buồn", "giận", "sợ", "lo lắng", "thích", "yêu", "xấu hổ", "hy vọng", "khen"]],
  ["home", ["phòng", "giường", "áo", "quần", "giày", "bàn", "ghế", "cửa ra vào", "đồng hồ"]],
  ["tech", ["máy tính", "điện thoại", "mạng", "phần mềm", "trực tuyến", "email"]],
  ["hobby", ["âm nhạc", "phim", "hát", "thể thao", "chơi", "bóng", "chạy"]],
  ["culture", ["văn hóa", "lễ hội", "truyền thống", "nghệ thuật"]],
  ["science", ["khoa học", "nghiên cứu", "thí nghiệm", "năng lượng"]],
  ["society", ["xã hội", "pháp luật", "chính phủ", "cảnh sát", "an ninh"]],
  ["business", ["kinh tế", "hợp đồng", "đầu tư", "ngân hàng", "bảo hiểm"]],
  ["describe", ["xấu", "đẹp", "to", "nhỏ", "cao", "thấp", "màu"]],
  ["verbs", ["mở", "đánh", "di chuyển", "bay", "quên", "rửa", "hoàn thành", "đoán", "tìm kiếm", "ôm", "nhấn"]],
  ["function", ["tại sao", "giữa", "với"]]
];

const EN_FUNCTION = new Set(words(`a an the this that these those i you he she it we they me him her us them my your his its our their mine yours hers ours theirs am is are was were be been being do does did done have has had having will would shall should can could may might must ought to of in on at by for from with about into over after before under between through during without within along across against among around as than then so if or and but nor yet because although though while when where why how what which who whom whose there here not no yes all any some each every both either neither few many much more most other another such own same too very just also only even still already always never often sometimes usually once again almost enough quite rather pretty really perhaps maybe please ok okay above below behind beside besides beyond inside outside anywhere anymore anybody anyone anything everybody everyone everything nobody nothing somebody someone something`));

const EN_GROUPS = {
  greetings: "hello hi hey goodbye bye thanks thank welcome sorry excuse congratulations name introduce meet greet",
  people: "person people man woman boy girl child adult guy lady gentleman human adult teenager youth",
  family: "family mother father mom dad mum parent parents brother sister son daughter baby husband wife uncle aunt cousin grandfather grandmother grandma grandpa friend friends boyfriend girlfriend neighbour neighbor relative relatives kid kids ancestor belongings brother-in-law sister-in-law",
  numbers: "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion zero half quarter pair dozen first second third number numbers count amount lot lots several double twice",
  time: "time day days week weeks month months year years hour hours minute minutes second seconds morning afternoon evening night today tomorrow yesterday tonight noon midnight weekday weekend monday tuesday wednesday thursday friday saturday sunday january february march april june july august september october november december spring summer autumn fall winter early late soon later ago clock calendar date birthday age awake hurry anniversary aged ageless",
  food: "food eat drink meal breakfast lunch dinner supper hungry thirsty cook cooking restaurant cafe menu recipe taste delicious sweet sour salty spicy bitter bread rice noodle noodles soup meat beef pork chicken fish egg eggs milk tea coffee juice water fruit apple banana orange grape vegetable potato tomato onion cheese butter sugar salt pepper cake biscuit cookie chocolate pizza sandwich salad wine beer bean bowl bottle apron hungry",
  home: "home house apartment flat room bedroom bathroom kitchen living door window wall floor roof garden furniture table chair bed sofa lamp key bag clothes clothing shirt dress skirt trousers pants jeans shoes socks hat coat jacket wear wash clean tidy bath box board bowl blanket carpet curtain drawer fridge gate kettle oven pillow sheet towel wardrobe cardigan cardboard bathhouse",
  school: "school student teacher class classroom lesson homework exam test study learn education university college library book books pen pencil paper notebook dictionary language english chinese subject grade mark course degree graduate campus pupil professor lecture essay adjective grammar spelling",
  work: "work job office worker employee employer boss manager colleague career company factory interview salary wage meeting staff profession occupation nurse doctor driver farmer police craftsman banker",
  shopping: "shop shopping buy sell store supermarket market price cost cheap expensive money cash card customer sale discount pay payment receipt bill wallet purse mall goods product borrow",
  travel: "travel trip journey bus train car taxi plane airplane airport station ticket road street map left right north south east west near far direction arrive leave visit city town village country place way path bridge park boat away ahead address",
  nature: "weather rain snow wind cloud sunny cloudy nature animal dog cat bird horse cow pig sheep tree flower plant grass mountain river lake sea ocean beach forest earth sun moon star sky environment bear bee ground",
  health: "health healthy ill sick disease doctor hospital nurse medicine drug pain hurt ache headache fever cold cough body head face eye eyes ear ears nose mouth tooth teeth hand arm leg foot feet heart blood exercise rest sleep tired bone ankle back haircut bath",
  emotion: "happy sad angry afraid scared worried nervous excited bored tired lonely proud shy love like hate enjoy hope wish feel feeling emotion mood smile laugh cry believe admire annoy annoying bewilder bewilderment",
  hobby: "hobby music song sing dance film movie cinema tv television game games play sport football soccer basketball tennis swim swimming photo camera art paint drawing piano guitar party festival album band actor ballad cello cellist",
  describe: "big small large little long short tall high low fast slow new old young good bad nice beautiful pretty ugly clean dirty easy difficult hard soft loud quiet dark light bright heavy strong weak rich poor full empty red blue green yellow black white brown pink purple grey gray colour color best better handsome excellent blank alive",
  verbs: "go come get make take give put see look watch hear listen speak say tell ask answer know think want need help wait open close start begin finish stop try use find lose keep hold bring send receive become seem appear happen change move walk run sit stand sleep wake add agree allow apply accept act",
  tourism: "tourism tourist holiday vacation passport visa luggage suitcase guidebook sightseeing abroad overseas resort camping adventure guest",
  tech: "computer phone mobile internet website email online digital software app application screen keyboard mouse camera video photo download upload password data technology robot machine file broadband biotechnology",
  society: "society social government law legal police crime criminal court judge citizen community public population traffic safety danger rule rules rights responsibility war peace news newspaper media politics political assault antiaircraft corrupt",
  business: "business economy economic market company firm trade contract profit investment bank insurance salary income management report plan project export import advert advertisement brand industry industrial account agent",
  science: "science scientific research experiment technology maths mathematics physics chemistry biology medicine theory invent invention energy engine laboratory measure analysis prove evidence",
  culture: "culture cultural history historical tradition traditional festival art artistic literature poem poetry museum exhibition religion custom customs altar canon artistry ancient",
  abstract: "ability absence absolute abstract abundance academic access according achieve achievement additional adequate adjust adjustment admit advantage advice affect agency agenda agreement aim analysis announce annual anxiety apparent appeal appearance application approach appropriate approval argument arrange arrangement aspect assess assessment asset assign assignment assistance association assumption atmosphere attempt attention attitude attract attractive authority available average avoid aware awareness balance barrier basis behalf behaviour belief benefit bond boundary capable capacity category cause challenge character characteristic circumstance claim classify collapse combination comment commission commitment communicate communication comparison competition complex complexity component concept concern conclusion condition conference confidence conflict connection consciousness consequence conservation consider consideration consist constant constitute construction consult consumption contact contain contemporary context contrast contribute contribution controversy convention conventional conversion convince corporate correspond correspondence council create creation credit crisis criterion critic critical criticism crucial current debate decline decrease define definition degree delay deliberate deliver demand demonstrate deny department depend deposit derive describe description deserve design despite destroy detail determine develop development device devote differ difference dimension direct direction discipline discover discovery discuss discussion display dispute distinction distinguish distribute distribution district diverse diversity document domestic dominate draft dramatic duration duty dynamic edition efficient element eliminate emerge emotion emphasis emphasize empire enable encounter encourage engage enhance enormous ensure enterprise enthusiasm entire entitle environment episode equal equation equipment equivalent error escape essential establish establishment estimate ethic ethnic evaluate evaluation event eventually evidence evident evolution evolve exact examine exceed exception exchange excite executive exercise exhibit exhibition exist existence expand expansion expect expectation expense experience expert explain explanation explicit exploit explore export expose exposure express expression extend extension extensive extent external extra extract extraordinary extreme facility factor faculty fail failure faith fame familiar fancy fantasy fare fashion fatal fate fault favour feature federal fee feedback female fiction field figure finance financial finding firm fiscal fit flash flee fleet flesh flexible flight float flock flood flourish flow fluctuate fluid focus fold folk follow following fond forbid force forecast foreign foremost forge formal format formation former formula forthcoming fortune forum forward fossil foster found foundation fraction fracture fragment framework fraud free freedom freight frequency frequent friction frontier frost frown frozen frustrate fulfil function fund fundamental funeral furnish further furthermore fury fuse fusion gadget galaxy gallery gamble gang gap garage garbage garlic garment gasoline gasp gather gauge gaze gear gene generate generation generator generous genetic genius gentle genuine geography geology geometry germ gesture ghost giant gift gigantic giggle ginger glacier glance glare glimpse glitter global globe gloom glorious glory glove glow glue goal gorgeous gossip govern grab grace graceful gradual graduate grain grammar grand grant graph graphic grasp grateful gratitude grave gravity graze grease greenhouse grief grieve grill grim grin grind grip groan grocery groove gross group grove grow growl growth guarantee guard guerrilla guess guidance guide guideline guilt guilty gulf gum gut habitat hack hail halt hammer handful handicap handkerchief handle handy hang happen harbour harden hardly hardship hardware hardy harm harmful harmony harness harsh harvest haste hasty hatch hatred haul haunt haven havoc hawk hay hazard headline headquarters heal heap hearing heat heater heating heaven heavily hedge heel height heir helicopter helmet helpful helpless hemisphere hence herb herd heritage hero heroic heroine hesitate hide hierarchy highlight highly highway hijack hike hint hip hire historian historic historical hit hockey hold hole hollow holy homeland homeless homogeneous honest honey honor honour hood hook hop hopeful hopeless horizon horizontal horn horrible horror hose hospitality host hostage hostile household housewife housework housing hover however hug huge hull hum humanitarian humanity humble humid humility humour hunger hunt hunter hurricane hurt hut hybrid hydrogen hygiene hymn hypocrisy hypothesis icon idea ideal identical identification identify identity ideology idiom idiot idle idol ignite ignorance ignorant ignore illegal illuminate illusion illustrate illustration image imaginary imagination imagine imitate imitation immediate immense immigrant immigration immune impact impair impartial impatient impeach imperial implement implication imply import importance impose impress impression impressive imprison improve improvement impulse inability inadequate incentive inch incidence incident incidentally incline include including inclusion income incomplete incorporate increase increasingly incredible indeed independence independent index indicate indication indicator indictment indigenous indirect individual indoors induce indulge industrial industrialize inevitable inevitably infant infect infection infer inflation influence influential inform informal information infrastructure ingenious ingredient inhabit inhabitant inhale inherent inherit inhibit initial initially initiate initiative inject injure injury ink inland inn inner innocent innovation innovative innumerable input inquire inquiry insane insect insert insight insist insomnia inspect inspection inspector inspiration inspire install installation instance instant instantly instead instinct institute institution instruct instruction instructor instrument instrumental insufficient insult insurance insure intact intake integral integrate integrity intellectual intelligence intelligent intend intense intensity intensive intent intention interact interaction interest interested interesting interface interfere interference interior intermediate internal international interpret interpretation interrupt interval intervene intervention interview intestine intimate introduce introduction invade invalid invasion invent invention inventory invest investigate investigation investment investor invisible invitation invite involve involved involvement iron ironically irony irregular irrelevant isolate isolated isolation issue item ivory jail jam jar jaw jazz jealous jeep jelly jeopardy jerk jet jewel jewellery jewelry jockey jog join joint joke journal journalism journalist journey joy judge judgment jump junction jungle junior junk jurisdiction jury just justice justify juvenile keen keep kettle keyboard kick kidney kill kilogram kilometre kin kind kindergarten kindness kingdom kiss kit kite kitten knee kneel knife knight knit knob knock knot knowledge known lab label laboratory labour lace lack lad ladder lag lamb lame landing landlord landmark landscape lane lantern lap lapse laptop large largely laser last lately later latest latin latitude latter laugh laughter launch laundry lava lawn lawsuit lay layer lazy lead leader leadership leading leaf leaflet league leak lean leap learning lease least leather lecture lecturer left legacy legal legend legislation legitimate leisure lemon lend length lens lesbian less lessen let letter lettuce level lever liability liable liar liberal liberty librarian licence license lick lid lie lifestyle lifetime lift lighting lightning likelihood likely likewise limb lime limit limitation limited limp line linear linen linger linguistic link lion lip liquid liquor list listen literacy literally literary literature litre litter live lively liver living lizard load loaf loan lobby lobster local locate location lock locomotive lodge loft log logic logical logo lonely longitude look loop loose lord lorry lose loss lost lotion lottery loud lounge lovely lover low lower loyal loyalty luck lucky luggage lumber lump lunar lung lure luxury lyric machinery mad magazine magic magistrate magnet magnetic magnificent maid mail main mainland mainly mainstream maintain maintenance major majority makeup male mall mammal manage management manager mandate mango manifest manipulate mankind manner manpower manual manufacture manufacturer manuscript map marathon marble march margin marine mark marketing marriage married marry marsh martial marvel marvellous masculine mask mass massacre massage massive master masterpiece mat match mate material math mathematical mathematics matter mattress mature maturity maximum mayor maze meadow mean meaning means meantime meanwhile measurement mechanic mechanical mechanism medal media mediate medical medication medieval meditation medium meet meeting melody melt member membership memo memoir memorable memorial memory menace mend mental mention merchant mercury mercy mere merely merge merit merry mess message messenger metal metaphor method metre metric metro microphone microscope microwave mid midday middle midnight midst might mighty migrant migrate mild mile militant military mill millennium millimetre million mind mine mineral mingle miniature minimum minister ministry minor minority mint minus minute miracle mirror miserable misery mislead miss missile missing mission mist mistake mistress mix mixture moan mobile mock mode model moderate modern modest modify module moist moisture molecule moment momentum monarch monarchy money monitor monk monkey monopoly monster monthly monument mood moon moral morality moreover mortal mortgage mosquito moss mostly mother motion motivate motivation motive motor motorcycle motorist motto mould mount mountain mourn mouse moustache move movement movie mud mug multiple multiply municipal murder murderer murmur muscle museum mushroom musical musician mutant mutter mutual myself mysterious mystery myth nail naive naked namely nap napkin narrative narrow nasty nation national nationality native natural naturally naughty naval navigate navy nearby nearly neat necessarily necessary necessity neck necklace need needle negative neglect negotiate negotiation neighbourhood neither nephew nerve nest net network neutral nevertheless newly news next nice niche niece nightmare nineteen ninety ninth noble nobody nod noise noisy nominate none nonetheless nonsense noon nor norm normal normally northern nose notable notably note nothing notice noticeable notion notorious noun nourish novel novelist nowadays nowhere nuclear nucleus nude nuisance numb numerical numerous nun nursery nursing nut nutrient nutrition nylon oak oar oasis oath obey object objection objective obligation oblige obscure observation observe observer obstacle obtain obvious obviously occasion occasional occasionally occupation occupy occur occurrence ocean odd odds offence offend offensive offer officer official officially offset offspring oil okay olive olympic omelette omit onset onto opening opera operate operation operator opinion opponent opportunity oppose opposite opposition oppress opt optical optimism optimistic option oral orbit orchard orchestra ordeal order ordinary ore organ organic organisation organise organization organize orient oriental origin original originally ornament orphan orthodox otherwise ought ounce ours ourselves outbreak outcome outdoor outdoors outer outfit outing outlet outline outlook output outrage outstanding oval oven overall overcome overflow overhead overlook overnight overseas oversee overtime overturn overweight overwhelm owe owing owl own owner ownership ox oxygen oyster pace pack package packet pad page paid pail painful painter painting pair palace pale palm pan panda panel panic paperback parachute parade paradise paragraph parallel paralyse parameter parcel pardon parking parliament parliamentary parrot part partial participant participate participation particle particular particularly partly partner partnership party pass passage passenger passion passive password past pasta paste pastime pastor pastry pat patch patent pathetic patience patient patio patriot patrol patron pattern pause pave pavement paw payment pea peace peaceful peach peak peanut pear peasant peculiar pedal pedestrian peel peep peer peg penalty penetrate penguin peninsula penny pension pepper perceive percent percentage perception perfect perfectly perform performance performer perfume perhaps period periodic permanent permission permit persecute persist persistent personal personality personally personnel perspective persuade persuasion pet petition petrol petroleum petty phase phenomenon philosopher philosophy photograph photographer photography phrase physical physically physician physics pianist pick picture pie piece pier pierce pigeon pile pill pillar pillow pilot pin pinch pine pint pioneer pious pipe pirate pistol pit pitch pity place placement plague plain plan planet planning plant plantation plaster plastic plate platform plausible player playground plea plead pleasant pleasure pledge plentiful plenty plot plough plug plumber plunge plural plus pneumonia pocket poem poet poetry point poison poisonous pole policeman policy polish polite political politician politics poll pollution pond ponder pony pool poor pop pope popular popularity porcelain porch port portable porter portion portrait portray pose position positive possess possession possibility possible possibly post postage postcard poster postpone pot potential pottery pound pour poverty powder power powerful practical practically practice practise praise pray prayer preach precaution precede precious precise precisely precision predator predict prediction prefer preference prefix pregnancy pregnant prejudice preliminary premier premise premium preparation prepare prescribe prescription presence present presentation presently preserve presidency president press pressure prestige presumably pretend prevail prevent preview previous previously prey pride priest primarily primary prime primitive prince princess principal principle print printer prior priority prison prisoner privacy private privilege prize probability probable probably probe problem procedure proceed proceedings process procession proclaim produce producer product production productive productivity profession professional professor profile profit profitable profound program programme progress progressive prohibit project projector prominent promise promote promotion prompt pronoun pronounce pronunciation proof propaganda proper properly property prophet proportion proposal propose proposition prosecute prospect prosperity prosperous protect protection protective protein protest proud prove proverb provide provided province provision provoke prudent psychological psychology public publication publicity publish publisher pudding pull pulse pump pumpkin punch punctual punish punishment puppy purchase pure purify purity purpose purse pursue pursuit push puzzle pyramid qualification qualify quality quantity quarrel quarter queen queer query quest question questionnaire queue quick quickly quiet quilt quit quiz quota quotation quote rabbit race racial racism racist rack radar radiation radical radio radium radius rag rage raid rail railway rainbow rainy raise rally ramp random range rank rapid rapidly rare rarely rash rat rate rating ratio rational rattle raw ray razor reach react reaction read reader readily reading ready real realistic reality realize really realm reap rear reason reasonable reasonably rebel rebellion recall receipt receive receiver recent recently reception recession recipe recipient reckless reckon recognition recognize recommend recommendation reconcile record recorder recover recovery recreation recruit rectangle recycle reduce reduction redundant reed reef refer referee reference refine reflect reflection reform refrain refresh refugee refusal refuse regain regard regarding regardless regime region regional register regret regular regularly regulate regulation rehearsal reign reject rejoice relate relation relationship relative relatively relax release relevant reliable reliance relief relieve religion religious reluctant rely remain remainder remains remark remarkable remarkably remedy remember remind reminder remote removal remove renaissance render renew rent repair repay repeat repeatedly repel repertoire repetition replace replacement reply report reporter represent representation representative repress reproduce reproduction republic reputation request require requirement rescue researcher resemble resent reservation reserve reservoir residence resident resign resignation resist resistance resolution resolve resort resource respect respective respectively respond response responsibility responsible rest restore restrain restrict restriction result resume retail retain retire retirement retreat return reunion reveal revelation revenge revenue reverse review revise revision revival revive revolt revolution revolutionary reward rhetoric rhythm rib ribbon rich rid riddle ride ridiculous rifle right rigid rigorous rim ring riot rip ripe rise risk risky ritual rival roar roast rob robber robbery robe robot robust rock rocket rod role roll romance romantic root rope rose rot rotate rotten rough round route routine row royal rub rubber rubbish rude rug rugby ruin rule ruler rumour runner runway rural rush rust ruthless sack sacred sacrifice sad saddle safe safeguard safety sail sailor saint salad salesman salmon salon salty salute same sample sanction sand sane sanitary sarcastic satellite satisfaction satisfactory satisfy sauce saucepan sausage savage save saving savour saw scale scan scandal scar scarce scarcely scare scared scarf scatter scene scenery scent schedule scheme scholar scholarship scientific scientist scissors scold scoop scooter scope score scorn scout scramble scrap scrape scratch scream screen screw script sculpture seal seam search season seat secondary secret secretary section sector secular secure security seed seek seem segment seize seldom select selection self selfish semester semiconductor seminar senate senator send senior sensation sense sensible sensitive sentence sentiment separate separation sequence serial series serious seriously servant serve service session set setting settle settlement seventeen seventh seventy several severe sew sex sexual shade shadow shaft shake shallow shame shampoo shape share shark sharp shatter shave shear shed sheep sheer sheet shelf shell shelter shepherd sheriff shield shift shine ship shipment shirt shiver shock shoot shore shortage shortly shorts shot shoulder shout shove show shower shrimp shrine shrink shrug shut shuttle shy side sideways siege sigh sight sign signal signature significance significant signify silence silent silk silly silver similar similarity similarly simmer simple simplicity simplify simply simulate simultaneous sin since sincere singer single singular sink sip sir sister sit site situation sixteen sixth sixty size skate skeleton sketch ski skill skilled skin skip skull sky slab slack slam slap slate slave sleeve slender slice slide slight slim slip slipper slippery slogan slope slot slowly slum sly smart smash smell smile smoke smooth snack snake snap sneak sneaker sneeze sniff soak soap soar sob sober soccer socialism socialist sock socket soda soft soil solar soldier sole solely solemn solicitor solid solidarity solitary solo solution solve somehow sometime somewhat sophisticated sore sorrow sort soul sound soup sour source southern souvenir sovereign sow space spacecraft spacious spade span spare spark sparkle speaker special specialist specialize specially species specific specifically specify specimen spectacle spectacular spectator spectrum speculate speech speed spell spend sphere spice spider spike spill spin spine spiral spirit spiritual spit spite splash splendid split spoil spokesman sponge sponsor spontaneous spoon sportsman spot spouse spray spread spring sprinkle spur spy square squeeze squirrel stab stability stable stack stadium staff stage stain stair staircase stake stale stalk stall stamp stand standard standpoint staple stare startle starve state statement stationary stationery statistic statue status statute stay steady steak steal steam steel steep steer stem step stereo stern stew stick sticky stiff still stimulate sting stir stitch stock stocking stomach stone stool storage storm story stove straight straightforward strain strand strange stranger strap strategic strategy straw strawberry stray streak stream strength strengthen stress stretch strict strictly stride strike striking string strip stripe strive stroke stroll strongly structure struggle stub studio stuff stumble stun stupid style subject subjective submarine submerge submit subsequent subsidy substance substantial substitute subtle subtract suburb subway succeed success successful successfully suck sudden suddenly sue suffer sufficient suggest suggestion suicide suit suitable suitcase suite sum summarize summary summit summon sunflower sunlight sunrise sunset sunshine super superb superficial superintendent superior supernatural superstition supervise supper supplement supply support supporter suppose suppress supreme sure surely surface surge surgeon surgery surname surplus surprise surprised surprising surrender surround surrounding survey survival survive survivor suspect suspend suspicion suspicious sustain swallow swamp swan swap swarm sway swear sweat sweater sweep sweet swell swift swing switch sword symbol symbolic sympathetic sympathy symphony symptom syndrome synonym synthesis synthetic system systematic tablet tackle tactic tag tail tailor tale talent talk tame tan tank tap tape tar target tariff task tasty tax team tear technical technique tedious teenager telecommunications telegram telephone telescope television tell temper temperature temple temporary tempt tenant tend tendency tender tense tension tent term terminal terminate terrace terrible terrific territory terror terrorism terrorist testify testimony text textbook textile than thank theatre theater theft theme themselves theology theoretical theory therapy thereafter thereby therefore thermal thermometer thesis thick thief thigh thin thing think thinking third thirst thirsty thirty thorn thorough thoroughly though thought thoughtful thousand thread threat threaten threshold thrill thriller thrive throat throne throughout throw thumb thunder thus tick tide tidy tie tiger tight tile till timber timely timetable timid tin tiny tip tire tissue title toast tobacco toe together toilet token tolerance tolerate toll tomb tone tongue tonight tool tooth top topic torch torment tornado torture toss total totally touch tough tournament toward towards towel tower toxic toy trace track tractor trademark traffic tragedy tragic trail trainer training trait traitor tram tramp transaction transfer transform transformation transit translate translation transmission transmit transparent transplant transport trap trash trauma traveller tray tread treasure treat treatment treaty tree trek tremble tremendous trend trial triangle tribe tribunal tribute trick trigger trim triumph troop trophy tropical trouble trout truck true truly trumpet trunk trust truth try tube tuck tug tuition tulip tumble tumour tuna tune tunnel turkey turn turnover turtle tutor twelfth twelve twenty twin twist type typical typically tyre ugly ultimate ultimately umbrella unable unacceptable unanimous unaware unbearable uncertain uncomfortable unconscious uncover undergo undergraduate underground underlie underline underlying undermine underneath understand understanding undertake underwear undo undoubtedly undress uneasy unemployment unexpected unfair unfold unfortunate unfortunately unhappy uniform unify union unique unit unite unity universal universe unknown unless unlike unlikely unload unlock unnecessary unpleasant unprecedented until unusual unveil update upgrade uphold upon upper upright upset upstairs upward urban urge urgent urine usage used useful useless user usual usually utility utilize utmost utter utterly vacant vacuum vague vain valid valley valuable value valve van vanish vanity vapour variable variation variety various vary vase vast vehicle veil vein velocity velvet vendor venture verb verdict verge verify verse version versus vertical vessel vest veteran veto via viable vibrate vice victim victory video view viewer viewpoint vigorous village vinegar violate violence violent violin virtual virtue virus visible vision visitor visual vital vitamin vivid vocabulary vocal vocation voice volcano volleyball volt volume voluntary volunteer vote vow vowel voyage vulgar vulnerable wage wagon waist wait waiter wake walk wall wallet wander want war ward warehouse warfare warmth warn warning warrant warrior waste watch waterfall waterproof watt wave wax weak weaken weakness wealth wealthy weapon wear weary weave web wedding weed weekly weep weigh weight weird welcome welfare well western wet whale whatever wheat wheel whenever whereas wherever whether whichever while whip whisper whistle whoever whole wholly whom whose wicked wide widely widen widespread widow width wife wild wildlife will willing win wind wing wink winner wipe wire wisdom wise wit witch withdraw withdrawal within without witness wolf wonder wonderful wood wooden wool word worker workforce workout workplace workshop world worldwide worm worry worse worship worst worth worthwhile worthy wound wrap wreck wrestle wrinkle wrist write writer writing wrong yard yarn yawn yearly yeast yell yes yet yield yogurt yolk young youngster yours yourself yourselves zone zoo"
};

const EN_EXACT = Object.fromEntries(
  Object.entries(EN_GROUPS).map(([topic, text]) => [topic, new Set(words(text))])
);

function hasPhrase(text, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?:$|[^\\p{L}\\p{N}])`, "iu").test(text);
}

function firstViMatch(text) {
  for (const [topic, phrases] of VI_RULES) {
    if (phrases.some(phrase => hasPhrase(text, phrase))) return topic;
  }
  return null;
}

function exactTopic(map, token) {
  for (const topic of TOPICS) {
    const list = map[topic];
    if (!list) continue;
    if (Array.isArray(list) ? list.includes(token) : list.has(token)) return topic;
  }
  return null;
}

function loadPos() {
  const pos = new Map();
  for (const level of [1, 2, 3, 4, 5, 6]) {
    for (const row of parseCsv(`scripts/data/hsk-${level}.csv`)) {
      pos.set(Number(row.id), row.part_of_speech || "");
    }
  }
  return pos;
}

function tagChinese(word, pos) {
  if (HSK1_MANUAL[word.id]) return HSK1_MANUAL[word.id];
  if (ZH_TOPIC_OVERRIDES[word.hanzi]) return ZH_TOPIC_OVERRIDES[word.hanzi];
  const hanzi = word.hanzi;
  const p = pos.get(word.id) || "";

  if (/[助连介叹]/.test(p) && !/[名动形]/.test(p)) return "function";
  if (/[数量]/.test(p) && !/[名动]/.test(p)) return "numbers";
  if (p.includes("代") && hanzi.length <= 2) return "people";
  if (p.includes("方位")) return "travel";

  const exact = exactTopic(ZH_EXACT, hanzi);
  if (exact) return exact;

  for (const [topic, needles] of ZH_CONTAINS) {
    if (needles.some(needle => hanzi.includes(needle))) return topic;
  }

  const viHit = firstViMatch(word.vietnamese);
  if (viHit) return viHit;

  if (p.includes("动")) return word.level <= 3 ? "verbs" : "abstract";
  if (p.includes("形")) return word.level <= 3 ? "describe" : "abstract";
  if (word.level >= 4) return "abstract";
  return "other";
}

function tagEnglish(word) {
  const token = word.hanzi.toLowerCase().trim();
  if (EN_TOPIC_OVERRIDES[token]) return EN_TOPIC_OVERRIDES[token];
  if (EN_FUNCTION.has(token)) return "function";
  if (/^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/.test(token)) {
    return "time";
  }

  const exact = exactTopic(EN_EXACT, token);
  if (exact && exact !== "abstract") return exact;
  if (exact === "abstract" && word.level >= 3) return "abstract";

  const viHit = firstViMatch(word.vietnamese);
  if (viHit) return viHit;

  if (token.includes(" ")) {
    const parts = token.split(/\s+/);
    for (const part of parts) {
      const partTopic = exactTopic(EN_EXACT, part) || EN_TOPIC_OVERRIDES[part];
      if (partTopic && partTopic !== "abstract" && partTopic !== "function") return partTopic;
    }
  }

  const stems = [
    token.replace(/(ingly|edly|ness|ment|tion|sion|able|ible|ally|ily|ing|ers|ies|ied|ed|es|ly|er|est|s)$/i, ""),
    token.replace(/(ation|ition|ness|ment)$/i, "")
  ];
  for (const stem of stems) {
    if (!stem || stem === token || stem.length < 3) continue;
    const stemTopic = EN_TOPIC_OVERRIDES[stem] || exactTopic(EN_EXACT, stem);
    if (stemTopic && stemTopic !== "abstract" && stemTopic !== "function") return stemTopic;
  }

  if (/(tion|sion|ment|ness|ity|ism|ology|ance|ence)$/.test(token) && word.level >= 2) return "abstract";
  if (word.level >= 3) return "abstract";
  return "other";
}

function countBy(items, keyFn) {
  const counts = {};
  for (const item of items) {
    const key = keyFn(item);
    counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}

const hsk = loadGlobal("js/vocabulary.js", "HSK_VOCABULARY");
const en = loadGlobal("js/english-vocabulary.js", "EN_VOCABULARY");
const pos = loadPos();

const hskTopics = {};
const enTopics = {};
for (const word of hsk) hskTopics[word.id] = tagChinese(word, pos);
for (const word of en) enTopics[word.id] = tagEnglish(word);

const labels = {
  greetings: "Chào hỏi và giao tiếp",
  people: "Người và đại từ",
  family: "Gia đình và quan hệ",
  numbers: "Số, lượng và đo lường",
  time: "Thời gian",
  food: "Ăn uống",
  home: "Nhà cửa và đồ dùng",
  school: "Trường học và học tập",
  work: "Công việc",
  shopping: "Mua sắm và tiền",
  travel: "Đi lại và địa điểm",
  nature: "Thời tiết và thiên nhiên",
  health: "Sức khỏe và cơ thể",
  emotion: "Cảm xúc và tính cách",
  hobby: "Sở thích và giải trí",
  describe: "Màu sắc và mô tả",
  verbs: "Động từ thường dùng",
  function: "Từ chức năng",
  tourism: "Du lịch và lưu trú",
  tech: "Công nghệ và truyền thông",
  society: "Xã hội và đời sống công cộng",
  business: "Kinh tế và công sở nâng cao",
  science: "Khoa học và môi trường",
  culture: "Văn hóa và lễ hội",
  abstract: "Từ trừu tượng",
  other: "Khác"
};

const out = `// Auto-generated study topics for Chinese and English vocabulary.
const VOCAB_TOPIC_LABELS = ${JSON.stringify(labels, null, 2)};
const VOCAB_TOPIC_ORDER = ${JSON.stringify(TOPICS)};
const HSK_WORD_TOPICS = ${JSON.stringify(hskTopics)};
const EN_WORD_TOPICS = ${JSON.stringify(enTopics)};
`;

fs.writeFileSync(path.join(root, "js/vocab-topics.js"), out);

function summarize(list, map, label) {
  const byLevel = {};
  for (const word of list) {
    byLevel[word.level] ||= [];
    byLevel[word.level].push({ ...word, topic: map[word.id] });
  }
  const report = {};
  for (const [level, items] of Object.entries(byLevel)) {
    report[level] = countBy(items, item => item.topic);
  }
  console.log(label, JSON.stringify({
    report,
    other: list.filter(word => map[word.id] === "other").length,
    otherSamples: list.filter(word => map[word.id] === "other").slice(0, 20).map(word => `${word.hanzi}=${word.vietnamese}`)
  }, null, 2));
}

summarize(hsk, hskTopics, "ZH");
summarize(en, enTopics, "EN");

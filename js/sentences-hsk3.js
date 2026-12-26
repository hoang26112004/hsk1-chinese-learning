// HSK3 sentence courses (original practice sentences)
const HSK3_SENTENCE_COURSES = [
  {
    courseId: "hsk3-01",
    courseTitle: "第1课 个人情况",
    sentences: [
      { hanzi: "我来自越南。", pinyin: "wǒ láizì Yuènán.", translation: "Tôi đến từ Việt Nam." },
      { hanzi: "我对历史很感兴趣。", pinyin: "wǒ duì lìshǐ hěn gǎn xìngqù.", translation: "Tôi rất hứng thú với lịch sử." },
      { hanzi: "他个子不高，但是很聪明。", pinyin: "tā gèzi bù gāo, dànshì hěn cōngmíng.", translation: "Anh ấy không cao, nhưng rất thông minh." },
      { hanzi: "我出生在南方。", pinyin: "wǒ chūshēng zài nánfāng.", translation: "Tôi sinh ra ở miền Nam." },
      { hanzi: "最近我一直在学汉语。", pinyin: "zuìjìn wǒ yìzhí zài xué Hànyǔ.", translation: "Gần đây tôi vẫn đang học tiếng Trung." },
      { hanzi: "请介绍一下你自己。", pinyin: "qǐng jièshào yíxià nǐ zìjǐ.", translation: "Hãy giới thiệu một chút về bản thân bạn." }
    ]
  },
  {
    courseId: "hsk3-02",
    courseTitle: "第2课 家庭生活",
    sentences: [
      { hanzi: "我们下个月搬家。", pinyin: "wǒmen xià ge yuè bānjiā.", translation: "Tháng sau chúng tôi chuyển nhà." },
      { hanzi: "请把屋子打扫干净。", pinyin: "qǐng bǎ wūzi dǎsǎo gānjìng.", translation: "Hãy dọn nhà cho sạch sẽ." },
      { hanzi: "冰箱里有新鲜的水果。", pinyin: "bīngxiāng lǐ yǒu xīnxiān de shuǐguǒ.", translation: "Trong tủ lạnh có trái cây tươi." },
      { hanzi: "周末我常常帮妈妈洗衣服。", pinyin: "zhōumò wǒ chángcháng bāng māma xǐ yīfu.", translation: "Cuối tuần tôi thường giúp mẹ giặt quần áo." },
      { hanzi: "邻居很热情。", pinyin: "línjū hěn rèqíng.", translation: "Hàng xóm rất nhiệt tình." },
      { hanzi: "家里有洗衣机。", pinyin: "jiā lǐ yǒu xǐyījī.", translation: "Trong nhà có máy giặt." }
    ]
  },
  {
    courseId: "hsk3-03",
    courseTitle: "第3课 饮食习惯",
    sentences: [
      { hanzi: "请把菜单给我。", pinyin: "qǐng bǎ càidān gěi wǒ.", translation: "Làm ơn đưa thực đơn cho tôi." },
      { hanzi: "我饿了，想吃蛋糕。", pinyin: "wǒ è le, xiǎng chī dàngāo.", translation: "Tôi đói rồi, muốn ăn bánh ngọt." },
      { hanzi: "你尝一尝这个菜。", pinyin: "nǐ cháng yi cháng zhè ge cài.", translation: "Bạn nếm thử món này đi." },
      { hanzi: "我已经吃饱了。", pinyin: "wǒ yǐjīng chī bǎo le.", translation: "Tôi đã ăn no rồi." },
      { hanzi: "这家饭馆的外卖很快。", pinyin: "zhè jiā fànguǎn de wàimài hěn kuài.", translation: "Đồ ăn mang về của nhà hàng này rất nhanh." },
      { hanzi: "请给我矿泉水。", pinyin: "qǐng gěi wǒ kuàngquánshuǐ.", translation: "Làm ơn cho tôi nước khoáng." }
    ]
  },
  {
    courseId: "hsk3-04",
    courseTitle: "第4课 交通出行",
    sentences: [
      { hanzi: "我们坐高铁去上海。", pinyin: "wǒmen zuò gāotiě qù Shànghǎi.", translation: "Chúng tôi đi tàu cao tốc đến Thượng Hải." },
      { hanzi: "火车晚点了。", pinyin: "huǒchē wǎndiǎn le.", translation: "Tàu hỏa bị trễ rồi." },
      { hanzi: "请先看地图。", pinyin: "qǐng xiān kàn dìtú.", translation: "Hãy xem bản đồ trước." },
      { hanzi: "过马路要看红绿灯。", pinyin: "guò mǎlù yào kàn hóng-lǜdēng.", translation: "Qua đường phải nhìn đèn giao thông." },
      { hanzi: "司机开得很小心。", pinyin: "sījī kāi de hěn xiǎoxīn.", translation: "Tài xế lái xe rất cẩn thận." },
      { hanzi: "我们明天早上出发。", pinyin: "wǒmen míngtiān zǎoshang chūfā.", translation: "Sáng mai chúng tôi khởi hành." }
    ]
  },
  {
    courseId: "hsk3-05",
    courseTitle: "第5课 购物经历",
    sentences: [
      { hanzi: "这件衬衫很合适。", pinyin: "zhè jiàn chènshān hěn héshì.", translation: "Chiếc áo sơ mi này rất vừa." },
      { hanzi: "颜色不合适，我想换一件。", pinyin: "yánsè bù héshì, wǒ xiǎng huàn yí jiàn.", translation: "Màu không hợp, tôi muốn đổi một chiếc." },
      { hanzi: "我用信用卡买东西。", pinyin: "wǒ yòng xìnyòngkǎ mǎi dōngxi.", translation: "Tôi dùng thẻ tín dụng để mua đồ." },
      { hanzi: "一共多少钱？", pinyin: "yígòng duōshao qián?", translation: "Tổng cộng bao nhiêu tiền?" },
      { hanzi: "这双鞋有点儿大。", pinyin: "zhè shuāng xié yǒudiǎnr dà.", translation: "Đôi giày này hơi to." },
      { hanzi: "我对这次买东西很满意。", pinyin: "wǒ duì zhè cì mǎi dōngxi hěn mǎnyì.", translation: "Tôi rất hài lòng với lần mua đồ này." }
    ]
  },
  {
    courseId: "hsk3-06",
    courseTitle: "第6课 生病就医",
    sentences: [
      { hanzi: "我感冒了，还发烧。", pinyin: "wǒ gǎnmào le, hái fāshāo.", translation: "Tôi bị cảm, còn bị sốt nữa." },
      { hanzi: "医生让我多休息。", pinyin: "yīshēng ràng wǒ duō xiūxi.", translation: "Bác sĩ bảo tôi nghỉ ngơi nhiều hơn." },
      { hanzi: "病人需要住院吗？", pinyin: "bìngrén xūyào zhùyuàn ma?", translation: "Người bệnh có cần nhập viện không?" },
      { hanzi: "他已经出院了。", pinyin: "tā yǐjīng chūyuàn le.", translation: "Anh ấy đã xuất viện rồi." },
      { hanzi: "健康比什么都重要。", pinyin: "jiànkāng bǐ shénme dōu zhòngyào.", translation: "Sức khỏe quan trọng hơn mọi thứ." },
      { hanzi: "你应该多锻炼身体。", pinyin: "nǐ yīnggāi duō duànliàn shēntǐ.", translation: "Bạn nên rèn luyện thân thể nhiều hơn." }
    ]
  },
  {
    courseId: "hsk3-07",
    courseTitle: "第7课 校园学习",
    sentences: [
      { hanzi: "这次考试成绩不错。", pinyin: "zhè cì kǎoshì chéngjì búcuò.", translation: "Kết quả bài kiểm tra lần này khá tốt." },
      { hanzi: "放学以后我去图书馆。", pinyin: "fàngxué yǐhòu wǒ qù túshūguǎn.", translation: "Tan học xong tôi đến thư viện." },
      { hanzi: "请把作业给老师。", pinyin: "qǐng bǎ zuòyè gěi lǎoshī.", translation: "Hãy đưa bài tập cho giáo viên." },
      { hanzi: "黑板上有新的句子。", pinyin: "hēibǎn shang yǒu xīn de jùzi.", translation: "Trên bảng đen có câu mới." },
      { hanzi: "他上课不迟到。", pinyin: "tā shàngkè bù chídào.", translation: "Anh ấy đi học không đến muộn." },
      { hanzi: "这学期我要更努力。", pinyin: "zhè xuéqī wǒ yào gèng nǔlì.", translation: "Học kỳ này tôi phải cố gắng hơn." }
    ]
  },
  {
    courseId: "hsk3-08",
    courseTitle: "第8课 工作和同事",
    sentences: [
      { hanzi: "我在办公室开会。", pinyin: "wǒ zài bàngōngshì kāihuì.", translation: "Tôi đang họp ở văn phòng." },
      { hanzi: "同事们都很认真。", pinyin: "tóngshìmen dōu hěn rènzhēn.", translation: "Các đồng nghiệp đều rất nghiêm túc." },
      { hanzi: "经理让我下午来。", pinyin: "jīnglǐ ràng wǒ xiàwǔ lái.", translation: "Quản lý bảo tôi đến vào buổi chiều." },
      { hanzi: "这个办法可以解决问题。", pinyin: "zhè ge bànfǎ kěyǐ jiějué wèntí.", translation: "Cách này có thể giải quyết vấn đề." },
      { hanzi: "会议马上开始。", pinyin: "huìyì mǎshàng kāishǐ.", translation: "Cuộc họp sắp bắt đầu ngay." },
      { hanzi: "我对这个工作很满意。", pinyin: "wǒ duì zhè ge gōngzuò hěn mǎnyì.", translation: "Tôi rất hài lòng với công việc này." }
    ]
  },
  {
    courseId: "hsk3-09",
    courseTitle: "第9课 休闲活动",
    sentences: [
      { hanzi: "周末我们去公园拍照。", pinyin: "zhōumò wǒmen qù gōngyuán pāizhào.", translation: "Cuối tuần chúng tôi đến công viên chụp ảnh." },
      { hanzi: "晚上有表演。", pinyin: "wǎnshang yǒu biǎoyǎn.", translation: "Tối nay có biểu diễn." },
      { hanzi: "他是一名运动员。", pinyin: "tā shì yì míng yùndòngyuán.", translation: "Anh ấy là một vận động viên." },
      { hanzi: "我们一起打羽毛球吧。", pinyin: "wǒmen yìqǐ dǎ yǔmáoqiú ba.", translation: "Chúng ta cùng chơi cầu lông nhé." },
      { hanzi: "这个节目很有意思。", pinyin: "zhè ge jiémù hěn yǒu yìsi.", translation: "Chương trình này rất thú vị." },
      { hanzi: "假期我打算去旅游。", pinyin: "jiàqī wǒ dǎsuàn qù lǚyóu.", translation: "Kỳ nghỉ tôi định đi du lịch." }
    ]
  },
  {
    courseId: "hsk3-10",
    courseTitle: "第10课 季节和环境",
    sentences: [
      { hanzi: "春天花都开了。", pinyin: "chūntiān huā dōu kāi le.", translation: "Mùa xuân hoa đều nở rồi." },
      { hanzi: "夏天很热，冬天很冷。", pinyin: "xiàtiān hěn rè, dōngtiān hěn lěng.", translation: "Mùa hè rất nóng, mùa đông rất lạnh." },
      { hanzi: "秋天的天气很凉快。", pinyin: "qiūtiān de tiānqì hěn liángkuai.", translation: "Thời tiết mùa thu rất mát." },
      { hanzi: "动物园里有大熊猫。", pinyin: "dòngwùyuán lǐ yǒu dàxióngmāo.", translation: "Trong sở thú có gấu trúc lớn." },
      { hanzi: "我们应该注意环境。", pinyin: "wǒmen yīnggāi zhùyì huánjìng.", translation: "Chúng ta nên chú ý đến môi trường." },
      { hanzi: "山上很漂亮。", pinyin: "shān shang hěn piàoliang.", translation: "Trên núi rất đẹp." }
    ]
  },
  {
    courseId: "hsk3-11",
    courseTitle: "第11课 把字句和被字句",
    sentences: [
      { hanzi: "请把门关上。", pinyin: "qǐng bǎ mén guān shàng.", translation: "Hãy đóng cửa lại." },
      { hanzi: "我把书放在桌子上。", pinyin: "wǒ bǎ shū fàng zài zhuōzi shang.", translation: "Tôi để sách lên bàn." },
      { hanzi: "他把杯子洗干净了。", pinyin: "tā bǎ bēizi xǐ gānjìng le.", translation: "Anh ấy đã rửa sạch cái cốc." },
      { hanzi: "我的手机被弟弟拿走了。", pinyin: "wǒ de shǒujī bèi dìdi ná zǒu le.", translation: "Điện thoại của tôi bị em trai lấy đi rồi." },
      { hanzi: "作业被老师检查了。", pinyin: "zuòyè bèi lǎoshī jiǎnchá le.", translation: "Bài tập đã được giáo viên kiểm tra." },
      { hanzi: "请把空调打开。", pinyin: "qǐng bǎ kōngtiáo dǎkāi.", translation: "Hãy bật điều hòa lên." }
    ]
  },
  {
    courseId: "hsk3-12",
    courseTitle: "第12课 复习和鼓励",
    sentences: [
      { hanzi: "如果你有问题，可以问我。", pinyin: "rúguǒ nǐ yǒu wèntí, kěyǐ wèn wǒ.", translation: "Nếu bạn có câu hỏi, có thể hỏi tôi." },
      { hanzi: "他不但会说汉语，而且说得很好。", pinyin: "tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn hǎo.", translation: "Anh ấy không chỉ biết nói tiếng Trung, mà còn nói rất tốt." },
      { hanzi: "只要认真练习，就会更好。", pinyin: "zhǐyào rènzhēn liànxí, jiù huì gèng hǎo.", translation: "Chỉ cần luyện tập nghiêm túc thì sẽ tốt hơn." },
      { hanzi: "我终于听懂了这个句子。", pinyin: "wǒ zhōngyú tīng dǒng le zhè ge jùzi.", translation: "Cuối cùng tôi đã nghe hiểu câu này." },
      { hanzi: "最近你的汉语水平提高了。", pinyin: "zuìjìn nǐ de Hànyǔ shuǐpíng tígāo le.", translation: "Gần đây trình độ tiếng Trung của bạn đã tiến bộ." },
      { hanzi: "坚持学习，你一定可以。", pinyin: "jiānchí xuéxí, nǐ yídìng kěyǐ.", translation: "Kiên trì học tập, bạn chắc chắn làm được." }
    ]
  }
];

// HSK2 sentence courses (original practice sentences)
const HSK2_SENTENCE_COURSES = [
  {
    courseId: "hsk2-01",
    courseTitle: "第1课 姓名和介绍",
    sentences: [
      { hanzi: "你姓什么？", pinyin: "nǐ xìng shénme?", translation: "Bạn họ gì?" },
      { hanzi: "我姓李，叫李明。", pinyin: "wǒ xìng Lǐ, jiào Lǐ Míng.", translation: "Tôi họ Lý, tên Lý Minh." },
      { hanzi: "请你介绍一下。", pinyin: "qǐng nǐ jièshào yíxià.", translation: "Bạn giới thiệu một chút nhé." },
      { hanzi: "这是我的姓名。", pinyin: "zhè shì wǒ de xìngmíng.", translation: "Đây là họ tên của tôi." },
      { hanzi: "他比我高。", pinyin: "tā bǐ wǒ gāo.", translation: "Anh ấy cao hơn tôi." },
      { hanzi: "那个女孩儿很高兴。", pinyin: "nà ge nǚháir hěn gāoxìng.", translation: "Cô bé kia rất vui." }
    ]
  },
  {
    courseId: "hsk2-02",
    courseTitle: "第2课 家庭和生日",
    sentences: [
      { hanzi: "我奶奶今年七十岁。", pinyin: "wǒ nǎinai jīnnián qīshí suì.", translation: "Bà nội tôi năm nay 70 tuổi." },
      { hanzi: "爷爷喜欢喝茶。", pinyin: "yéye xǐhuan hē chá.", translation: "Ông nội thích uống trà." },
      { hanzi: "这是我妻子。", pinyin: "zhè shì wǒ qīzi.", translation: "Đây là vợ tôi." },
      { hanzi: "她丈夫在医院工作。", pinyin: "tā zhàngfu zài yīyuàn gōngzuò.", translation: "Chồng cô ấy làm việc ở bệnh viện." },
      { hanzi: "今天是我的生日。", pinyin: "jīntiān shì wǒ de shēngrì.", translation: "Hôm nay là sinh nhật của tôi." },
      { hanzi: "生日快乐！", pinyin: "shēngrì kuàilè!", translation: "Sinh nhật vui vẻ!" }
    ]
  },
  {
    courseId: "hsk2-03",
    courseTitle: "第3课 颜色和衣服",
    sentences: [
      { hanzi: "我喜欢白色的衣服。", pinyin: "wǒ xǐhuan báisè de yīfu.", translation: "Tôi thích quần áo màu trắng." },
      { hanzi: "这条裤子是黑色的。", pinyin: "zhè tiáo kùzi shì hēisè de.", translation: "Chiếc quần này màu đen." },
      { hanzi: "你的书包是什么颜色？", pinyin: "nǐ de shūbāo shì shénme yánsè?", translation: "Cặp sách của bạn màu gì?" },
      { hanzi: "红色比绿色好看。", pinyin: "hóngsè bǐ lǜsè hǎokàn.", translation: "Màu đỏ đẹp hơn màu xanh lá." },
      { hanzi: "那件衣服不太贵。", pinyin: "nà jiàn yīfu bú tài guì.", translation: "Bộ quần áo kia không đắt lắm." },
      { hanzi: "我想买一条新裤子。", pinyin: "wǒ xiǎng mǎi yì tiáo xīn kùzi.", translation: "Tôi muốn mua một chiếc quần mới." }
    ]
  },
  {
    courseId: "hsk2-04",
    courseTitle: "第4课 问路和方向",
    sentences: [
      { hanzi: "请问，洗手间在哪儿？", pinyin: "qǐngwèn, xǐshǒujiān zài nǎr?", translation: "Xin hỏi, nhà vệ sinh ở đâu?" },
      { hanzi: "往左走。", pinyin: "wǎng zuǒ zǒu.", translation: "Đi về phía trái." },
      { hanzi: "商店在右边。", pinyin: "shāngdiàn zài yòubian.", translation: "Cửa hàng ở bên phải." },
      { hanzi: "饭馆在旁边。", pinyin: "fànguǎn zài pángbiān.", translation: "Nhà hàng ở bên cạnh." },
      { hanzi: "从这儿到车站远吗？", pinyin: "cóng zhèr dào chēzhàn yuǎn ma?", translation: "Từ đây đến nhà ga có xa không?" },
      { hanzi: "不远，走路就可以。", pinyin: "bù yuǎn, zǒulù jiù kěyǐ.", translation: "Không xa, đi bộ là được." }
    ]
  },
  {
    courseId: "hsk2-05",
    courseTitle: "第5课 出行安排",
    sentences: [
      { hanzi: "我们坐地铁去吧。", pinyin: "wǒmen zuò dìtiě qù ba.", translation: "Chúng ta đi tàu điện ngầm nhé." },
      { hanzi: "公交车比地铁慢。", pinyin: "gōngjiāochē bǐ dìtiě màn.", translation: "Xe buýt chậm hơn tàu điện ngầm." },
      { hanzi: "我在车站等你。", pinyin: "wǒ zài chēzhàn děng nǐ.", translation: "Tôi đợi bạn ở nhà ga." },
      { hanzi: "现在可以打车吗？", pinyin: "xiànzài kěyǐ dǎchē ma?", translation: "Bây giờ có thể bắt taxi không?" },
      { hanzi: "机场离这儿很远。", pinyin: "jīchǎng lí zhèr hěn yuǎn.", translation: "Sân bay cách đây rất xa." },
      { hanzi: "你买机票了吗？", pinyin: "nǐ mǎi jīpiào le ma?", translation: "Bạn mua vé máy bay chưa?" }
    ]
  },
  {
    courseId: "hsk2-06",
    courseTitle: "第6课 吃饭点餐",
    sentences: [
      { hanzi: "我们去饭馆吃饭吧。", pinyin: "wǒmen qù fànguǎn chīfàn ba.", translation: "Chúng ta đi nhà hàng ăn cơm nhé." },
      { hanzi: "我想喝咖啡。", pinyin: "wǒ xiǎng hē kāfēi.", translation: "Tôi muốn uống cà phê." },
      { hanzi: "绿茶还是奶茶？", pinyin: "lǜchá háishi nǎichá?", translation: "Trà xanh hay trà sữa?" },
      { hanzi: "我喜欢吃鱼，不喜欢吃肉。", pinyin: "wǒ xǐhuan chī yú, bù xǐhuan chī ròu.", translation: "Tôi thích ăn cá, không thích ăn thịt." },
      { hanzi: "请给我点一个菜。", pinyin: "qǐng gěi wǒ diǎn yí gè cài.", translation: "Làm ơn gọi giúp tôi một món." },
      { hanzi: "这个菜很好吃。", pinyin: "zhè ge cài hěn hǎochī.", translation: "Món này rất ngon." }
    ]
  },
  {
    courseId: "hsk2-07",
    courseTitle: "第7课 商场购物",
    sentences: [
      { hanzi: "商场里人很多。", pinyin: "shāngchǎng lǐ rén hěn duō.", translation: "Trong trung tâm mua sắm có rất nhiều người." },
      { hanzi: "这条裤子多少钱？", pinyin: "zhè tiáo kùzi duōshao qián?", translation: "Chiếc quần này bao nhiêu tiền?" },
      { hanzi: "太贵了，便宜一点儿吧。", pinyin: "tài guì le, piányi yìdiǎnr ba.", translation: "Đắt quá, rẻ hơn một chút nhé." },
      { hanzi: "我要买一个手表。", pinyin: "wǒ yào mǎi yí gè shǒubiǎo.", translation: "Tôi muốn mua một chiếc đồng hồ đeo tay." },
      { hanzi: "这个颜色不错。", pinyin: "zhè ge yánsè búcuò.", translation: "Màu này khá đẹp." },
      { hanzi: "我已经买好了。", pinyin: "wǒ yǐjīng mǎi hǎo le.", translation: "Tôi đã mua xong rồi." }
    ]
  },
  {
    courseId: "hsk2-08",
    courseTitle: "第8课 身体和看病",
    sentences: [
      { hanzi: "我今天身体不舒服。", pinyin: "wǒ jīntiān shēntǐ bù shūfu.", translation: "Hôm nay người tôi không khỏe." },
      { hanzi: "我头疼。", pinyin: "wǒ tóu téng.", translation: "Tôi bị đau đầu." },
      { hanzi: "你去药店买药吧。", pinyin: "nǐ qù yàodiàn mǎi yào ba.", translation: "Bạn đến hiệu thuốc mua thuốc đi." },
      { hanzi: "多喝水，多休息。", pinyin: "duō hē shuǐ, duō xiūxi.", translation: "Uống nhiều nước, nghỉ ngơi nhiều hơn." },
      { hanzi: "你现在怎么样？", pinyin: "nǐ xiànzài zěnmeyàng?", translation: "Bây giờ bạn thế nào?" },
      { hanzi: "我好一点儿了。", pinyin: "wǒ hǎo yìdiǎnr le.", translation: "Tôi đã khá hơn một chút rồi." }
    ]
  },
  {
    courseId: "hsk2-09",
    courseTitle: "第9课 学习和考试",
    sentences: [
      { hanzi: "明天我们有考试。", pinyin: "míngtiān wǒmen yǒu kǎoshì.", translation: "Ngày mai chúng tôi có bài kiểm tra." },
      { hanzi: "请打开本子。", pinyin: "qǐng dǎkāi běnzi.", translation: "Hãy mở vở ra." },
      { hanzi: "这个词是什么意思？", pinyin: "zhè ge cí shì shénme yìsi?", translation: "Từ này nghĩa là gì?" },
      { hanzi: "老师教我们写汉字。", pinyin: "lǎoshī jiāo wǒmen xiě hànzì.", translation: "Giáo viên dạy chúng tôi viết chữ Hán." },
      { hanzi: "教室里人很多。", pinyin: "jiàoshì lǐ rén hěn duō.", translation: "Trong lớp học có rất nhiều người." },
      { hanzi: "我已经写完了。", pinyin: "wǒ yǐjīng xiě wán le.", translation: "Tôi đã viết xong rồi." }
    ]
  },
  {
    courseId: "hsk2-10",
    courseTitle: "第10课 爱好和运动",
    sentences: [
      { hanzi: "我的爱好是跑步。", pinyin: "wǒ de àihào shì pǎobù.", translation: "Sở thích của tôi là chạy bộ." },
      { hanzi: "他经常打篮球。", pinyin: "tā jīngcháng dǎ lánqiú.", translation: "Anh ấy thường xuyên chơi bóng rổ." },
      { hanzi: "我们下午踢足球吧。", pinyin: "wǒmen xiàwǔ tī zúqiú ba.", translation: "Chiều nay chúng ta đá bóng nhé." },
      { hanzi: "你会游泳吗？", pinyin: "nǐ huì yóuyǒng ma?", translation: "Bạn biết bơi không?" },
      { hanzi: "她喜欢跳舞。", pinyin: "tā xǐhuan tiàowǔ.", translation: "Cô ấy thích nhảy múa." },
      { hanzi: "运动对身体很好。", pinyin: "yùndòng duì shēntǐ hěn hǎo.", translation: "Vận động rất tốt cho sức khỏe." }
    ]
  },
  {
    courseId: "hsk2-11",
    courseTitle: "第11课 天气和旅游",
    sentences: [
      { hanzi: "今天是晴天。", pinyin: "jīntiān shì qíngtiān.", translation: "Hôm nay trời nắng." },
      { hanzi: "外面阴天，可能下雨。", pinyin: "wàimiàn yīntiān, kěnéng xià yǔ.", translation: "Bên ngoài trời âm u, có thể mưa." },
      { hanzi: "我们准备去旅游。", pinyin: "wǒmen zhǔnbèi qù lǚyóu.", translation: "Chúng tôi chuẩn bị đi du lịch." },
      { hanzi: "你买门票了吗？", pinyin: "nǐ mǎi ménpiào le ma?", translation: "Bạn mua vé vào cửa chưa?" },
      { hanzi: "飞机快要来了。", pinyin: "fēijī kuàiyào lái le.", translation: "Máy bay sắp đến rồi." },
      { hanzi: "这次旅游很有意思。", pinyin: "zhè cì lǚyóu hěn yǒu yìsi.", translation: "Chuyến du lịch lần này rất thú vị." }
    ]
  },
  {
    courseId: "hsk2-12",
    courseTitle: "第12课 原因和复习",
    sentences: [
      { hanzi: "因为下雨，所以我没有出门。", pinyin: "yīnwèi xià yǔ, suǒyǐ wǒ méiyǒu chūmén.", translation: "Vì trời mưa nên tôi không ra ngoài." },
      { hanzi: "虽然很累，但是我很高兴。", pinyin: "suīrán hěn lèi, dànshì wǒ hěn gāoxìng.", translation: "Tuy rất mệt nhưng tôi rất vui." },
      { hanzi: "你为什么没有来？", pinyin: "nǐ wèi shénme méiyǒu lái?", translation: "Sao bạn không đến?" },
      { hanzi: "我已经告诉他了。", pinyin: "wǒ yǐjīng gàosu tā le.", translation: "Tôi đã nói với anh ấy rồi." },
      { hanzi: "我希望你明天能来。", pinyin: "wǒ xīwàng nǐ míngtiān néng lái.", translation: "Tôi hy vọng ngày mai bạn đến được." },
      { hanzi: "加油，再学习一会儿！", pinyin: "jiāyóu, zài xuéxí yíhuìr!", translation: "Cố lên, học thêm một lúc nữa nhé!" }
    ]
  }
];

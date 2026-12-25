// English A1-A2 grammar notes for Vietnamese learners
// Original study notes: tenses and basic structures
const EN_GRAMMAR = {
  tenses: [
    {
      id: "present-simple",
      title: "Thì hiện tại đơn",
      titleEn: "Present Simple",
      use: "Dùng cho thói quen, sự thật, lịch trình và sở thích.",
      formulas: [
        { label: "Khẳng định", pattern: "S + V / V-s/es" },
        { label: "Phủ định", pattern: "S + do/does not + V" },
        { label: "Câu hỏi", pattern: "Do/Does + S + V?" }
      ],
      signals: ["always", "usually", "often", "sometimes", "never", "every day", "on Mondays"],
      examples: [
        { en: "I get up at six.", vi: "Tôi dậy lúc sáu giờ." },
        { en: "She works in a hospital.", vi: "Cô ấy làm việc ở bệnh viện." },
        { en: "They do not like coffee.", vi: "Họ không thích cà phê." },
        { en: "Does he live in Hanoi?", vi: "Anh ấy sống ở Hà Nội phải không?" }
      ],
      notes: [
        "Với he / she / it, động từ thêm -s hoặc -es: work → works, go → goes, study → studies.",
        "Động từ to be dùng am / is / are, không dùng do / does."
      ],
      mistakes: [
        { wrong: "He go to school.", right: "He goes to school.", note: "Ngôi thứ ba số ít cần -s/es." },
        { wrong: "She don't like tea.", right: "She doesn't like tea.", note: "Phủ định ngôi thứ ba dùng doesn't." }
      ]
    },
    {
      id: "present-continuous",
      title: "Thì hiện tại tiếp diễn",
      titleEn: "Present Continuous",
      use: "Dùng cho việc đang xảy ra lúc nói, hoặc kế hoạch đã sắp xếp gần.",
      formulas: [
        { label: "Khẳng định", pattern: "S + am/is/are + V-ing" },
        { label: "Phủ định", pattern: "S + am/is/are + not + V-ing" },
        { label: "Câu hỏi", pattern: "Am/Is/Are + S + V-ing?" }
      ],
      signals: ["now", "right now", "at the moment", "Look!", "Listen!", "today"],
      examples: [
        { en: "I am reading a book now.", vi: "Bây giờ tôi đang đọc sách." },
        { en: "They are playing football.", vi: "Họ đang chơi bóng đá." },
        { en: "She isn't cooking dinner.", vi: "Cô ấy không đang nấu bữa tối." },
        { en: "Are you listening?", vi: "Bạn có đang nghe không?" }
      ],
      notes: [
        "Một số động từ ít dùng ở tiếp diễn: like, want, know, need, understand.",
        "Kế hoạch gần: We are meeting Lan tomorrow."
      ],
      mistakes: [
        { wrong: "I reading now.", right: "I am reading now.", note: "Cần đủ am / is / are." },
        { wrong: "She is like music.", right: "She likes music.", note: "Like thường dùng hiện tại đơn." }
      ]
    },
    {
      id: "past-simple",
      title: "Thì quá khứ đơn",
      titleEn: "Past Simple",
      use: "Dùng cho việc đã xảy ra và kết thúc trong quá khứ, thường có mốc thời gian rõ.",
      formulas: [
        { label: "Khẳng định", pattern: "S + V2 / V-ed" },
        { label: "Phủ định", pattern: "S + did not + V" },
        { label: "Câu hỏi", pattern: "Did + S + V?" }
      ],
      signals: ["yesterday", "last week", "ago", "in 2020", "when I was young"],
      examples: [
        { en: "I visited my grandmother yesterday.", vi: "Hôm qua tôi đã thăm bà." },
        { en: "She went to Da Nang last summer.", vi: "Mùa hè năm ngoái cô ấy đã đi Đà Nẵng." },
        { en: "We didn't watch TV last night.", vi: "Tối qua chúng tôi không xem TV." },
        { en: "Did you see that film?", vi: "Bạn đã xem bộ phim đó chưa?" }
      ],
      notes: [
        "Động từ có quy tắc thêm -ed: play → played, study → studied.",
        "Động từ bất quy tắc cần nhớ: go → went, see → saw, eat → ate, have → had.",
        "Sau did / didn't, động từ về dạng nguyên mẫu: Did you go? không phải Did you went?"
      ],
      mistakes: [
        { wrong: "I go to Hue yesterday.", right: "I went to Hue yesterday.", note: "Có mốc quá khứ thì dùng V2." },
        { wrong: "Did she went home?", right: "Did she go home?", note: "Sau did dùng động từ nguyên mẫu." }
      ]
    },
    {
      id: "past-continuous",
      title: "Thì quá khứ tiếp diễn",
      titleEn: "Past Continuous",
      use: "Dùng cho việc đang diễn ra tại một thời điểm trong quá khứ, hoặc việc đang xảy ra thì có việc khác xen vào.",
      formulas: [
        { label: "Khẳng định", pattern: "S + was/were + V-ing" },
        { label: "Phủ định", pattern: "S + was/were + not + V-ing" },
        { label: "Câu hỏi", pattern: "Was/Were + S + V-ing?" }
      ],
      signals: ["at 8 p.m. yesterday", "while", "when", "all morning"],
      examples: [
        { en: "I was cooking at 7 p.m. yesterday.", vi: "Lúc 7 giờ tối qua tôi đang nấu ăn." },
        { en: "They were waiting for the bus.", vi: "Họ đang đợi xe buýt." },
        { en: "She wasn't sleeping when I called.", vi: "Khi tôi gọi, cô ấy không đang ngủ." },
        { en: "While I was reading, the phone rang.", vi: "Trong lúc tôi đang đọc, điện thoại reo." }
      ],
      notes: [
        "I / he / she / it dùng was. You / we / they dùng were.",
        "When + quá khứ đơn thường là việc xen vào; while + quá khứ tiếp diễn là việc đang diễn ra."
      ],
      mistakes: [
        { wrong: "I were watching TV.", right: "I was watching TV.", note: "I đi với was." },
        { wrong: "While I cooked, he arrived.", right: "While I was cooking, he arrived.", note: "While thường đi với tiếp diễn." }
      ]
    },
    {
      id: "present-perfect",
      title: "Thì hiện tại hoàn thành",
      titleEn: "Present Perfect",
      use: "Dùng cho việc đã xảy ra nhưng còn liên quan đến hiện tại: kinh nghiệm, kết quả vừa xong, hoặc việc bắt đầu từ quá khứ đến nay.",
      formulas: [
        { label: "Khẳng định", pattern: "S + have/has + V3 / V-ed" },
        { label: "Phủ định", pattern: "S + have/has not + V3" },
        { label: "Câu hỏi", pattern: "Have/Has + S + V3?" }
      ],
      signals: ["already", "yet", "just", "ever", "never", "since", "for", "so far"],
      examples: [
        { en: "I have visited Hue twice.", vi: "Tôi đã đến Huế hai lần." },
        { en: "She has just finished her homework.", vi: "Cô ấy vừa làm xong bài tập." },
        { en: "They haven't arrived yet.", vi: "Họ vẫn chưa đến." },
        { en: "Have you ever eaten pho?", vi: "Bạn đã từng ăn phở chưa?" }
      ],
      notes: [
        "He / she / it dùng has. I / you / we / they dùng have.",
        "Already thường ở câu khẳng định; yet thường ở phủ định và câu hỏi.",
        "Since + mốc bắt đầu: since 2020. For + khoảng thời gian: for three years."
      ],
      mistakes: [
        { wrong: "I have saw that film.", right: "I have seen that film.", note: "Sau have/has dùng V3." },
        { wrong: "She have finished.", right: "She has finished.", note: "She đi với has." }
      ]
    },
    {
      id: "future-will",
      title: "Tương lai với will",
      titleEn: "Future with will",
      use: "Dùng cho quyết định ngay lúc nói, lời hứa, dự đoán, hoặc đề nghị giúp.",
      formulas: [
        { label: "Khẳng định", pattern: "S + will + V" },
        { label: "Phủ định", pattern: "S + will not / won't + V" },
        { label: "Câu hỏi", pattern: "Will + S + V?" }
      ],
      signals: ["tomorrow", "next week", "I think", "probably", "I promise"],
      examples: [
        { en: "I will call you tonight.", vi: "Tối nay tôi sẽ gọi cho bạn." },
        { en: "It will rain tomorrow.", vi: "Ngày mai trời sẽ mưa." },
        { en: "She won't come to the party.", vi: "Cô ấy sẽ không đến bữa tiệc." },
        { en: "Will you help me?", vi: "Bạn sẽ giúp tôi chứ?" }
      ],
      notes: [
        "Sau will luôn dùng động từ nguyên mẫu: will go, không phải will goes.",
        "Won't = will not."
      ],
      mistakes: [
        { wrong: "He will goes home.", right: "He will go home.", note: "Sau will không thêm -s." },
        { wrong: "I will to study.", right: "I will study.", note: "Sau will không có to." }
      ]
    },
    {
      id: "future-going-to",
      title: "Tương lai với be going to",
      titleEn: "Future with be going to",
      use: "Dùng cho kế hoạch đã định trước, hoặc dự đoán dựa trên dấu hiệu đang thấy.",
      formulas: [
        { label: "Khẳng định", pattern: "S + am/is/are going to + V" },
        { label: "Phủ định", pattern: "S + am/is/are not going to + V" },
        { label: "Câu hỏi", pattern: "Am/Is/Are + S + going to + V?" }
      ],
      signals: ["tonight", "this weekend", "Look!", "I've decided"],
      examples: [
        { en: "I am going to visit my aunt this weekend.", vi: "Cuối tuần này tôi định thăm dì." },
        { en: "They are going to buy a new car.", vi: "Họ định mua một chiếc xe mới." },
        { en: "Look at those clouds! It is going to rain.", vi: "Nhìn mây kìa! Trời sắp mưa." },
        { en: "Are you going to study tonight?", vi: "Tối nay bạn định học phải không?" }
      ],
      notes: [
        "Will: quyết định lúc nói. Going to: kế hoạch đã có từ trước.",
        "Ví dụ: The phone is ringing. I'll answer it. / I've bought tickets. I'm going to see the film."
      ],
      mistakes: [
        { wrong: "I going to cook.", right: "I am going to cook.", note: "Cần am / is / are." },
        { wrong: "She is going to cooking.", right: "She is going to cook.", note: "Sau going to dùng động từ nguyên mẫu." }
      ]
    },
    {
      id: "tense-compare",
      title: "So sánh nhanh các thì",
      titleEn: "Tense comparison",
      use: "Chọn thì theo thời điểm và ý nghĩa, không chỉ theo từ dịch tiếng Việt.",
      formulas: [
        { label: "Thói quen / sự thật", pattern: "Present Simple: I drink tea every morning." },
        { label: "Đang xảy ra", pattern: "Present Continuous: I am drinking tea now." },
        { label: "Đã xong, có mốc quá khứ", pattern: "Past Simple: I drank tea yesterday." },
        { label: "Kinh nghiệm / còn liên quan hiện tại", pattern: "Present Perfect: I have drunk this tea before." },
        { label: "Kế hoạch đã định", pattern: "Going to: I am going to drink tea after class." },
        { label: "Quyết định / dự đoán", pattern: "Will: I will drink tea later." }
      ],
      signals: ["every day → hiện tại đơn", "now → hiện tại tiếp diễn", "yesterday → quá khứ đơn", "already → hiện tại hoàn thành"],
      examples: [
        { en: "She usually walks to school.", vi: "Cô ấy thường đi bộ đến trường." },
        { en: "She is walking to school now.", vi: "Bây giờ cô ấy đang đi bộ đến trường." },
        { en: "She walked to school yesterday.", vi: "Hôm qua cô ấy đã đi bộ đến trường." },
        { en: "She has already walked to school today.", vi: "Hôm nay cô ấy đã đi bộ đến trường rồi." }
      ],
      notes: [
        "Cùng một động từ walk, đổi thì thì đổi ý: thói quen, đang làm, đã làm, hoặc đã xong."
      ],
      mistakes: [
        { wrong: "I am go to school every day.", right: "I go to school every day.", note: "Thói quen dùng hiện tại đơn." }
      ]
    }
  ],
  structures: [
    {
      id: "to-be",
      title: "Động từ to be",
      titleEn: "am / is / are",
      use: "Dùng để nói về tên, tuổi, nghề, tính chất, nơi chốn và cảm xúc.",
      formulas: [
        { label: "Hiện tại", pattern: "I am · he/she/it is · you/we/they are" },
        { label: "Quá khứ", pattern: "I/he/she/it was · you/we/they were" },
        { label: "Phủ định", pattern: "am/is/are/was/were + not" }
      ],
      signals: ["I am a student", "She is happy", "They are at home"],
      examples: [
        { en: "I am twenty years old.", vi: "Tôi hai mươi tuổi." },
        { en: "Lan is a teacher.", vi: "Lan là giáo viên." },
        { en: "We are not tired.", vi: "Chúng tôi không mệt." },
        { en: "Were you at home yesterday?", vi: "Hôm qua bạn có ở nhà không?" }
      ],
      notes: [
        "To be không cần do / does / did trong câu hỏi và phủ định.",
        "I'm = I am, isn't = is not, aren't = are not, wasn't = was not, weren't = were not."
      ],
      mistakes: [
        { wrong: "She is go to school.", right: "She goes to school. / She is going to school.", note: "To be không đứng trước động từ thường ở hiện tại đơn." }
      ]
    },
    {
      id: "pronouns",
      title: "Đại từ và tính từ sở hữu",
      titleEn: "Pronouns and possessives",
      use: "Đại từ thay cho danh từ. Tính từ sở hữu đứng trước danh từ để nói của ai.",
      formulas: [
        { label: "Chủ ngữ", pattern: "I, you, he, she, it, we, they" },
        { label: "Tân ngữ", pattern: "me, you, him, her, it, us, them" },
        { label: "Tính từ sở hữu", pattern: "my, your, his, her, its, our, their" },
        { label: "Đại từ sở hữu", pattern: "mine, yours, his, hers, ours, theirs" }
      ],
      signals: ["my book", "This is mine", "Give it to her"],
      examples: [
        { en: "She is my sister.", vi: "Cô ấy là chị/em gái tôi." },
        { en: "Please help him.", vi: "Làm ơn giúp anh ấy." },
        { en: "This bag is hers.", vi: "Cái túi này là của cô ấy." },
        { en: "Our house is near the park.", vi: "Nhà chúng tôi gần công viên." }
      ],
      notes: [
        "His dùng cho nam, her dùng cho nữ. Its là của nó, it's = it is.",
        "Tính từ sở hữu + danh từ: my phone. Đại từ sở hữu đứng một mình: This phone is mine."
      ],
      mistakes: [
        { wrong: "This is mine book.", right: "This is my book.", note: "Trước danh từ dùng my, không dùng mine." },
        { wrong: "Its a nice day.", right: "It's a nice day.", note: "It's = it is. Its = của nó." }
      ]
    },
    {
      id: "articles",
      title: "Mạo từ a / an / the",
      titleEn: "Articles",
      use: "A/an dùng khi nói một người hoặc vật chưa xác định. The dùng khi người nghe đã biết đang nói về cái nào.",
      formulas: [
        { label: "a", pattern: "a + phụ âm: a book, a university" },
        { label: "an", pattern: "an + nguyên âm: an apple, an hour" },
        { label: "the", pattern: "the + người/vật đã xác định: the book on the table" }
      ],
      signals: ["a / an = một", "the = cái/người đó"],
      examples: [
        { en: "I have a cat.", vi: "Tôi có một con mèo." },
        { en: "She is an engineer.", vi: "Cô ấy là kỹ sư." },
        { en: "The cat is sleeping.", vi: "Con mèo đó đang ngủ." },
        { en: "Open the door, please.", vi: "Làm ơn mở cửa." }
      ],
      notes: [
        "Chọn a/an theo âm, không chỉ theo chữ: a university /juː/, an hour /aʊə/.",
        "Không dùng a/an với danh từ số nhiều hoặc không đếm được: water, rice, information."
      ],
      mistakes: [
        { wrong: "She is a engineer.", right: "She is an engineer.", note: "Engineer bắt đầu bằng nguyên âm." },
        { wrong: "I like the music. (nói chung)", right: "I like music.", note: "Sở thích chung thường không dùng the." }
      ]
    },
    {
      id: "plurals",
      title: "Danh từ số nhiều",
      titleEn: "Plural nouns",
      use: "Số nhiều thường thêm -s. Một số danh từ đổi dạng hoặc giữ nguyên.",
      formulas: [
        { label: "Thường", pattern: "book → books, bag → bags" },
        { label: "-es", pattern: "bus → buses, watch → watches, box → boxes" },
        { label: "y → ies", pattern: "city → cities, baby → babies" },
        { label: "Bất quy tắc", pattern: "man → men, child → children, person → people" }
      ],
      signals: ["two", "many", "these", "those"],
      examples: [
        { en: "There are three books on the desk.", vi: "Có ba quyển sách trên bàn." },
        { en: "The children are in the garden.", vi: "Bọn trẻ đang ở trong vườn." },
        { en: "I need two boxes.", vi: "Tôi cần hai cái hộp." },
        { en: "Those cities are big.", vi: "Những thành phố đó lớn." }
      ],
      notes: [
        "Danh từ không đếm được không thêm -s: water, rice, money, advice.",
        "A pair of: shoes, glasses, trousers thường đi với số nhiều."
      ],
      mistakes: [
        { wrong: "two childs", right: "two children", note: "Child có số nhiều bất quy tắc." },
        { wrong: "many informations", right: "much information", note: "Information không đếm được." }
      ]
    },
    {
      id: "this-that",
      title: "This / that / these / those",
      titleEn: "Demonstratives",
      use: "Chỉ người hoặc vật gần/xa, số ít/số nhiều.",
      formulas: [
        { label: "Gần, số ít", pattern: "this + danh từ số ít" },
        { label: "Xa, số ít", pattern: "that + danh từ số ít" },
        { label: "Gần, số nhiều", pattern: "these + danh từ số nhiều" },
        { label: "Xa, số nhiều", pattern: "those + danh từ số nhiều" }
      ],
      signals: ["this", "that", "these", "those"],
      examples: [
        { en: "This is my phone.", vi: "Đây là điện thoại của tôi." },
        { en: "That house is old.", vi: "Ngôi nhà kia cũ." },
        { en: "These apples are sweet.", vi: "Những quả táo này ngọt." },
        { en: "Those students are from Hue.", vi: "Những học sinh kia đến từ Huế." }
      ],
      notes: [
        "This/that đi với is. These/those đi với are."
      ],
      mistakes: [
        { wrong: "This books are new.", right: "These books are new.", note: "Số nhiều dùng these." }
      ]
    },
    {
      id: "there-is",
      title: "There is / There are",
      titleEn: "There is / There are",
      use: "Dùng để nói có ai hoặc có cái gì ở một nơi.",
      formulas: [
        { label: "Số ít / không đếm được", pattern: "There is + danh từ" },
        { label: "Số nhiều", pattern: "There are + danh từ số nhiều" },
        { label: "Quá khứ", pattern: "There was / There were" }
      ],
      signals: ["there is", "there are", "Is there...?", "Are there...?"],
      examples: [
        { en: "There is a supermarket near my house.", vi: "Gần nhà tôi có một siêu thị." },
        { en: "There are two parks in this town.", vi: "Trong thị trấn này có hai công viên." },
        { en: "There isn't any milk.", vi: "Không còn sữa." },
        { en: "Are there any chairs in the room?", vi: "Trong phòng có ghế không?" }
      ],
      notes: [
        "There is/are khác they are. There is a book = có một quyển sách."
      ],
      mistakes: [
        { wrong: "There is two cats.", right: "There are two cats.", note: "Số nhiều dùng there are." }
      ]
    },
    {
      id: "have-got",
      title: "Have / Have got",
      titleEn: "Have and have got",
      use: "Dùng để nói về sở hữu, quan hệ, hoặc đặc điểm.",
      formulas: [
        { label: "Have", pattern: "I/you/we/they have · he/she/it has" },
        { label: "Have got", pattern: "I/you/we/they have got · he/she/it has got" },
        { label: "Câu hỏi have got", pattern: "Have/Has + S + got...?" }
      ],
      signals: ["have a car", "has got a brother", "Have you got...?"],
      examples: [
        { en: "I have a small dog.", vi: "Tôi có một con chó nhỏ." },
        { en: "She has got two brothers.", vi: "Cô ấy có hai anh/em trai." },
        { en: "We don't have a car.", vi: "Chúng tôi không có ô tô." },
        { en: "Has he got a bike?", vi: "Anh ấy có xe đạp không?" }
      ],
      notes: [
        "Have got phổ biến trong tiếng Anh Anh, nghĩa giống have khi nói sở hữu.",
        "Have breakfast / have a shower không đổi thành have got."
      ],
      mistakes: [
        { wrong: "She have a cat.", right: "She has a cat.", note: "She đi với has." }
      ]
    },
    {
      id: "can",
      title: "Can / Can't",
      titleEn: "Ability and permission",
      use: "Can nói về khả năng hoặc xin phép. Can't nói không thể hoặc không được phép.",
      formulas: [
        { label: "Khẳng định", pattern: "S + can + V" },
        { label: "Phủ định", pattern: "S + cannot / can't + V" },
        { label: "Câu hỏi", pattern: "Can + S + V?" }
      ],
      signals: ["can swim", "Can I...?", "can't"],
      examples: [
        { en: "I can speak English.", vi: "Tôi có thể nói tiếng Anh." },
        { en: "She can't drive.", vi: "Cô ấy không biết lái xe." },
        { en: "Can I sit here?", vi: "Tôi ngồi đây được không?" },
        { en: "Can you help me, please?", vi: "Bạn giúp tôi được không?" }
      ],
      notes: [
        "Sau can luôn dùng động từ nguyên mẫu, không thêm to và không thêm -s."
      ],
      mistakes: [
        { wrong: "He cans swim.", right: "He can swim.", note: "Can không thêm -s." },
        { wrong: "I can to cook.", right: "I can cook.", note: "Sau can không có to." }
      ]
    },
    {
      id: "modals-duty",
      title: "Must / have to / should",
      titleEn: "Obligation and advice",
      use: "Must và have to nói về việc bắt buộc. Should nói về lời khuyên.",
      formulas: [
        { label: "Must", pattern: "S + must + V" },
        { label: "Have to", pattern: "S + have/has to + V" },
        { label: "Should", pattern: "S + should + V" }
      ],
      signals: ["must", "have to", "should", "shouldn't"],
      examples: [
        { en: "You must wear a helmet.", vi: "Bạn phải đội mũ bảo hiểm." },
        { en: "I have to get up early.", vi: "Tôi phải dậy sớm." },
        { en: "She should drink more water.", vi: "Cô ấy nên uống nhiều nước hơn." },
        { en: "You shouldn't eat too much sugar.", vi: "Bạn không nên ăn quá nhiều đường." }
      ],
      notes: [
        "Mustn't = không được làm. Don't have to = không cần làm, không bắt buộc.",
        "Must I...? ít dùng; câu hỏi thường dùng Do I have to...?"
      ],
      mistakes: [
        { wrong: "You must to go.", right: "You must go.", note: "Sau must không có to." },
        { wrong: "She shoulds rest.", right: "She should rest.", note: "Should không thêm -s." }
      ]
    },
    {
      id: "imperatives",
      title: "Câu mệnh lệnh",
      titleEn: "Imperatives",
      use: "Dùng để yêu cầu, hướng dẫn, mời, hoặc cảnh báo. Thường không có chủ ngữ.",
      formulas: [
        { label: "Khẳng định", pattern: "V: Open the window." },
        { label: "Phủ định", pattern: "Don't + V: Don't run." },
        { label: "Lịch sự", pattern: "Please + V / V + please" }
      ],
      signals: ["Please", "Don't", "Let's"],
      examples: [
        { en: "Sit down, please.", vi: "Làm ơn ngồi xuống." },
        { en: "Don't be late.", vi: "Đừng đến muộn." },
        { en: "Let's go home.", vi: "Chúng ta về nhà thôi." },
        { en: "Turn left at the bank.", vi: "Rẽ trái ở ngân hàng." }
      ],
      notes: [
        "Let's = Let us, dùng để rủ cùng làm việc gì."
      ],
      mistakes: [
        { wrong: "Don't to talk.", right: "Don't talk.", note: "Sau don't dùng động từ nguyên mẫu." }
      ]
    },
    {
      id: "questions",
      title: "Câu hỏi Yes/No và câu hỏi Wh-",
      titleEn: "Questions",
      use: "Câu hỏi Yes/No trả lời có/không. Câu hỏi Wh- hỏi thông tin: who, what, where, when, why, how.",
      formulas: [
        { label: "Với to be", pattern: "Am/Is/Are + S + ...?" },
        { label: "Với động từ thường", pattern: "Do/Does/Did + S + V?" },
        { label: "Wh-", pattern: "Wh- + trợ động từ + S + V?" }
      ],
      signals: ["Do you...?", "Where is...?", "What time...?", "How much...?"],
      examples: [
        { en: "Are you a student?", vi: "Bạn là học sinh phải không?" },
        { en: "Do they live here?", vi: "Họ sống ở đây phải không?" },
        { en: "Where does she work?", vi: "Cô ấy làm việc ở đâu?" },
        { en: "What did you buy?", vi: "Bạn đã mua gì?" }
      ],
      notes: [
        "Who làm chủ ngữ thì không cần do/does: Who lives here?",
        "How much hỏi giá hoặc lượng không đếm được. How many hỏi số lượng đếm được."
      ],
      mistakes: [
        { wrong: "Where she works?", right: "Where does she work?", note: "Câu hỏi cần trợ động từ." },
        { wrong: "Did you went home?", right: "Did you go home?", note: "Sau did dùng động từ nguyên mẫu." }
      ]
    },
    {
      id: "negatives",
      title: "Câu phủ định",
      titleEn: "Negatives",
      use: "Phủ định tùy loại động từ: to be, động từ thường, hoặc động từ khuyết thiếu.",
      formulas: [
        { label: "To be", pattern: "S + am/is/are/was/were + not" },
        { label: "Hiện tại đơn", pattern: "S + do/does not + V" },
        { label: "Quá khứ đơn", pattern: "S + did not + V" },
        { label: "Can / will / must", pattern: "S + can't / won't / mustn't + V" }
      ],
      signals: ["not", "don't", "doesn't", "didn't", "never"],
      examples: [
        { en: "I am not hungry.", vi: "Tôi không đói." },
        { en: "He doesn't eat meat.", vi: "Anh ấy không ăn thịt." },
        { en: "We didn't see the film.", vi: "Chúng tôi không xem bộ phim đó." },
        { en: "She never drinks coffee.", vi: "Cô ấy không bao giờ uống cà phê." }
      ],
      notes: [
        "Never đã mang nghĩa phủ định, không thêm don't: She never drinks, không phải She doesn't never drink."
      ],
      mistakes: [
        { wrong: "I no like it.", right: "I don't like it.", note: "Phủ định động từ thường cần don't/doesn't." }
      ]
    },
    {
      id: "prepositions",
      title: "Giới từ thời gian và nơi chốn",
      titleEn: "in / on / at",
      use: "In, on, at dùng cho cả thời gian và nơi chốn, nhưng quy tắc khác nhau.",
      formulas: [
        { label: "Thời gian in", pattern: "in + tháng/năm/buổi/mùa: in May, in 2024, in the morning" },
        { label: "Thời gian on", pattern: "on + ngày/thứ: on Monday, on 12 May" },
        { label: "Thời gian at", pattern: "at + giờ/mốc: at 7 o'clock, at night, at the weekend" },
        { label: "Nơi chốn", pattern: "in a room · on the table · at the station" }
      ],
      signals: ["in", "on", "at", "under", "next to", "between", "behind"],
      examples: [
        { en: "The meeting is at 9 a.m. on Monday.", vi: "Cuộc họp lúc 9 giờ sáng thứ Hai." },
        { en: "My birthday is in June.", vi: "Sinh nhật tôi vào tháng Sáu." },
        { en: "The keys are on the table.", vi: "Chìa khóa ở trên bàn." },
        { en: "She is waiting at the bus stop.", vi: "Cô ấy đang đợi ở trạm xe buýt." }
      ],
      notes: [
        "In the morning / afternoon / evening, nhưng at night.",
        "On the bus / train, nhưng in the car."
      ],
      mistakes: [
        { wrong: "I get up in 6 o'clock.", right: "I get up at 6 o'clock.", note: "Giờ dùng at." },
        { wrong: "See you in Monday.", right: "See you on Monday.", note: "Thứ trong tuần dùng on." }
      ]
    },
    {
      id: "some-any",
      title: "Some / any / much / many",
      titleEn: "Quantifiers",
      use: "Some/any nói một lượng không xác định. Many đi với danh từ đếm được, much đi với danh từ không đếm được.",
      formulas: [
        { label: "Some", pattern: "Thường ở câu khẳng định: some apples, some water" },
        { label: "Any", pattern: "Thường ở phủ định và câu hỏi: any milk, any friends" },
        { label: "Many / much", pattern: "many + đếm được · much + không đếm được" }
      ],
      signals: ["some", "any", "many", "much", "a lot of", "a few", "a little"],
      examples: [
        { en: "There are some eggs in the fridge.", vi: "Trong tủ lạnh có vài quả trứng." },
        { en: "Do you have any questions?", vi: "Bạn có câu hỏi nào không?" },
        { en: "How many students are there?", vi: "Có bao nhiêu học sinh?" },
        { en: "I don't have much time.", vi: "Tôi không có nhiều thời gian." }
      ],
      notes: [
        "A lot of dùng được với cả hai loại danh từ.",
        "A few + đếm được số nhiều. A little + không đếm được."
      ],
      mistakes: [
        { wrong: "How much apples?", right: "How many apples?", note: "Apples đếm được." },
        { wrong: "I don't have some money.", right: "I don't have any money.", note: "Phủ định thường dùng any." }
      ]
    },
    {
      id: "comparatives",
      title: "So sánh hơn và so sánh nhất",
      titleEn: "Comparatives and superlatives",
      use: "So sánh hơn để so hai người/vật. So sánh nhất để nói nổi bật trong một nhóm.",
      formulas: [
        { label: "Tính từ ngắn", pattern: "tall → taller → the tallest" },
        { label: "Tính từ dài", pattern: "beautiful → more beautiful → the most beautiful" },
        { label: "Bất quy tắc", pattern: "good → better → the best · bad → worse → the worst" }
      ],
      signals: ["than", "the ... in/of", "more", "most"],
      examples: [
        { en: "My bag is bigger than yours.", vi: "Túi của tôi to hơn túi của bạn." },
        { en: "This film is more interesting than that one.", vi: "Bộ phim này thú vị hơn bộ kia." },
        { en: "Lan is the tallest student in the class.", vi: "Lan là học sinh cao nhất lớp." },
        { en: "Today is better than yesterday.", vi: "Hôm nay tốt hơn hôm qua." }
      ],
      notes: [
        "Tính từ một âm tiết thường thêm -er/-est. Tính từ từ ba âm tiết trở lên dùng more/most.",
        "Happy → happier → the happiest."
      ],
      mistakes: [
        { wrong: "more taller", right: "taller", note: "Không dùng more với tính từ đã thêm -er." },
        { wrong: "the most best", right: "the best", note: "Best đã là so sánh nhất." }
      ]
    },
    {
      id: "gerund-infinitive",
      title: "Like + V-ing và want to + V",
      titleEn: "Gerunds and infinitives",
      use: "Sau like / love / hate / enjoy thường dùng V-ing. Sau want / need / would like thường dùng to + V.",
      formulas: [
        { label: "V-ing", pattern: "like / love / hate / enjoy + V-ing" },
        { label: "to + V", pattern: "want / need / would like + to + V" }
      ],
      signals: ["I like swimming", "I want to swim", "I'd like to..."],
      examples: [
        { en: "I like listening to music.", vi: "Tôi thích nghe nhạc." },
        { en: "She enjoys cooking.", vi: "Cô ấy thích nấu ăn." },
        { en: "We want to learn English.", vi: "Chúng tôi muốn học tiếng Anh." },
        { en: "Would you like to have some tea?", vi: "Bạn muốn uống trà không?" }
      ],
      notes: [
        "I'd like = I would like, lịch sự hơn I want."
      ],
      mistakes: [
        { wrong: "I like swim.", right: "I like swimming. / I like to swim.", note: "Sau like thường dùng V-ing." },
        { wrong: "I want learning.", right: "I want to learn.", note: "Sau want dùng to + V." }
      ]
    },
    {
      id: "frequency",
      title: "Trạng từ chỉ tần suất",
      titleEn: "Adverbs of frequency",
      use: "Nói việc xảy ra thường xuyên đến mức nào.",
      formulas: [
        { label: "Thứ tự", pattern: "always > usually > often > sometimes > rarely > never" },
        { label: "Với động từ thường", pattern: "S + trạng từ + V: I usually walk." },
        { label: "Với to be", pattern: "S + am/is/are + trạng từ: She is always late." }
      ],
      signals: ["always", "usually", "often", "sometimes", "never", "every day"],
      examples: [
        { en: "I always brush my teeth at night.", vi: "Tôi luôn đánh răng vào buổi tối." },
        { en: "He is usually busy on Mondays.", vi: "Thứ Hai anh ấy thường bận." },
        { en: "We sometimes eat out.", vi: "Thỉnh thoảng chúng tôi ăn ngoài." },
        { en: "They never drink soda.", vi: "Họ không bao giờ uống nước ngọt." }
      ],
      notes: [
        "Every day / once a week thường đứng cuối câu: I study English every day."
      ],
      mistakes: [
        { wrong: "I go always to school by bus.", right: "I always go to school by bus.", note: "Trạng từ tần suất đứng trước động từ thường." }
      ]
    },
    {
      id: "countable",
      title: "Danh từ đếm được và không đếm được",
      titleEn: "Countable and uncountable nouns",
      use: "Danh từ đếm được có số ít/số nhiều. Danh từ không đếm được không thêm -s và không đi với a/an.",
      formulas: [
        { label: "Đếm được", pattern: "a book, two books, many books" },
        { label: "Không đếm được", pattern: "water, rice, money, advice, information" },
        { label: "Đơn vị", pattern: "a glass of water, a bowl of rice, a piece of advice" }
      ],
      signals: ["a / an", "many", "much", "a piece of"],
      examples: [
        { en: "I bought two bottles of water.", vi: "Tôi đã mua hai chai nước." },
        { en: "There is some rice in the bowl.", vi: "Trong bát có một ít cơm." },
        { en: "Can I have a piece of cake?", vi: "Cho tôi một miếng bánh được không?" },
        { en: "She gave me some useful advice.", vi: "Cô ấy đã cho tôi vài lời khuyên hữu ích." }
      ],
      notes: [
        "Một số từ vừa đếm được vừa không, tùy nghĩa: a chicken / some chicken."
      ],
      mistakes: [
        { wrong: "a water", right: "some water / a glass of water", note: "Water không đếm được." }
      ]
    }
  ]
};

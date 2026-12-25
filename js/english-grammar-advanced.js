// English B1-B2 grammar notes for Vietnamese learners
// Original study notes: intermediate tenses and structures
EN_GRAMMAR.b1 = {
  tenses: [
    {
      id: "present-perfect-continuous",
      title: "Thì hiện tại hoàn thành tiếp diễn",
      titleEn: "Present Perfect Continuous",
      use: "Dùng cho việc bắt đầu trong quá khứ, kéo dài đến hiện tại, thường nhấn mạnh quá trình hoặc việc vừa mới dừng.",
      formulas: [
        { label: "Khẳng định", pattern: "S + have/has been + V-ing" },
        { label: "Phủ định", pattern: "S + have/has not been + V-ing" },
        { label: "Câu hỏi", pattern: "Have/Has + S + been + V-ing?" }
      ],
      signals: ["for", "since", "all day", "recently", "lately", "How long...?"],
      examples: [
        { en: "I have been studying English for two years.", vi: "Tôi đã học tiếng Anh được hai năm." },
        { en: "She has been waiting since 8 o'clock.", vi: "Cô ấy đã đợi từ 8 giờ." },
        { en: "They haven't been sleeping well lately.", vi: "Dạo này họ ngủ không ngon." },
        { en: "How long have you been working here?", vi: "Bạn làm việc ở đây bao lâu rồi?" }
      ],
      notes: [
        "Present Perfect nhấn kết quả: I have written three emails. Present Perfect Continuous nhấn quá trình: I have been writing emails all morning.",
        "Một số động từ như know, like, belong không dùng ở tiếp diễn."
      ],
      mistakes: [
        { wrong: "I am studying English for two years.", right: "I have been studying English for two years.", note: "Việc kéo dài đến hiện tại không dùng hiện tại tiếp diễn." },
        { wrong: "She has been knowing him for years.", right: "She has known him for years.", note: "Know không dùng ở tiếp diễn." }
      ]
    },
    {
      id: "past-perfect",
      title: "Thì quá khứ hoàn thành",
      titleEn: "Past Perfect",
      use: "Dùng cho việc đã xảy ra trước một mốc hoặc một việc khác trong quá khứ.",
      formulas: [
        { label: "Khẳng định", pattern: "S + had + V3 / V-ed" },
        { label: "Phủ định", pattern: "S + had not / hadn't + V3" },
        { label: "Câu hỏi", pattern: "Had + S + V3?" }
      ],
      signals: ["before", "after", "already", "by the time", "when", "until then"],
      examples: [
        { en: "When I arrived, the film had already started.", vi: "Khi tôi đến, bộ phim đã bắt đầu rồi." },
        { en: "She had left before I called.", vi: "Cô ấy đã đi trước khi tôi gọi." },
        { en: "We hadn't finished dinner by 8 p.m.", vi: "Đến 8 giờ tối chúng tôi vẫn chưa ăn xong." },
        { en: "Had you met him before the party?", vi: "Bạn đã gặp anh ấy trước bữa tiệc chưa?" }
      ],
      notes: [
        "Việc xảy ra trước dùng Past Perfect; việc xảy ra sau dùng Past Simple.",
        "After / before đôi khi đủ rõ, có thể dùng Past Simple: After she left, I called."
      ],
      mistakes: [
        { wrong: "When I arrived, the film already started.", right: "When I arrived, the film had already started.", note: "Việc xảy ra trước mốc quá khứ cần Past Perfect." }
      ]
    },
    {
      id: "used-to-would",
      title: "Used to và would",
      titleEn: "used to / would",
      use: "Used to nói thói quen hoặc trạng thái trong quá khứ, nay không còn. Would nói hành động lặp lại trong quá khứ.",
      formulas: [
        { label: "Used to", pattern: "S + used to + V" },
        { label: "Phủ định / câu hỏi", pattern: "S + didn't use to + V · Did + S + use to + V?" },
        { label: "Would", pattern: "S + would + V" }
      ],
      signals: ["used to", "didn't use to", "would", "when I was young", "every summer"],
      examples: [
        { en: "I used to live in Hue.", vi: "Trước đây tôi sống ở Huế." },
        { en: "She didn't use to like coffee.", vi: "Trước đây cô ấy không thích cà phê." },
        { en: "When we were children, we would play by the river.", vi: "Hồi nhỏ, chúng tôi thường chơi bên sông." },
        { en: "Did you use to walk to school?", vi: "Trước đây bạn có đi bộ đến trường không?" }
      ],
      notes: [
        "Would không dùng với trạng thái: I used to have a bike, không nói I would have a bike.",
        "Be used to + V-ing nghĩa là đã quen: I am used to getting up early."
      ],
      mistakes: [
        { wrong: "I use to live in Hue.", right: "I used to live in Hue.", note: "Quá khứ dùng used to." },
        { wrong: "Did you used to smoke?", right: "Did you use to smoke?", note: "Sau did dùng use to." }
      ]
    },
    {
      id: "future-continuous",
      title: "Thì tương lai tiếp diễn",
      titleEn: "Future Continuous",
      use: "Dùng cho việc sẽ đang diễn ra tại một thời điểm trong tương lai.",
      formulas: [
        { label: "Khẳng định", pattern: "S + will be + V-ing" },
        { label: "Phủ định", pattern: "S + will not / won't be + V-ing" },
        { label: "Câu hỏi", pattern: "Will + S + be + V-ing?" }
      ],
      signals: ["at this time tomorrow", "at 8 p.m. tonight", "this time next week"],
      examples: [
        { en: "This time tomorrow, I will be flying to Da Nang.", vi: "Giờ này ngày mai, tôi sẽ đang bay đi Đà Nẵng." },
        { en: "She won't be working on Sunday.", vi: "Chủ nhật cô ấy sẽ không làm việc." },
        { en: "Will you be using the car tonight?", vi: "Tối nay bạn có dùng xe không?" },
        { en: "At 9 p.m., they will be watching the match.", vi: "Lúc 9 giờ tối, họ sẽ đang xem trận đấu." }
      ],
      notes: [
        "Future Continuous khác will: will chỉ việc sẽ xảy ra; will be V-ing chỉ việc đang diễn ra tại một thời điểm tương lai."
      ],
      mistakes: [
        { wrong: "This time tomorrow I will fly.", right: "This time tomorrow I will be flying.", note: "Mốc giờ này ngày mai thường dùng tiếp diễn." }
      ]
    }
  ],
  structures: [
    {
      id: "first-conditional",
      title: "Câu điều kiện loại 1",
      titleEn: "First Conditional",
      use: "Dùng cho điều kiện có thể xảy ra ở hiện tại hoặc tương lai, và kết quả đi kèm.",
      formulas: [
        { label: "Công thức", pattern: "If + hiện tại đơn, will + V" },
        { label: "Đảo mệnh đề", pattern: "Will + V + if + hiện tại đơn" }
      ],
      signals: ["if", "unless", "when", "as soon as"],
      examples: [
        { en: "If it rains, we will stay at home.", vi: "Nếu trời mưa, chúng tôi sẽ ở nhà." },
        { en: "If you study hard, you will pass the exam.", vi: "Nếu bạn học chăm, bạn sẽ đậu kỳ thi." },
        { en: "Unless you hurry, you will miss the bus.", vi: "Nếu bạn không nhanh, bạn sẽ lỡ xe buýt." },
        { en: "I will call you if I arrive late.", vi: "Tôi sẽ gọi bạn nếu tôi đến muộn." }
      ],
      notes: [
        "Mệnh đề if không dùng will: If it will rain là sai.",
        "Unless = if not."
      ],
      mistakes: [
        { wrong: "If it will rain, we will stay home.", right: "If it rains, we will stay home.", note: "Sau if dùng hiện tại đơn." }
      ]
    },
    {
      id: "second-conditional",
      title: "Câu điều kiện loại 2",
      titleEn: "Second Conditional",
      use: "Dùng cho tình huống không thật ở hiện tại, hoặc lời khuyên giả định.",
      formulas: [
        { label: "Công thức", pattern: "If + quá khứ đơn, would + V" },
        { label: "Với to be", pattern: "If I were..., I would..." }
      ],
      signals: ["if", "would", "were", "If I were you"],
      examples: [
        { en: "If I had more time, I would learn Japanese.", vi: "Nếu tôi có nhiều thời gian hơn, tôi sẽ học tiếng Nhật." },
        { en: "If I were you, I would take a rest.", vi: "Nếu tôi là bạn, tôi sẽ nghỉ ngơi." },
        { en: "She would travel more if she earned more money.", vi: "Cô ấy sẽ đi du lịch nhiều hơn nếu kiếm được nhiều tiền hơn." },
        { en: "What would you do if you lost your phone?", vi: "Bạn sẽ làm gì nếu mất điện thoại?" }
      ],
      notes: [
        "Were dùng được với mọi ngôi trong văn viết trang trọng: If I were / If he were.",
        "Loại 2 không nói việc chắc xảy ra; nó nói giả định."
      ],
      mistakes: [
        { wrong: "If I would have time, I would help.", right: "If I had time, I would help.", note: "Mệnh đề if loại 2 dùng quá khứ đơn." }
      ]
    },
    {
      id: "passive-b1",
      title: "Câu bị động cơ bản",
      titleEn: "Passive voice",
      use: "Dùng khi muốn nhấn đối tượng chịu tác động, hoặc khi không cần nói ai làm.",
      formulas: [
        { label: "Hiện tại đơn", pattern: "S + am/is/are + V3" },
        { label: "Quá khứ đơn", pattern: "S + was/were + V3" },
        { label: "Tương lai / modal", pattern: "S + will / can / must + be + V3" }
      ],
      signals: ["is made", "was built", "will be sent", "by"],
      examples: [
        { en: "English is spoken in many countries.", vi: "Tiếng Anh được nói ở nhiều nước." },
        { en: "This bridge was built in 2010.", vi: "Cây cầu này được xây năm 2010." },
        { en: "The email will be sent tomorrow.", vi: "Email sẽ được gửi vào ngày mai." },
        { en: "The room must be cleaned today.", vi: "Căn phòng phải được dọn hôm nay." }
      ],
      notes: [
        "By + người/vật gây ra hành động chỉ dùng khi cần: The song was written by Trinh Cong Son.",
        "Động từ nội động như happen, arrive không dùng bị động."
      ],
      mistakes: [
        { wrong: "The letter sent yesterday.", right: "The letter was sent yesterday.", note: "Bị động cần be + V3." }
      ]
    },
    {
      id: "reported-statements",
      title: "Câu tường thuật dạng kể",
      titleEn: "Reported statements",
      use: "Dùng để kể lại lời người khác. Thì thường lùi một bậc, đại từ và trạng từ cũng đổi.",
      formulas: [
        { label: "Công thức", pattern: "S + said / told + (that) + mệnh đề" },
        { label: "Lùi thì", pattern: "am/is → was · will → would · can → could · have done → had done" }
      ],
      signals: ["said", "told me", "that", "the next day", "there"],
      examples: [
        { en: "Lan said that she was tired.", vi: "Lan nói rằng cô ấy mệt." },
        { en: "He told me he would call later.", vi: "Anh ấy bảo tôi rằng anh ấy sẽ gọi sau." },
        { en: "They said they had finished the work.", vi: "Họ nói họ đã làm xong việc." },
        { en: "Mai said she lived in Hanoi.", vi: "Mai nói cô ấy sống ở Hà Nội." }
      ],
      notes: [
        "Say không cần tân ngữ người: She said that... Tell cần tân ngữ: She told me that...",
        "Nếu sự việc vẫn đúng ở hiện tại, có thể giữ thì: He said he lives in Hue."
      ],
      mistakes: [
        { wrong: "She said me that she was busy.", right: "She told me that she was busy. / She said that she was busy.", note: "Say không đi với tân ngữ người." }
      ]
    },
    {
      id: "relative-defining",
      title: "Mệnh đề quan hệ xác định",
      titleEn: "Defining relative clauses",
      use: "Dùng để xác định người hoặc vật đang nói đến. Không có dấu phẩy.",
      formulas: [
        { label: "Người", pattern: "who / that" },
        { label: "Vật", pattern: "which / that" },
        { label: "Nơi chốn / sở hữu", pattern: "where / whose" }
      ],
      signals: ["who", "which", "that", "where", "whose"],
      examples: [
        { en: "The woman who lives next door is a doctor.", vi: "Người phụ nữ sống cạnh nhà là bác sĩ." },
        { en: "This is the book that I bought yesterday.", vi: "Đây là quyển sách tôi đã mua hôm qua." },
        { en: "That is the cafe where we first met.", vi: "Đó là quán cà phê nơi chúng tôi gặp nhau lần đầu." },
        { en: "I know a student whose father is a pilot.", vi: "Tôi biết một học sinh có bố là phi công." }
      ],
      notes: [
        "That dùng được cho người và vật trong mệnh đề xác định.",
        "Khi who/which/that làm tân ngữ, có thể lược bỏ: the book I bought."
      ],
      mistakes: [
        { wrong: "The man which called you is my uncle.", right: "The man who called you is my uncle.", note: "Người dùng who/that." }
      ]
    },
    {
      id: "too-enough",
      title: "Too và enough",
      titleEn: "too / enough",
      use: "Too nghĩa là quá mức, thường dẫn đến không làm được việc gì. Enough nghĩa là đủ.",
      formulas: [
        { label: "Too", pattern: "too + adj/adv + to V" },
        { label: "Enough với tính từ", pattern: "adj/adv + enough + to V" },
        { label: "Enough với danh từ", pattern: "enough + noun" }
      ],
      signals: ["too", "enough", "too ... to", "enough to"],
      examples: [
        { en: "This box is too heavy to carry.", vi: "Cái hộp này quá nặng để mang." },
        { en: "She is old enough to drive.", vi: "Cô ấy đủ tuổi để lái xe." },
        { en: "We don't have enough chairs.", vi: "Chúng tôi không có đủ ghế." },
        { en: "He ran too slowly to catch the bus.", vi: "Anh ấy chạy quá chậm nên không kịp xe buýt." }
      ],
      notes: [
        "Enough đứng sau tính từ/trạng từ, nhưng đứng trước danh từ."
      ],
      mistakes: [
        { wrong: "She is enough old to drive.", right: "She is old enough to drive.", note: "Enough đứng sau tính từ." }
      ]
    },
    {
      id: "so-such",
      title: "So và such",
      titleEn: "so / such",
      use: "So và such dùng để nhấn mức độ, thường đi với that.",
      formulas: [
        { label: "So", pattern: "so + adj/adv + that" },
        { label: "Such", pattern: "such + (a/an) + adj + noun + that" }
      ],
      signals: ["so", "such", "so ... that", "such ... that"],
      examples: [
        { en: "The film was so boring that I left early.", vi: "Bộ phim chán đến mức tôi về sớm." },
        { en: "It was such a hot day that we stayed inside.", vi: "Đó là một ngày nóng đến mức chúng tôi ở trong nhà." },
        { en: "She speaks so quickly that I can't follow.", vi: "Cô ấy nói nhanh đến mức tôi không theo kịp." },
        { en: "They are such kind people.", vi: "Họ là những người tốt bụng đến vậy." }
      ],
      notes: [
        "So đi với tính từ/trạng từ. Such đi với cụm danh từ."
      ],
      mistakes: [
        { wrong: "It was so a hot day.", right: "It was such a hot day.", note: "Có danh từ thì dùng such." }
      ]
    },
    {
      id: "although-despite",
      title: "Although, however và despite",
      titleEn: "Contrast linkers",
      use: "Dùng để nối hai ý tương phản.",
      formulas: [
        { label: "Although / though", pattern: "Although + mệnh đề, mệnh đề" },
        { label: "However", pattern: "Mệnh đề. However, mệnh đề." },
        { label: "Despite / in spite of", pattern: "Despite + noun / V-ing" }
      ],
      signals: ["although", "though", "however", "despite", "in spite of"],
      examples: [
        { en: "Although it was raining, we went out.", vi: "Mặc dù trời mưa, chúng tôi vẫn ra ngoài." },
        { en: "The hotel was cheap. However, it was clean.", vi: "Khách sạn rẻ. Tuy vậy, nó sạch." },
        { en: "Despite the rain, we went out.", vi: "Bất chấp mưa, chúng tôi vẫn ra ngoài." },
        { en: "In spite of feeling tired, she kept working.", vi: "Dù thấy mệt, cô ấy vẫn tiếp tục làm việc." }
      ],
      notes: [
        "Although đi với mệnh đề. Despite đi với danh từ hoặc V-ing, không đi với mệnh đề đầy đủ."
      ],
      mistakes: [
        { wrong: "Despite it was raining, we went out.", right: "Despite the rain, we went out. / Although it was raining, we went out.", note: "Despite không đi với mệnh đề." }
      ]
    },
    {
      id: "gerund-infinitive-b1",
      title: "Động từ đi với V-ing hoặc to V",
      titleEn: "Gerunds and infinitives",
      use: "Một số động từ đổi nghĩa khi đi với V-ing hoặc to V.",
      formulas: [
        { label: "Stop", pattern: "stop V-ing = dừng việc đang làm · stop to V = dừng lại để làm việc khác" },
        { label: "Remember / forget", pattern: "remember/forget + V-ing = nhớ/quên việc đã làm · + to V = nhớ/quên phải làm" },
        { label: "Try", pattern: "try V-ing = thử · try to V = cố gắng" }
      ],
      signals: ["stop", "remember", "forget", "try", "regret"],
      examples: [
        { en: "He stopped smoking last year.", vi: "Năm ngoái anh ấy đã bỏ hút thuốc." },
        { en: "He stopped to smoke.", vi: "Anh ấy dừng lại để hút thuốc." },
        { en: "Remember to lock the door.", vi: "Nhớ khóa cửa." },
        { en: "I remember locking the door.", vi: "Tôi nhớ là đã khóa cửa." }
      ],
      notes: [
        "Regret V-ing: tiếc vì đã làm. Regret to V: lấy làm tiếc phải báo tin."
      ],
      mistakes: [
        { wrong: "Remember locking the door. (nhắc việc sắp làm)", right: "Remember to lock the door.", note: "Việc cần làm dùng to V." }
      ]
    },
    {
      id: "make-let-allow",
      title: "Make, let và allow",
      titleEn: "make / let / allow",
      use: "Make nghĩa là bắt buộc. Let và allow nghĩa là cho phép.",
      formulas: [
        { label: "Make", pattern: "make + người + V" },
        { label: "Let", pattern: "let + người + V" },
        { label: "Allow", pattern: "allow + người + to V · be allowed to V" }
      ],
      signals: ["make", "let", "allow", "be allowed to"],
      examples: [
        { en: "The teacher made us rewrite the essay.", vi: "Giáo viên bắt chúng tôi viết lại bài luận." },
        { en: "My parents let me stay out late.", vi: "Bố mẹ cho tôi về muộn." },
        { en: "They don't allow students to use phones in class.", vi: "Họ không cho học sinh dùng điện thoại trong lớp." },
        { en: "We are not allowed to park here.", vi: "Chúng tôi không được đỗ xe ở đây." }
      ],
      notes: [
        "Make và let không dùng to trước động từ. Allow thì có to."
      ],
      mistakes: [
        { wrong: "She made me to wait.", right: "She made me wait.", note: "Sau make + người dùng động từ nguyên mẫu." }
      ]
    }
  ]
};

EN_GRAMMAR.b2 = {
  tenses: [
    {
      id: "past-perfect-continuous",
      title: "Thì quá khứ hoàn thành tiếp diễn",
      titleEn: "Past Perfect Continuous",
      use: "Dùng cho việc đã kéo dài trước một mốc trong quá khứ, thường nhấn quá trình hoặc nguyên nhân của một kết quả quá khứ.",
      formulas: [
        { label: "Khẳng định", pattern: "S + had been + V-ing" },
        { label: "Phủ định", pattern: "S + had not / hadn't been + V-ing" },
        { label: "Câu hỏi", pattern: "Had + S + been + V-ing?" }
      ],
      signals: ["for", "since", "before", "when", "all morning"],
      examples: [
        { en: "I had been waiting for an hour when the bus came.", vi: "Tôi đã đợi một tiếng thì xe buýt đến." },
        { en: "She was tired because she had been working all day.", vi: "Cô ấy mệt vì đã làm việc cả ngày." },
        { en: "They hadn't been living there long before they moved.", vi: "Họ chưa sống ở đó lâu thì đã chuyển đi." },
        { en: "Had you been studying before the exam started?", vi: "Bạn đã học trước khi kỳ thi bắt đầu chưa?" }
      ],
      notes: [
        "Past Perfect nhấn việc đã hoàn tất trước mốc quá khứ. Past Perfect Continuous nhấn việc đã kéo dài đến mốc đó."
      ],
      mistakes: [
        { wrong: "I was waiting for an hour when the bus came.", right: "I had been waiting for an hour when the bus came.", note: "Khoảng thời gian trước mốc quá khứ cần hoàn thành tiếp diễn." }
      ]
    },
    {
      id: "future-perfect",
      title: "Thì tương lai hoàn thành",
      titleEn: "Future Perfect",
      use: "Dùng cho việc sẽ hoàn tất trước một mốc trong tương lai.",
      formulas: [
        { label: "Khẳng định", pattern: "S + will have + V3" },
        { label: "Phủ định", pattern: "S + will not / won't have + V3" },
        { label: "Câu hỏi", pattern: "Will + S + have + V3?" }
      ],
      signals: ["by", "by the time", "by next year", "before"],
      examples: [
        { en: "By 2030, they will have finished the project.", vi: "Đến năm 2030, họ sẽ hoàn thành dự án." },
        { en: "I will have cooked dinner by the time you arrive.", vi: "Tôi sẽ nấu xong bữa tối trước khi bạn đến." },
        { en: "She won't have left by 6 p.m.", vi: "Đến 6 giờ tối cô ấy sẽ vẫn chưa đi." },
        { en: "Will you have graduated by next June?", vi: "Đến tháng Sáu năm sau bạn sẽ tốt nghiệp chưa?" }
      ],
      notes: [
        "By + mốc tương lai thường đi với Future Perfect."
      ],
      mistakes: [
        { wrong: "By next year I will finish the course.", right: "By next year I will have finished the course.", note: "By + mốc tương lai cần will have + V3." }
      ]
    },
    {
      id: "future-perfect-continuous",
      title: "Thì tương lai hoàn thành tiếp diễn",
      titleEn: "Future Perfect Continuous",
      use: "Dùng cho việc sẽ đã kéo dài được một khoảng thời gian tính đến một mốc tương lai.",
      formulas: [
        { label: "Khẳng định", pattern: "S + will have been + V-ing" },
        { label: "Phủ định", pattern: "S + won't have been + V-ing" },
        { label: "Câu hỏi", pattern: "Will + S + have been + V-ing?" }
      ],
      signals: ["by", "for", "by next month", "by the time"],
      examples: [
        { en: "By June, I will have been working here for five years.", vi: "Đến tháng Sáu, tôi sẽ làm ở đây được năm năm." },
        { en: "At 10 p.m., she will have been studying for three hours.", vi: "Lúc 10 giờ tối, cô ấy sẽ học được ba tiếng." },
        { en: "They won't have been traveling for long by then.", vi: "Đến lúc đó họ sẽ chưa đi được lâu." },
        { en: "Will you have been living here for a year by May?", vi: "Đến tháng Năm bạn sẽ sống ở đây được một năm chưa?" }
      ],
      notes: [
        "Thì này nhấn khoảng thời gian kéo dài, không chỉ việc hoàn tất."
      ],
      mistakes: [
        { wrong: "By June I will work here for five years.", right: "By June I will have been working here for five years.", note: "Khoảng thời gian tính đến mốc tương lai cần will have been V-ing." }
      ]
    }
  ],
  structures: [
    {
      id: "third-conditional",
      title: "Câu điều kiện loại 3",
      titleEn: "Third Conditional",
      use: "Dùng cho giả định trái với quá khứ: việc đã không xảy ra, và kết quả cũng đã không xảy ra.",
      formulas: [
        { label: "Công thức", pattern: "If + had + V3, would have + V3" }
      ],
      signals: ["if", "had", "would have", "could have", "might have"],
      examples: [
        { en: "If I had studied harder, I would have passed.", vi: "Nếu tôi học chăm hơn, tôi đã đậu rồi." },
        { en: "If she had left earlier, she would have caught the train.", vi: "Nếu cô ấy đi sớm hơn, cô ấy đã kịp tàu." },
        { en: "We wouldn't have missed the flight if we had taken a taxi.", vi: "Chúng tôi đã không lỡ chuyến bay nếu đi taxi." },
        { en: "What would you have done if you had known?", vi: "Bạn đã làm gì nếu bạn biết?" }
      ],
      notes: [
        "Loại 3 nói về quá khứ đã rồi, không đổi được.",
        "Could have / might have thay would have khi nói khả năng."
      ],
      mistakes: [
        { wrong: "If I would have studied, I would have passed.", right: "If I had studied, I would have passed.", note: "Mệnh đề if loại 3 dùng had + V3." }
      ]
    },
    {
      id: "mixed-conditionals",
      title: "Câu điều kiện hỗn hợp",
      titleEn: "Mixed conditionals",
      use: "Dùng khi điều kiện và kết quả thuộc hai thời điểm khác nhau.",
      formulas: [
        { label: "Quá khứ → hiện tại", pattern: "If + had + V3, would + V" },
        { label: "Hiện tại → quá khứ", pattern: "If + quá khứ đơn, would have + V3" }
      ],
      signals: ["if", "now", "today", "would", "would have"],
      examples: [
        { en: "If I had taken that job, I would live in Singapore now.", vi: "Nếu tôi đã nhận công việc đó, giờ tôi đã sống ở Singapore." },
        { en: "If she were more careful, she wouldn't have lost her keys.", vi: "Nếu cô ấy cẩn thận hơn, cô ấy đã không mất chìa khóa." },
        { en: "If we had booked earlier, we would be on the beach today.", vi: "Nếu chúng tôi đặt chỗ sớm hơn, hôm nay chúng tôi đã ở biển." },
        { en: "I would have called you if I knew your number.", vi: "Tôi đã gọi bạn nếu tôi biết số của bạn." }
      ],
      notes: [
        "Nhìn mốc thời gian của từng vế: vế if và vế kết quả có thể khác thì."
      ],
      mistakes: [
        { wrong: "If I took that job, I would live there now.", right: "If I had taken that job, I would live there now.", note: "Điều kiện thuộc quá khứ nên dùng had + V3." }
      ]
    },
    {
      id: "wish-if-only",
      title: "Wish và if only",
      titleEn: "wish / if only",
      use: "Wish và if only diễn tả điều ước trái với thực tế. If only mạnh hơn wish.",
      formulas: [
        { label: "Ước hiện tại", pattern: "wish / if only + quá khứ đơn" },
        { label: "Ước quá khứ", pattern: "wish / if only + had + V3" },
        { label: "Ước về người khác", pattern: "wish + would + V" }
      ],
      signals: ["I wish", "If only", "were", "had", "would"],
      examples: [
        { en: "I wish I had more free time.", vi: "Tôi ước mình có nhiều thời gian rảnh hơn." },
        { en: "If only I were taller!", vi: "Giá mà tôi cao hơn!" },
        { en: "She wishes she had studied medicine.", vi: "Cô ấy ước mình đã học y." },
        { en: "I wish you would listen to me.", vi: "Tôi ước bạn chịu nghe tôi." }
      ],
      notes: [
        "Wish + would thường diễn tả mong người khác thay đổi, đôi khi kèm khó chịu.",
        "Không dùng wish + will."
      ],
      mistakes: [
        { wrong: "I wish I have more time.", right: "I wish I had more time.", note: "Ước hiện tại dùng quá khứ đơn." }
      ]
    },
    {
      id: "passive-b2",
      title: "Câu bị động nâng cao",
      titleEn: "Advanced passive",
      use: "Bị động dùng được với các thì hoàn thành, tiếp diễn và động từ khuyết thiếu hoàn thành.",
      formulas: [
        { label: "Hiện tại hoàn thành", pattern: "S + have/has been + V3" },
        { label: "Quá khứ hoàn thành", pattern: "S + had been + V3" },
        { label: "Modal hoàn thành", pattern: "S + must/might/should + have been + V3" }
      ],
      signals: ["has been done", "had been built", "should have been sent"],
      examples: [
        { en: "The report has been finished.", vi: "Báo cáo đã được hoàn thành." },
        { en: "The house had been sold before we arrived.", vi: "Ngôi nhà đã được bán trước khi chúng tôi đến." },
        { en: "The email should have been sent yesterday.", vi: "Email lẽ ra đã phải được gửi hôm qua." },
        { en: "A new hospital is being built near the river.", vi: "Một bệnh viện mới đang được xây gần sông." }
      ],
      notes: [
        "Being + V3 dùng cho tiếp diễn bị động: is being built."
      ],
      mistakes: [
        { wrong: "The report has finished.", right: "The report has been finished.", note: "Báo cáo không tự hoàn thành; cần bị động." }
      ]
    },
    {
      id: "reported-questions-commands",
      title: "Tường thuật câu hỏi và câu lệnh",
      titleEn: "Reported questions and commands",
      use: "Khi kể lại câu hỏi, dùng trật tự câu kể. Khi kể lại mệnh lệnh, dùng tell / ask + to V.",
      formulas: [
        { label: "Câu hỏi Wh-", pattern: "asked + wh- + S + V" },
        { label: "Câu hỏi Yes/No", pattern: "asked + if/whether + S + V" },
        { label: "Mệnh lệnh", pattern: "told/asked + người + to V / not to V" }
      ],
      signals: ["asked", "if", "whether", "told me to", "asked me not to"],
      examples: [
        { en: "She asked where I lived.", vi: "Cô ấy hỏi tôi sống ở đâu." },
        { en: "He asked if I was ready.", vi: "Anh ấy hỏi tôi đã sẵn sàng chưa." },
        { en: "The teacher told us to open our books.", vi: "Giáo viên bảo chúng tôi mở sách." },
        { en: "Mum asked me not to be late.", vi: "Mẹ bảo tôi đừng về muộn." }
      ],
      notes: [
        "Câu hỏi tường thuật không đảo trợ động từ: She asked where I lived, không phải where did I live."
      ],
      mistakes: [
        { wrong: "She asked where did I live.", right: "She asked where I lived.", note: "Tường thuật câu hỏi dùng trật tự câu kể." }
      ]
    },
    {
      id: "relative-nondefining",
      title: "Mệnh đề quan hệ không xác định",
      titleEn: "Non-defining relative clauses",
      use: "Dùng để thêm thông tin phụ. Có dấu phẩy. Không dùng that.",
      formulas: [
        { label: "Người", pattern: ", who ...," },
        { label: "Vật", pattern: ", which ...," },
        { label: "Cả câu", pattern: ", which + mệnh đề" }
      ],
      signals: ["who", "which", "whose", "where"],
      examples: [
        { en: "My sister, who lives in Hue, is a teacher.", vi: "Chị tôi, người sống ở Huế, là giáo viên." },
        { en: "This book, which I bought last week, is excellent.", vi: "Quyển sách này, cuốn tôi mua tuần trước, rất hay." },
        { en: "Ha Long Bay, which is in Quang Ninh, is famous.", vi: "Vịnh Hạ Long, nằm ở Quảng Ninh, rất nổi tiếng." },
        { en: "He arrived late, which annoyed everyone.", vi: "Anh ấy đến muộn, điều đó làm mọi người khó chịu." }
      ],
      notes: [
        "Mệnh đề không xác định không lược bỏ who/which.",
        "Which có thể thay cho cả mệnh đề đứng trước."
      ],
      mistakes: [
        { wrong: "My sister, that lives in Hue, is a teacher.", right: "My sister, who lives in Hue, is a teacher.", note: "Mệnh đề không xác định không dùng that." }
      ]
    },
    {
      id: "causative",
      title: "Cấu trúc nhờ người khác làm",
      titleEn: "have / get something done",
      use: "Dùng khi nhờ hoặc thuê người khác làm việc gì cho mình.",
      formulas: [
        { label: "Have", pattern: "have + tân ngữ + V3" },
        { label: "Get", pattern: "get + tân ngữ + V3" },
        { label: "Have someone do", pattern: "have + người + V" }
      ],
      signals: ["have my hair cut", "get the car repaired", "have someone check"],
      examples: [
        { en: "I had my hair cut yesterday.", vi: "Hôm qua tôi đã đi cắt tóc." },
        { en: "She got her phone repaired.", vi: "Cô ấy đã mang điện thoại đi sửa." },
        { en: "We need to have the roof fixed.", vi: "Chúng tôi cần thuê người sửa mái nhà." },
        { en: "I'll have the assistant check the file.", vi: "Tôi sẽ bảo trợ lý kiểm tra tệp." }
      ],
      notes: [
        "Have something done: việc được làm, không nhấn ai làm.",
        "Have someone do: bảo ai đó làm."
      ],
      mistakes: [
        { wrong: "I cut my hair yesterday. (khi đi tiệm)", right: "I had my hair cut yesterday.", note: "Nhờ người khác làm thì dùng causative." }
      ]
    },
    {
      id: "modal-deduction-past",
      title: "Suy đoán về quá khứ",
      titleEn: "Modals of deduction in the past",
      use: "Must have, might have, can't have dùng để suy đoán về việc đã xảy ra.",
      formulas: [
        { label: "Gần như chắc chắn", pattern: "must have + V3" },
        { label: "Có thể", pattern: "might / may / could have + V3" },
        { label: "Gần như không thể", pattern: "can't / couldn't have + V3" }
      ],
      signals: ["must have", "might have", "can't have", "couldn't have"],
      examples: [
        { en: "She must have left already. The lights are off.", vi: "Chắc cô ấy đã đi rồi. Đèn tắt rồi." },
        { en: "He might have missed the bus.", vi: "Có thể anh ấy đã lỡ xe buýt." },
        { en: "They can't have arrived yet. It's too early.", vi: "Họ không thể đã đến rồi. Còn sớm quá." },
        { en: "You should have called me.", vi: "Lẽ ra bạn phải gọi tôi." }
      ],
      notes: [
        "Should have + V3 nói việc lẽ ra nên làm nhưng đã không làm.",
        "Must have khác must: must là bắt buộc hiện tại; must have là suy đoán quá khứ."
      ],
      mistakes: [
        { wrong: "She must left already.", right: "She must have left already.", note: "Suy đoán quá khứ cần have + V3." }
      ]
    },
    {
      id: "inversion",
      title: "Đảo ngữ với trạng từ phủ định",
      titleEn: "Inversion",
      use: "Khi đưa trạng từ phủ định hoặc hạn chế lên đầu câu để nhấn mạnh, trợ động từ đảo lên trước chủ ngữ.",
      formulas: [
        { label: "Never / Rarely", pattern: "Never / Rarely + trợ động từ + S + V" },
        { label: "Not only", pattern: "Not only + trợ động từ + S + V, but ... also ..." },
        { label: "No sooner", pattern: "No sooner + had + S + V3 + than ..." }
      ],
      signals: ["Never", "Rarely", "Not only", "No sooner", "Hardly"],
      examples: [
        { en: "Never have I seen such a beautiful beach.", vi: "Tôi chưa bao giờ thấy bãi biển đẹp như vậy." },
        { en: "Rarely does she eat fast food.", vi: "Hiếm khi cô ấy ăn đồ ăn nhanh." },
        { en: "Not only did he pass, but he also got the highest score.", vi: "Anh ấy không chỉ đậu mà còn đạt điểm cao nhất." },
        { en: "No sooner had we arrived than it started to rain.", vi: "Chúng tôi vừa đến thì trời bắt đầu mưa." }
      ],
      notes: [
        "Đảo ngữ thường gặp trong văn viết trang trọng.",
        "Hardly ... when và No sooner ... than cùng nói việc vừa xảy ra thì việc khác đến."
      ],
      mistakes: [
        { wrong: "Never I have seen such a beach.", right: "Never have I seen such a beach.", note: "Sau Never phải đảo trợ động từ." }
      ]
    },
    {
      id: "advanced-linkers",
      title: "Liên từ nâng cao",
      titleEn: "Advanced linking words",
      use: "Dùng để nối ý trang trọng hơn: tương phản, nguyên nhân, kết quả.",
      formulas: [
        { label: "Tương phản", pattern: "whereas / while / nevertheless / nonetheless" },
        { label: "Nguyên nhân", pattern: "due to / owing to / because of + noun" },
        { label: "Kết quả", pattern: "therefore / as a result / consequently" }
      ],
      signals: ["whereas", "nevertheless", "due to", "therefore", "consequently"],
      examples: [
        { en: "Lan likes tea, whereas Nam prefers coffee.", vi: "Lan thích trà, còn Nam thích cà phê hơn." },
        { en: "The plan was risky. Nevertheless, they continued.", vi: "Kế hoạch rủi ro. Tuy vậy, họ vẫn tiếp tục." },
        { en: "The flight was delayed due to bad weather.", vi: "Chuyến bay bị hoãn do thời tiết xấu." },
        { en: "He trained every day; therefore, he improved quickly.", vi: "Anh ấy luyện tập mỗi ngày; vì vậy anh ấy tiến bộ nhanh." }
      ],
      notes: [
        "Due to / owing to đi với danh từ hoặc V-ing, giống because of.",
        "Whereas thường đứng giữa hai mệnh đề để so sánh khác biệt."
      ],
      mistakes: [
        { wrong: "Due to it rained, the match stopped.", right: "Due to the rain, the match stopped.", note: "Due to không đi với mệnh đề." }
      ]
    }
  ]
};

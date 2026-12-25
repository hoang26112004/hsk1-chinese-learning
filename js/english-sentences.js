// English A1-A2 sentence courses (original practice sentences)
const EN_SENTENCE_COURSES = [
  {
    courseId: "en-a1-01",
    courseTitle: "A1 · Greetings",
    sentences: [
      { hanzi: "Hello!", pinyin: "", translation: "Xin chào!" },
      { hanzi: "How are you?", pinyin: "", translation: "Bạn khỏe không?" },
      { hanzi: "I am fine, thank you.", pinyin: "", translation: "Tôi khỏe, cảm ơn bạn." },
      { hanzi: "Nice to meet you.", pinyin: "", translation: "Rất vui được gặp bạn." },
      { hanzi: "See you tomorrow.", pinyin: "", translation: "Ngày mai gặp lại." }
    ]
  },
  {
    courseId: "en-a1-02",
    courseTitle: "A1 · Introducing yourself",
    sentences: [
      { hanzi: "My name is Lan.", pinyin: "", translation: "Tôi tên là Lan." },
      { hanzi: "What is your name?", pinyin: "", translation: "Bạn tên là gì?" },
      { hanzi: "I am a student.", pinyin: "", translation: "Tôi là học sinh." },
      { hanzi: "I am from Vietnam.", pinyin: "", translation: "Tôi đến từ Việt Nam." },
      { hanzi: "I am twenty years old.", pinyin: "", translation: "Tôi hai mươi tuổi." }
    ]
  },
  {
    courseId: "en-a1-03",
    courseTitle: "A1 · Family and friends",
    sentences: [
      { hanzi: "This is my mother.", pinyin: "", translation: "Đây là mẹ tôi." },
      { hanzi: "I have one brother.", pinyin: "", translation: "Tôi có một anh trai." },
      { hanzi: "She is my friend.", pinyin: "", translation: "Cô ấy là bạn tôi." },
      { hanzi: "We live in Hanoi.", pinyin: "", translation: "Chúng tôi sống ở Hà Nội." },
      { hanzi: "Do you have a sister?", pinyin: "", translation: "Bạn có chị/em gái không?" }
    ]
  },
  {
    courseId: "en-a1-04",
    courseTitle: "A1 · Food and drink",
    sentences: [
      { hanzi: "I like rice.", pinyin: "", translation: "Tôi thích cơm." },
      { hanzi: "Can I have some water?", pinyin: "", translation: "Cho tôi xin một ít nước được không?" },
      { hanzi: "This soup is hot.", pinyin: "", translation: "Món canh này nóng." },
      { hanzi: "I eat breakfast at seven.", pinyin: "", translation: "Tôi ăn sáng lúc bảy giờ." },
      { hanzi: "The coffee is good.", pinyin: "", translation: "Cà phê ngon." }
    ]
  },
  {
    courseId: "en-a1-05",
    courseTitle: "A1 · Daily life",
    sentences: [
      { hanzi: "I get up at six.", pinyin: "", translation: "Tôi dậy lúc sáu giờ." },
      { hanzi: "I go to school by bus.", pinyin: "", translation: "Tôi đi học bằng xe buýt." },
      { hanzi: "What time is it?", pinyin: "", translation: "Bây giờ là mấy giờ?" },
      { hanzi: "I study English every day.", pinyin: "", translation: "Tôi học tiếng Anh mỗi ngày." },
      { hanzi: "I go to bed at ten.", pinyin: "", translation: "Tôi đi ngủ lúc mười giờ." }
    ]
  },
  {
    courseId: "en-a1-06",
    courseTitle: "A1 · Places and shopping",
    sentences: [
      { hanzi: "Where is the station?", pinyin: "", translation: "Nhà ga ở đâu?" },
      { hanzi: "The shop is near my house.", pinyin: "", translation: "Cửa hàng ở gần nhà tôi." },
      { hanzi: "How much is this?", pinyin: "", translation: "Cái này giá bao nhiêu?" },
      { hanzi: "I want to buy a book.", pinyin: "", translation: "Tôi muốn mua một quyển sách." },
      { hanzi: "It is too expensive.", pinyin: "", translation: "Nó đắt quá." }
    ]
  },
  {
    courseId: "en-a2-01",
    courseTitle: "A2 · Making plans",
    sentences: [
      { hanzi: "Would you like to come with us?", pinyin: "", translation: "Bạn có muốn đi cùng chúng tôi không?" },
      { hanzi: "I am free on Saturday.", pinyin: "", translation: "Thứ bảy tôi rảnh." },
      { hanzi: "Let's meet at the cafe.", pinyin: "", translation: "Chúng ta gặp nhau ở quán cà phê nhé." },
      { hanzi: "I am sorry, I can't come.", pinyin: "", translation: "Xin lỗi, tôi không đến được." },
      { hanzi: "See you this evening.", pinyin: "", translation: "Tối nay gặp lại." }
    ]
  },
  {
    courseId: "en-a2-02",
    courseTitle: "A2 · Travel",
    sentences: [
      { hanzi: "I need a ticket to Da Nang.", pinyin: "", translation: "Tôi cần một vé đi Đà Nẵng." },
      { hanzi: "The train leaves at eight.", pinyin: "", translation: "Tàu khởi hành lúc tám giờ." },
      { hanzi: "How long does it take?", pinyin: "", translation: "Mất bao lâu?" },
      { hanzi: "Can you show me the way?", pinyin: "", translation: "Bạn chỉ đường giúp tôi được không?" },
      { hanzi: "I lost my bag.", pinyin: "", translation: "Tôi bị mất túi." }
    ]
  },
  {
    courseId: "en-a2-03",
    courseTitle: "A2 · Work and study",
    sentences: [
      { hanzi: "I work in an office.", pinyin: "", translation: "Tôi làm việc ở văn phòng." },
      { hanzi: "The meeting starts at nine.", pinyin: "", translation: "Cuộc họp bắt đầu lúc chín giờ." },
      { hanzi: "I have a lot of homework.", pinyin: "", translation: "Tôi có nhiều bài tập về nhà." },
      { hanzi: "Could you help me with this?", pinyin: "", translation: "Bạn giúp tôi việc này được không?" },
      { hanzi: "I am learning English for my job.", pinyin: "", translation: "Tôi đang học tiếng Anh cho công việc." }
    ]
  },
  {
    courseId: "en-a2-04",
    courseTitle: "A2 · Health and feelings",
    sentences: [
      { hanzi: "I don't feel well today.", pinyin: "", translation: "Hôm nay tôi thấy không khỏe." },
      { hanzi: "You should rest at home.", pinyin: "", translation: "Bạn nên nghỉ ở nhà." },
      { hanzi: "I am happy to see you.", pinyin: "", translation: "Tôi vui vì được gặp bạn." },
      { hanzi: "Don't worry, it will be okay.", pinyin: "", translation: "Đừng lo, rồi sẽ ổn thôi." },
      { hanzi: "Take care and get well soon.", pinyin: "", translation: "Giữ gìn sức khỏe và mau khỏe nhé." }
    ]
  },
  {
    courseId: "en-a2-05",
    courseTitle: "A2 · Past and future",
    sentences: [
      { hanzi: "I visited my grandparents last week.", pinyin: "", translation: "Tuần trước tôi đã thăm ông bà." },
      { hanzi: "We watched a film yesterday.", pinyin: "", translation: "Hôm qua chúng tôi đã xem một bộ phim." },
      { hanzi: "I will call you tonight.", pinyin: "", translation: "Tối nay tôi sẽ gọi cho bạn." },
      { hanzi: "She is going to start a new job.", pinyin: "", translation: "Cô ấy sắp bắt đầu công việc mới." },
      { hanzi: "What did you do last weekend?", pinyin: "", translation: "Cuối tuần trước bạn đã làm gì?" }
    ]
  },
  {
    courseId: "en-a2-06",
    courseTitle: "A2 · Review",
    sentences: [
      { hanzi: "Practice a little every day.", pinyin: "", translation: "Hãy luyện tập một chút mỗi ngày." },
      { hanzi: "I can speak more English now.", pinyin: "", translation: "Bây giờ tôi có thể nói tiếng Anh nhiều hơn." },
      { hanzi: "Please repeat that sentence.", pinyin: "", translation: "Làm ơn nhắc lại câu đó." },
      { hanzi: "You are doing very well.", pinyin: "", translation: "Bạn đang làm rất tốt." },
      { hanzi: "Keep going, you can do it!", pinyin: "", translation: "Cứ tiếp tục, bạn làm được!" }
    ]
  }
];

/**
 * Build English A1-B2 vocabulary for the static site.
 *
 * Word list: CEFR-J Wordlist Version 1.6, Tono Laboratory, TUFS.
 * Vietnamese glosses + IPA: Skypedia English-Vietnamese dictionary (CC BY-SA).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(__dirname, "data");
const xlsxDir = path.join(dataDir, "cefrj", "xlsx");

const MANUAL_GLOSS = {
  a: "một (mạo từ không xác định)",
  an: "một (dùng trước nguyên âm)",
  the: "cái, người, con... (mạo từ xác định)",
  i: "tôi",
  you: "bạn, các bạn",
  he: "anh ấy, ông ấy",
  she: "cô ấy, bà ấy",
  it: "nó, điều đó",
  we: "chúng tôi, chúng ta",
  they: "họ, chúng",
  me: "tôi (tân ngữ)",
  him: "anh ấy (tân ngữ)",
  her: "cô ấy (tân ngữ/sở hữu)",
  us: "chúng tôi (tân ngữ)",
  them: "họ (tân ngữ)",
  my: "của tôi",
  your: "của bạn",
  his: "của anh ấy",
  its: "của nó",
  our: "của chúng tôi",
  their: "của họ",
  this: "này, cái này",
  that: "kia, cái đó",
  these: "những cái này",
  those: "những cái kia",
  be: "thì, là, ở",
  am: "thì, là (với I)",
  is: "thì, là (với he/she/it)",
  are: "thì, là (với you/we/they)",
  was: "đã là, đã ở",
  were: "đã là, đã ở (số nhiều)",
  been: "đã từng là/ở",
  have: "có",
  has: "có (ngôi thứ 3)",
  had: "đã có",
  do: "làm",
  does: "làm (ngôi thứ 3)",
  did: "đã làm",
  can: "có thể",
  could: "có thể (quá khứ/lịch sự)",
  will: "sẽ",
  would: "sẽ, muốn (lịch sự)",
  shall: "sẽ",
  should: "nên",
  may: "có thể, có lẽ",
  might: "có thể, có lẽ",
  must: "phải",
  not: "không",
  no: "không",
  yes: "vâng, có",
  and: "và",
  or: "hoặc",
  but: "nhưng",
  because: "bởi vì",
  if: "nếu",
  so: "vì vậy, thế nên",
  of: "của",
  to: "đến, để",
  in: "trong, ở",
  on: "trên",
  at: "tại, ở",
  for: "cho, vì",
  with: "với",
  from: "từ",
  by: "bởi, bằng",
  about: "về, khoảng",
  as: "như, với tư cách",
  into: "vào trong",
  than: "hơn",
  then: "sau đó, vậy thì",
  there: "ở đó, có",
  here: "ở đây",
  where: "ở đâu",
  when: "khi nào",
  what: "cái gì",
  who: "ai",
  why: "tại sao",
  how: "như thế nào",
  which: "cái nào",
  hello: "xin chào",
  hi: "chào",
  goodbye: "tạm biệt",
  please: "làm ơn",
  thanks: "cảm ơn",
  "thank you": "cảm ơn bạn",
  sorry: "xin lỗi",
  ok: "ổn, được",
  okay: "ổn, được",
  run: "chạy",
  go: "đi",
  come: "đến",
  get: "lấy, nhận, trở nên",
  make: "làm, tạo ra",
  take: "lấy, mang",
  see: "nhìn thấy",
  look: "nhìn",
  know: "biết",
  think: "nghĩ",
  want: "muốn",
  like: "thích",
  love: "yêu, thích",
  need: "cần",
  use: "sử dụng",
  find: "tìm thấy",
  give: "đưa, tặng",
  tell: "nói, kể",
  say: "nói",
  speak: "nói",
  talk: "nói chuyện",
  eat: "ăn",
  drink: "uống",
  read: "đọc",
  write: "viết",
  learn: "học",
  study: "học",
  work: "làm việc, công việc",
  live: "sống",
  play: "chơi",
  help: "giúp",
  buy: "mua",
  sell: "bán",
  open: "mở",
  close: "đóng",
  start: "bắt đầu",
  stop: "dừng",
  good: "tốt, ngon",
  bad: "xấu, tệ",
  big: "to, lớn",
  small: "nhỏ",
  new: "mới",
  old: "cũ, già",
  happy: "vui",
  sad: "buồn",
  hot: "nóng",
  cold: "lạnh",
  man: "đàn ông, người",
  woman: "phụ nữ",
  child: "đứa trẻ",
  friend: "bạn",
  family: "gia đình",
  time: "thời gian, lần",
  day: "ngày",
  year: "năm",
  people: "mọi người",
  water: "nước",
  food: "thức ăn",
  book: "sách",
  school: "trường học",
  home: "nhà",
  house: "ngôi nhà",
  apple: "quả táo",
  english: "tiếng Anh",
  vietnamese: "tiếng Việt, người Việt",
  "'s": "của (sở hữu) / là (viết tắt)",
  "a.m.": "buổi sáng (a.m.)",
  "p.m.": "buổi chiều/tối (p.m.)",
  action: "hành động",
  add: "thêm vào",
  afraid: "sợ, e rằng",
  after: "sau, sau khi",
  again: "lại, lần nữa",
  agree: "đồng ý",
  "all right": "ổn, được",
  angry: "tức giận",
  answer: "trả lời, câu trả lời",
  any: "bất kỳ, một ít",
  arm: "cánh tay",
  arrive: "đến nơi",
  art: "nghệ thuật, môn mỹ thuật",
  article: "bài báo, mạo từ",
  away: "đi khỏi, xa",
  back: "lưng, phía sau, trở lại",
  bag: "túi, cặp",
  ball: "quả bóng",
  banana: "quả chuối",
  band: "ban nhạc, dải",
  bank: "ngân hàng, bờ sông",
  bar: "quán bar, thanh",
  bat: "con dơi, gậy bóng chày",
  bath: "sự tắm, bồn tắm",
  bed: "cái giường",
  best: "tốt nhất",
  burger: "bánh burger",
  cd: "đĩa CD",
  "cd player": "máy nghe đĩa CD",
  "dining room": "phòng ăn",
  fly: "bay, con ruồi",
  girlfriend: "bạn gái",
  "good afternoon": "chào buổi chiều",
  "good morning": "chào buổi sáng",
  "good night": "chúc ngủ ngon",
  grandparent: "ông hoặc bà",
  haircut: "sự cắt tóc",
  having: "đang có",
  hers: "của cô ấy",
  hometown: "quê nhà",
  "last name": "họ",
  "living room": "phòng khách",
  "mobile phone": "điện thoại di động",
  off: "tắt, rời khỏi",
  olympics: "Thế vận hội Olympic",
  opera: "nhạc kịch opera",
  ours: "của chúng tôi",
  rose: "hoa hồng",
  shy: "nhút nhát",
  white: "màu trắng",
  whose: "của ai",
  yourself: "chính bạn",
  "alarm clock": "đồng hồ báo thức",
  "board game": "trò chơi trên bàn",
  "bus station": "bến xe buýt",
  "bus stop": "trạm xe buýt",
  "car park": "bãi đỗ xe",
  "classical music": "nhạc cổ điển",
  colorful: "sặc sỡ, nhiều màu",
  colour: "màu sắc",
  color: "màu sắc",
  "department store": "cửa hàng bách hóa",
  "digital camera": "máy ảnh kỹ thuật số",
  "driver's license": "bằng lái xe",
  "fast food": "đồ ăn nhanh",
  "first name": "tên",
  guidebook: "sách hướng dẫn",
  headteacher: "hiệu trưởng",
  "hip hop": "nhạc hip hop",
  "id card": "thẻ căn cước, thẻ ID",
  kilo: "ki-lô",
  "main course": "món chính",
  "mineral water": "nước khoáng",
  "mp3 player": "máy nghe nhạc MP3",
  "ms.": "cô, bà (Ms.)",
  "no one": "không ai",
  "olive oil": "dầu ô liu",
  ourselves: "chính chúng tôi",
  "out of": "ra khỏi, hết",
  pc: "máy tính cá nhân",
  penfriend: "bạn qua thư",
  "petrol station": "trạm xăng",
  "police officer": "cảnh sát",
  "police station": "đồn cảnh sát",
  "post office": "bưu điện",
  schoolchild: "học sinh nhỏ",
  schoolwork: "bài vở ở trường",
  "shop assistant": "nhân viên bán hàng",
  single: "đơn, độc thân",
  "sitting room": "phòng khách",
  snowboarding: "trượt tuyết ván",
  "soft drink": "nước ngọt",
  "sports center": "trung tâm thể thao",
  stove: "bếp lò",
  strongly: "một cách mạnh mẽ",
  "swimming costume": "đồ bơi",
  "table tennis": "bóng bàn",
  tablespoon: "thìa canh",
  teenage: "tuổi thiếu niên",
  "text message": "tin nhắn",
  theirs: "của họ",
  toothbrush: "bàn chải đánh răng",
  "tour guide": "hướng dẫn viên du lịch",
  "washing machine": "máy giặt",
  "web page": "trang web",
  worldwide: "toàn cầu, trên toàn thế giới",
  keep: "giữ, tiếp tục",
  kind: "tử tế, loại",
  left: "bên trái, đã rời đi",
  right: "bên phải, đúng",
  light: "ánh sáng, nhẹ",
  match: "trận đấu, diêm, phù hợp",
  mean: "có nghĩa là, keo kiệt",
  miss: "nhớ, bỏ lỡ; cô",
  park: "công viên, đỗ xe",
  plant: "cây, nhà máy",
  present: "món quà, hiện tại",
  rest: "nghỉ ngơi, phần còn lại",
  ring: "chiếc nhẫn, reo",
  spring: "mùa xuân, lò xo",
  train: "tàu hỏa, luyện tập",
  watch: "xem, đồng hồ đeo tay",
  well: "tốt, khỏe; giếng",
  can: "có thể; lon",
  close: "đóng; gần",
  fine: "ổn, tốt; tiền phạt",
  letter: "lá thư, chữ cái",
  "thank you": "cảm ơn bạn",
  aborigine: "thổ dân, người bản địa",
  "air force": "không quân",
  babysit: "trông trẻ",
  babysitter: "người trông trẻ",
  "bank account": "tài khoản ngân hàng",
  "because of": "bởi vì, do",
  blogger: "người viết blog",
  bore: "làm chán; lỗ khoan",
  bound: "bị ràng buộc; chắc chắn",
  cashpoint: "máy rút tiền ATM",
  "cd-rom": "đĩa CD-ROM",
  "central heating": "hệ thống sưởi trung tâm",
  "chat show": "chương trình trò chuyện",
  "check-in counter": "quầy làm thủ tục",
  "check-in desk": "quầy làm thủ tục",
  checkout: "quầy thanh toán; trả phòng",
  "chest of drawers": "tủ ngăn kéo",
  counseling: "sự tư vấn",
  "definite article": "mạo từ xác định",
  "disc jockey": "DJ, người dẫn nhạc",
  eco: "sinh thái",
  emotionally: "về mặt cảm xúc",
  "extreme sports": "thể thao mạo hiểm",
  "face to face": "mặt đối mặt",
  "face-to-face": "mặt đối mặt",
  faraway: "xa xôi",
  freshman: "sinh viên năm nhất",
  "ground floor": "tầng trệt",
  hairdryer: "máy sấy tóc",
  "heart attack": "cơn đau tim",
  hearted: "có lòng..., có tâm...",
  "identity card": "thẻ căn cước, chứng minh thư",
  "indefinite article": "mạo từ không xác định",
  "instead of": "thay vì",
  lifeguard: "nhân viên cứu hộ",
  "message board": "bảng tin nhắn",
  "mixing bowl": "tô trộn",
  "modal verb": "động từ khuyết thiếu",
  mountaintop: "đỉnh núi",
  ness: "hậu tố tạo danh từ chỉ tính chất",
  nightlife: "cuộc sống về đêm",
  northeastern: "thuộc đông bắc",
  northwestern: "thuộc tây bắc",
  noticeboard: "bảng thông báo",
  oneself: "chính mình",
  "ought to": "nên",
  "phrasal verb": "cụm động từ",
  "primary school": "trường tiểu học",
  "public transport": "giao thông công cộng",
  rainforest: "rừng mưa nhiệt đới",
  recycled: "đã tái chế",
  refreshments: "đồ ăn nhẹ, đồ uống",
  "remote control": "điều khiển từ xa",
  schoolteacher: "giáo viên",
  "science fiction": "khoa học viễn tưởng",
  seawater: "nước biển",
  "second-hand": "đã qua sử dụng, cũ",
  "secondary school": "trường trung học",
  snowboard: "ván trượt tuyết",
  "social networking": "mạng xã hội",
  southeast: "đông nam",
  storyteller: "người kể chuyện",
  sweatshirt: "áo nỉ dài tay",
  swollen: "bị sưng",
  takeaway: "đồ ăn mang về",
  takeoff: "sự cất cánh",
  teammate: "đồng đội",
  teen: "thiếu niên",
  tracksuit: "bộ đồ thể thao",
  traditionally: "theo truyền thống",
  "traffic jam": "tắc đường",
  "travel agent": "nhân viên đại lý du lịch",
  underage: "chưa đủ tuổi",
  "up-to-date": "cập nhật, hiện đại",
  uplifted: "được nâng lên; phấn chấn",
  "used to": "đã từng, quen với",
  "video clip": "đoạn video ngắn",
  washbowl: "chậu rửa",
  "well-dressed": "ăn mặc đẹp",
  wetland: "vùng đất ngập nước",
  worn: "đã mòn, đã mặc",
  wristwatch: "đồng hồ đeo tay",
  written: "đã viết, bằng văn bản",
  anchorman: "nam biên tập viên dẫn chương trình",
  anchorperson: "người dẫn chương trình",
  antibacterial: "kháng khuẩn",
  barbershop: "tiệm cắt tóc nam",
  bathhouse: "nhà tắm công cộng",
  bestseller: "sách bán chạy",
  bio: "sinh học; tiểu sử ngắn",
  birdcage: "lồng chim",
  "brother-in-law": "anh/em rể, anh/em chồng/vợ",
  cannonball: "đạn đại bác",
  "carbon dioxide": "khí cacbonic",
  "carbon footprint": "dấu chân carbon",
  "carbon monoxide": "khí CO, khí than",
  carpool: "đi chung xe",
  catalog: "danh mục, catalô",
  citywide: "toàn thành phố",
  "climate change": "biến đổi khí hậu",
  conferencing: "họp trực tuyến",
  countrywide: "toàn quốc",
  cyberaddict: "người nghiện mạng",
  cybercafe: "quán cà phê internet",
  cyberpet: "thú cưng ảo",
  cyberschool: "trường học trực tuyến",
  "de facto": "trên thực tế",
  downsize: "cắt giảm quy mô",
  electronically: "bằng điện tử",
  "environmentally friendly": "thân thiện với môi trường",
  facilities: "cơ sở vật chất, tiện nghi",
  fascinated: "bị cuốn hút",
  "father-in-law": "bố chồng, bố vợ",
  ferryboat: "phà",
  fireplace: "lò sưởi",
  "first language": "tiếng mẹ đẻ",
  "first person": "ngôi thứ nhất",
  furor: "sự phẫn nộ, sự náo động",
  giveaway: "món quà tặng; sự để lộ",
  "global warming": "sự nóng lên toàn cầu",
  glocal: "vừa toàn cầu vừa địa phương",
  "hard drive": "ổ cứng",
  haunting: "ám ảnh, khó quên",
  "health care": "chăm sóc sức khỏe, y tế",
  heartbreaking: "đau lòng",
  heartwarming: "ấm lòng",
  infected: "bị nhiễm",
  "inverted commas": "dấu ngoặc kép",
  jeweler: "thợ kim hoàn",
  laborer: "người lao động chân tay",
  "last minute": "phút cuối",
  "last-minute": "vào phút cuối",
  "martial art": "võ thuật",
  "mother-in-law": "mẹ chồng, mẹ vợ",
  motivated: "có động lực",
  "native speaker": "người bản ngữ",
  negatively: "một cách tiêu cực",
  neighboring: "lân cận",
  netsurfer: "người lướt mạng",
  nightclub: "hộp đêm",
  "non-smoking": "không hút thuốc",
  nonprofessional: "không chuyên nghiệp",
  olympia: "Olympia",
  ounce: "ao-xơ, đơn vị đo khoảng 28g",
  "owing to": "do, bởi vì",
  petrified: "hóa đá; khiếp sợ",
  ph: "độ pH",
  "point of view": "quan điểm, góc nhìn",
  "polar bear": "gấu Bắc Cực",
  polity: "thể chế chính trị",
  rainstorm: "cơn mưa bão",
  salsa: "nước sốt salsa; điệu salsa",
  "second person": "ngôi thứ hai",
  "semi-final": "bán kết",
  showbiz: "làng giải trí",
  showcase: "tủ trưng bày; giới thiệu",
  "sister-in-law": "chị/em dâu, chị/em chồng/vợ",
  skillfully: "một cách khéo léo",
  smokestack: "ống khói nhà máy",
  "son-in-law": "con rể",
  soundtrack: "nhạc phim",
  soybean: "đậu nành",
  spellbound: "bị mê hoặc",
  starving: "đói lả",
  tablecloth: "khăn trải bàn",
  teaspoon: "thìa cà phê",
  temporarily: "tạm thời",
  "third person": "ngôi thứ ba",
  tortoiseshell: "đồi mồi",
  unclearly: "không rõ ràng",
  undreamed: "không tưởng tượng nổi",
  unimaginably: "không thể tưởng tượng được",
  "virtual reality": "thực tế ảo",
  wartime: "thời chiến",
  "well-organized": "có tổ chức tốt",
  woodcarving: "nghề/chạm khắc gỗ",
  wordlessly: "không nói lời nào",
  workbench: "bàn thợ",
  worktable: "bàn làm việc",
  worldview: "thế giới quan",
  wornout: "mòn cũ, kiệt sức",
  abroad: "ở nước ngoài",
  aboard: "trên tàu, trên máy bay",
  absent: "vắng mặt",
  absolute: "tuyệt đối",
  absolutely: "hoàn toàn, tuyệt đối",
  abstract: "trừu tượng",
  academic: "học thuật",
  accessible: "dễ tiếp cận",
  accessory: "phụ kiện",
  "according to": "theo như",
  acknowledgment: "sự xác nhận, lời cảm ơn",
  acknowledgement: "sự xác nhận, lời cảm ơn",
  acquaintance: "người quen",
  active: "năng động, tích cực",
  abandoned: "bị bỏ rơi",
  aboriginal: "bản địa",
  abuse: "lạm dụng, ngược đãi",
  accessibility: "khả năng tiếp cận",
  actively: "một cách tích cực",
  actual: "thực tế",
  acute: "cấp tính, sâu sắc",
  adaptable: "dễ thích nghi",
  adopted: "được nhận nuôi, đã được chọn",
  advent: "sự xuất hiện, sự đến",
  yawn: "ngáp",
  yearn: "khao khát",
  zip: "khóa kéo, phóng nhanh",
  account: "tài khoản, bản tường thuật",
  access: "quyền truy cập, lối vào",
  aluminum: "nhôm",
  daytime: "ban ngày",
  inhabit: "sinh sống ở",
  inventor: "nhà phát minh",
  relieved: "nhẹ nhõm",
  unofficial: "không chính thức",
  worthwhile: "đáng giá, đáng làm",
  confusing: "gây bối rối",
  simultaneously: "đồng thời",
  provided: "miễn là, với điều kiện",
  beef: "thịt bò",
  behind: "phía sau",
  being: "sinh vật, sự tồn tại",
  beside: "bên cạnh",
  blank: "để trống, trống",
  blue: "màu xanh dương",
  bottom: "đáy, phía dưới",
  birth: "sự sinh ra",
  ox: "con bò đực",
  worst: "tệ nhất",
  abandoned: "bị bỏ rơi"
};

const SKIP_WORDS = new Set(["'m", "'re", "'ve", "'ll", "'d"]);

const POS_MAP = {
  noun: ["N", "noun", "n"],
  verb: ["V", "verb"],
  adjective: ["A", "adj"],
  adverb: ["D", "adv"],
  preposition: ["E"],
  determiner: ["X"],
  pronoun: ["P", "pron"],
  conjunction: ["C"],
  "modal verb": ["V"],
  "be-verb": ["V"],
  "do-verb": ["V"],
  "have-verb": ["V"]
};

function decodeXml(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function loadSharedStrings() {
  const xml = fs.readFileSync(path.join(xlsxDir, "xl", "sharedStrings.xml"), "utf8");
  return [...xml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map(match =>
    [...match[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(part => decodeXml(part[1])).join("")
  );
}

function colIndex(cellRef) {
  const letters = cellRef.replace(/\d+/g, "");
  let n = 0;
  for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function parseSheet(sheetFile, shared) {
  const xml = fs.readFileSync(path.join(xlsxDir, "xl", "worksheets", sheetFile), "utf8");
  const rows = [];
  for (const rowMatch of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const cellMatch of rowMatch[1].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cellMatch[1];
      const body = cellMatch[2];
      const ref = /r="([A-Z]+\d+)"/.exec(attrs)?.[1];
      if (!ref) continue;
      const idx = colIndex(ref);
      let value = "";
      if (/t="s"/.test(attrs)) {
        const s = /<v>(\d+)<\/v>/.exec(body)?.[1];
        value = s != null ? shared[Number(s)] : "";
      } else if (/t="inlineStr"/.test(attrs)) {
        value = [...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(part => decodeXml(part[1])).join("");
      } else {
        value = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1] || "";
      }
      cells[idx] = value;
    }
    rows.push(cells);
  }
  return rows;
}

function normalizeHeadword(raw) {
  return String(raw || "")
    .split("/")[0]
    .replace(/\s+/g, " ")
    .trim();
}

function cleanGloss(text) {
  return String(text || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\([^)]*thế kỷ[^)]*\)/gi, "")
    .replace(/\s+/g, " ")
    .replace(/^[,;.\s]+|[,;.\s]+$/g, "")
    .trim();
}

function shortenGloss(text) {
  const cleaned = cleanGloss(text);
  if (!cleaned) return "";
  const first = cleaned.split(/[.;]/)[0].trim();
  if (first.length <= 48) return first;
  return first.slice(0, 48).replace(/\s+\S*$/, "").trim();
}

function pickGloss(defs, posList) {
  const wanted = new Set();
  for (const pos of posList) {
    for (const mapped of POS_MAP[pos] || []) wanted.add(mapped);
  }
  const ranked = [...defs].sort((a, b) => {
    const aMatch = wanted.size && wanted.has(a.pos) ? 0 : 1;
    const bMatch = wanted.size && wanted.has(b.pos) ? 0 : 1;
    if (aMatch !== bMatch) return aMatch - bMatch;
    return cleanGloss(a.definition).length - cleanGloss(b.definition).length;
  });
  for (const item of ranked) {
    const gloss = shortenGloss(item.definition);
    if (!gloss) continue;
    if (/^(dùng để|viết tắt)/i.test(gloss)) continue;
    return gloss;
  }
  return "";
}

function loadFlashcardGlosses() {
  const file = path.join(dataDir, "flashcard-vocab.json");
  if (!fs.existsSync(file)) return new Map();
  const items = JSON.parse(fs.readFileSync(file, "utf8"));
  const map = new Map();
  for (const item of items) {
    const vi = (item.translations || []).find(entry => entry.language === "vi")?.translation?.trim();
    if (vi) map.set(String(item.word).toLowerCase(), vi);
  }
  return map;
}

function pickIpa(rows) {
  if (!rows.length) return "";
  const us = rows.find(row => /us|nAmE|american/i.test(row.region || ""));
  const uk = rows.find(row => /uk|brE|british/i.test(row.region || ""));
  return (us || uk || rows[0]).ipa || "";
}

function loadLevel(sheetFile, level, shared) {
  const rows = parseSheet(sheetFile, shared);
  const header = rows[0].map(value => String(value || "").toLowerCase());
  const headIdx = header.indexOf("headword");
  const posIdx = header.indexOf("pos");
  const items = [];
  for (const row of rows.slice(1)) {
    const headword = normalizeHeadword(row[headIdx]);
    if (!headword) continue;
    items.push({
      headword,
      pos: String(row[posIdx] || "").toLowerCase(),
      level
    });
  }
  return items;
}

function build() {
  const shared = loadSharedStrings();
  const raw = [
    ...loadLevel("sheet3.xml", 1, shared),
    ...loadLevel("sheet4.xml", 2, shared),
    ...loadLevel("sheet5.xml", 3, shared),
    ...loadLevel("sheet6.xml", 4, shared)
  ];
  const byWord = new Map();
  for (const item of raw) {
    const key = item.headword.toLowerCase();
    const current = byWord.get(key);
    if (!current) {
      byWord.set(key, { headword: item.headword, level: item.level, pos: new Set([item.pos].filter(Boolean)) });
    } else {
      current.level = Math.min(current.level, item.level);
      if (item.pos) current.pos.add(item.pos);
    }
  }

  const currentGloss = new Map();
  const currentVocabPath = path.join(root, "js", "english-vocabulary.js");
  if (fs.existsSync(currentVocabPath)) {
    const src = fs.readFileSync(currentVocabPath, "utf8");
    const re = /hanzi:\s*"([^"]+)",\s*pinyin:\s*"([^"]*)",\s*vietnamese:\s*"([^"]+)"/g;
    let match;
    while ((match = re.exec(src))) {
      currentGloss.set(match[1].toLowerCase(), match[3]);
    }
  }

  const flashcardGloss = loadFlashcardGlosses();
  const db = new DatabaseSync(path.join(dataDir, "dictionary_en_vi.db"));
  const findWord = db.prepare("SELECT id, word FROM words WHERE lower(word) = lower(?)");
  const findDefs = db.prepare(`
    SELECT d.definition, d.pos
    FROM word_definitions wd
    JOIN definitions d ON d.id = wd.definition_id
    WHERE wd.word_id = ?
  `);
  const findIpa = db.prepare("SELECT ipa, region FROM pronunciations WHERE word_id = ?");

  const words = [];
  const missing = [];
  let id = 1;
  const sorted = [...byWord.values()].sort((a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    const aWord = /^[a-z]/i.test(a.headword) ? 0 : 1;
    const bWord = /^[a-z]/i.test(b.headword) ? 0 : 1;
    if (aWord !== bWord) return aWord - bWord;
    return a.headword.localeCompare(b.headword, "en");
  });

  for (const item of sorted) {
    const key = item.headword.toLowerCase();
    if (SKIP_WORDS.has(key)) continue;
    const variants = [
      item.headword,
      key,
      key.replace(/-/g, " "),
      key.replace(/\s+/g, "-"),
      key.replace(/our/g, "or"),
      key.replace(/ise$/g, "ize"),
      key.replace(/isation$/g, "ization")
    ];
    let dict = null;
    for (const variant of variants) {
      dict = findWord.get(variant);
      if (dict) break;
    }
    const defs = dict ? findDefs.all(dict.id) : [];
    const ipaRows = dict ? findIpa.all(dict.id) : [];
    const vietnamese = MANUAL_GLOSS[key] || currentGloss.get(key) || flashcardGloss.get(key) || pickGloss(defs, [...item.pos]);
    if (!vietnamese) {
      missing.push(item.headword);
      continue;
    }
    words.push({
      id: id++,
      hanzi: item.headword,
      pinyin: pickIpa(ipaRows),
      vietnamese,
      level: item.level
    });
  }

  const counts = {
    a1: words.filter(word => word.level === 1).length,
    a2: words.filter(word => word.level === 2).length,
    b1: words.filter(word => word.level === 3).length,
    b2: words.filter(word => word.level === 4).length
  };

  const lines = [
    "// English vocabulary, CEFR A1-B2, with Vietnamese translations",
    "// Word list: CEFR-J Wordlist Version 1.6, Tono Laboratory, Tokyo University of Foreign Studies",
    "// Vietnamese glosses: learner notes + flashcard dataset + Skypedia English-Vietnamese dictionary (CC BY-SA)",
    "// IPA: Skypedia English-Vietnamese dictionary (CC BY-SA)",
    "const EN_VOCABULARY = ["
  ];
  for (const word of words) {
    lines.push(
      `  { id: ${word.id}, hanzi: ${JSON.stringify(word.hanzi)}, pinyin: ${JSON.stringify(word.pinyin)}, vietnamese: ${JSON.stringify(word.vietnamese)}, level: ${word.level} },`
    );
  }
  lines.push("];", "");
  fs.writeFileSync(path.join(root, "js", "english-vocabulary.js"), lines.join("\n"), "utf8");
  fs.writeFileSync(
    path.join(dataDir, "english-build-report.json"),
    JSON.stringify({ total: words.length, counts, missingCount: missing.length, missing }, null, 2),
    "utf8"
  );
  console.log(`Wrote ${words.length} entries (A1 ${counts.a1}, A2 ${counts.a2}, B1 ${counts.b1}, B2 ${counts.b2})`);
  console.log(`Missing glosses: ${missing.length}`);
  if (missing.length) console.log(missing.slice(0, 40).join(", "));
}

build();

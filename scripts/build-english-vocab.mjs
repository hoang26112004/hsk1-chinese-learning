/**
 * Build English A1-A2 vocabulary for the static site.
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
  "thank you": "cảm ơn bạn"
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
  const raw = [...loadLevel("sheet3.xml", 1, shared), ...loadLevel("sheet4.xml", 2, shared)];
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
    const dict = findWord.get(item.headword) || findWord.get(key);
    const defs = dict ? findDefs.all(dict.id) : [];
    const ipaRows = dict ? findIpa.all(dict.id) : [];
    const vietnamese = MANUAL_GLOSS[key] || flashcardGloss.get(key) || pickGloss(defs, [...item.pos]);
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
    a2: words.filter(word => word.level === 2).length
  };

  const lines = [
    "// English vocabulary, CEFR A1-A2, with Vietnamese translations",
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
    JSON.stringify({ total: words.length, counts, missingCount: missing.length, missing: missing.slice(0, 80) }, null, 2),
    "utf8"
  );
  console.log(`Wrote ${words.length} entries (A1 ${counts.a1}, A2 ${counts.a2})`);
  console.log(`Missing glosses: ${missing.length}`);
  if (missing.length) console.log(missing.slice(0, 40).join(", "));
}

build();

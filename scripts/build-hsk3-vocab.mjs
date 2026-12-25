/**
 * Build HSK 3.0 levels 1-6 vocabulary for the static site.
 *
 * Word list: November 2025 HSK exam syllabus (中外语言交流合作中心),
 * cross-checked against the official PDF extract.
 * Vietnamese glosses: existing site translations, then CVDICT (CC BY-SA 4.0).
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(__dirname, "data");

const MANUAL_GLOSS = {
  "爱|ài": "yêu, thích",
  "八|bā": "số tám",
  "吧|ba": "nhé, đi (trợ từ)",
  "半|bàn": "một nửa",
  "本|běn": "quyển (lượng từ sách)",
  "边|biān": "bên, cạnh",
  "不|bù": "không",
  "不客气|bú kèqi": "không có gì, đừng khách sáo",
  "不要|búyào": "đừng",
  "的|de": "của (trợ từ sở hữu)",
  "第|dì": "thứ (số thứ tự)",
  "点|diǎn": "giờ, điểm",
  "都|dōu": "đều, cả",
  "对|duì": "đúng, đối với",
  "多|duō": "nhiều",
  "分|fēn": "phút, điểm, chia",
  "个|gè": "cái, chiếc (lượng từ)",
  "还|hái": "vẫn, còn",
  "和|hé": "và, với",
  "很|hěn": "rất",
  "后|hòu": "sau, phía sau",
  "会|huì": "biết, sẽ",
  "几|jǐ": "mấy",
  "件|jiàn": "chiếc (lượng từ áo quần, việc)",
  "叫|jiào": "gọi, tên là",
  "了|le": "rồi (trợ từ)",
  "两|liǎng": "hai",
  "吗|ma": "không? (câu hỏi)",
  "们|men": "các (số nhiều)",
  "哪|nǎ": "nào",
  "那|nà": "đó, kia",
  "呢|ne": "nhỉ, vậy (trợ từ)",
  "你|nǐ": "bạn",
  "你好|nǐ hǎo": "xin chào",
  "您|nín": "ngài, ông/bà (lịch sự)",
  "请|qǐng": "xin mời, làm ơn",
  "请问|qǐngwèn": "xin hỏi",
  "是|shì": "là",
  "太|tài": "quá, rất",
  "喂|wèi": "alo (gọi điện)",
  "我|wǒ": "tôi",
  "我们|wǒmen": "chúng tôi",
  "要|yào": "muốn, cần",
  "也|yě": "cũng",
  "一|yī": "số một",
  "一下|yíxià": "một chút",
  "一点儿|yìdiǎnr": "một chút",
  "一些|yìxiē": "một số",
  "有的|yǒude": "có người/cái thì...",
  "有点儿|yǒudiǎnr": "hơi, một chút",
  "有些|yǒuxiē": "có một số",
  "在|zài": "ở, đang",
  "再|zài": "lại, nữa",
  "这|zhè": "này, đây",
  "只|zhī": "con (lượng từ động vật)",
  "只|zhǐ": "chỉ",
  "正在|zhèngzài": "đang",
  "啊|a": "a, à (trợ từ)",
  "别|bié": "đừng",
  "着|zhe": "đang (trợ từ)",
  "过|guo": "đã từng (trợ từ)",
  "得|de": "được (trợ từ bổ ngữ)",
  "地|de": "một cách (trợ từ trạng ngữ)",
  "把|bǎ": "đem, lấy (câu chữ 把)",
  "被|bèi": "bị, được",
  "比|bǐ": "so với",
  "从|cóng": "từ",
  "向|xiàng": "về phía, hướng",
  "往|wǎng": "về phía",
  "为|wèi": "vì, cho",
  "为了|wèile": "để, vì",
  "因为|yīnwèi": "bởi vì",
  "所以|suǒyǐ": "cho nên",
  "虽然|suīrán": "tuy, mặc dù",
  "但是|dànshì": "nhưng",
  "如果|rúguǒ": "nếu",
  "或者|huòzhě": "hoặc",
  "还是|háishi": "hay là, vẫn",
  "已经|yǐjīng": "đã",
  "最|zuì": "nhất",
  "更|gèng": "hơn, càng",
  "非常|fēicháng": "vô cùng, rất",
  "真|zhēn": "thật, thật là",
  "太|tài": "quá, rất",
  "百|bǎi": "một trăm",
  "车|chē": "xe",
  "国|guó": "nước, quốc gia",
  "大学|dàxué": "đại học",
  "店|diàn": "cửa hàng, quán",
  "好玩儿|hǎowánr": "vui, thú vị",
  "面条儿|miàntiáor": "mì sợi",
  "这里|zhèlǐ": "ở đây",
  "雪|xuě": "tuyết",
  "子|zi": "hậu tố danh từ",
  "花|huā|动": "tiêu (tiền, thời gian)",
  "花|huā|名、（形）": "hoa",
  "班|bān": "lớp, ca",
  "帮|bāng": "giúp",
  "包|bāo": "túi, gói, bao",
  "本子|běnzi": "vở",
  "不错|búcuò": "không tệ, khá tốt",
  "词|cí": "từ, từ ngữ",
  "次|cì": "lần",
  "车站|chēzhàn": "bến xe, nhà ga",
  "出|chū": "đi ra, ra ngoài",
  "等|děng": "đợi, chờ",
  "拿|ná": "cầm, lấy",
  "遍|biàn": "lần, lượt",
  "草|cǎo": "cỏ",
  "船|chuán": "thuyền, tàu",
  "碗|wǎn": "bát, chén",
  "纸|zhǐ": "giấy",
  "点|diǎn|动、（名、量）": "gọi món, chọn",
  "大厦|dàshà": "tòa nhà lớn, cao ốc",
  "不已|bùyǐ": "không ngớt, mãi không thôi",
  "新媒体|xīnméitǐ": "truyền thông mới",
  "新能源|xīnnéngyuán": "năng lượng mới",
  "诸多|zhūduō": "nhiều, đủ thứ"
};

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const header = lines[0].split(",");
  return lines.slice(1).map(line => {
    const cols = line.split(",");
    const row = {};
    header.forEach((key, i) => {
      row[key.trim()] = (cols[i] || "").trim();
    });
    return row;
  });
}

function normalizeHanzi(hanzi) {
  return hanzi.replace(/[’']/g, "'").replace(/\d+$/g, "");
}

function normalizePinyin(pinyin) {
  return pinyin
    .replace(/ü/g, "v")
    .replace(/u:/g, "v")
    .replace(/[’']/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function toneNumberSyllable(syllable) {
  const raw = syllable.normalize("NFD");
  let tone = 5;
  if (raw.includes("\u0304")) tone = 1;
  else if (raw.includes("\u0301")) tone = 2;
  else if (raw.includes("\u030c")) tone = 3;
  else if (raw.includes("\u0300")) tone = 4;
  const base = raw
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ü/gi, "v")
    .replace(/u:/gi, "v")
    .replace(/[^a-zA-ZvV]/g, "")
    .toLowerCase();
  return base ? `${base}${tone}` : "";
}

function pinyinToNumbered(pinyin) {
  return pinyin
    .split(/[\s/]+/)
    .map(toneNumberSyllable)
    .filter(Boolean)
    .join(" ");
}

function parseOldVocabulary(filePath) {
  let src = "";
  try {
    src = execSync("git show HEAD:js/vocabulary.js", { cwd: root, encoding: "utf8" });
  } catch {
    if (!fs.existsSync(filePath)) return new Map();
    src = fs.readFileSync(filePath, "utf8");
  }
  if (src.includes("HSK 3.0 vocabulary") && fs.existsSync(filePath)) {
    try {
      src = execSync("git show HEAD:js/vocabulary.js", { cwd: root, encoding: "utf8" });
    } catch {
      src = fs.readFileSync(filePath, "utf8");
    }
  }
  const map = new Map();
  const re = /\{\s*hanzi:\s*"([^"]+)"\s*,\s*pinyin:\s*"([^"]+)"\s*,\s*vietnamese:\s*"([^"]+)"/g;
  let match;
  while ((match = re.exec(src))) {
    map.set(`${normalizeHanzi(match[1])}|${normalizePinyin(match[2])}`, match[3]);
    map.set(normalizeHanzi(match[1]), match[3]);
  }
  return map;
}

function parseCvdict(filePath) {
  const map = new Map();
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const re = /^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/$/;
  for (const line of lines) {
    if (!line || line.startsWith("#") || line.startsWith("#!")) continue;
    const match = line.match(re);
    if (!match) continue;
    const simp = match[2];
    const numberedRaw = match[3].replace(/u:/g, "v");
    const numbered = numberedRaw.toLowerCase();
    const senses = match[4].split("/").map(s => s.trim()).filter(Boolean);
    const surname = senses.every(sense => /^họ \[/.test(sense));
    if (!map.has(simp)) map.set(simp, []);
    map.get(simp).push({ numbered, numberedRaw, senses, surname });
  }
  return map;
}

function shortenGloss(text) {
  let gloss = text
    .replace(/\([^)]*\)/g, "")
    .replace(/（[^）]*）/g, "")
    .replace(/\s+/g, " ")
    .replace(/^[;,\s]+|[;,\s]+$/g, "")
    .trim();
  if (gloss.length > 42) {
    const cut = gloss.slice(0, 42);
    const lastBreak = Math.max(cut.lastIndexOf(";"), cut.lastIndexOf(","), cut.lastIndexOf("/"));
    gloss = (lastBreak > 18 ? cut.slice(0, lastBreak) : cut).trim();
  }
  return gloss;
}

function isWeakSense(sense) {
  return (
    /^CL:/.test(sense) ||
    /^LT:/.test(sense) ||
    /^họ \[/.test(sense) ||
    /^biến thể/.test(sense) ||
    /Tứ thư/.test(sense) ||
    /^\(dùng/.test(sense) ||
    /^dùng sau/.test(sense)
  );
}

function resolveVariant(cvdict, sense, depth = 0) {
  if (depth > 2) return "";
  const ref = sense.match(/của\s+([^\[\]|]+)(?:\|([^\[\]|]+))?\s*\[([^\]]+)\]/);
  if (!ref) return "";
  const target = (ref[2] || ref[1] || "").trim();
  const numbered = ref[3].toLowerCase().replace(/u:/g, "v");
  const entries = (cvdict.get(target) || []).filter(entry => !entry.surname);
  const ranked = [...entries].sort((a, b) => {
    const aMatch = a.numbered === numbered ? 0 : 1;
    const bMatch = b.numbered === numbered ? 0 : 1;
    if (aMatch !== bMatch) return aMatch - bMatch;
    const aUseful = a.senses.some(sense => !isWeakSense(sense)) ? 0 : 1;
    const bUseful = b.senses.some(sense => !isWeakSense(sense)) ? 0 : 1;
    return aUseful - bUseful;
  });
  const chosen = ranked[0];
  if (!chosen) return "";
  const useful = chosen.senses.find(item => !isWeakSense(item));
  if (useful) return useful;
  const nested = chosen.senses.find(item => /^biến thể/.test(item));
  return nested ? resolveVariant(cvdict, nested, depth + 1) : "";
}

function lookupCvdict(cvdict, hanzi, pinyin, pos = "") {
  const entries = (cvdict.get(hanzi) || []).filter(entry => !entry.surname);
  if (!entries.length) return "";
  const numbered = pinyinToNumbered(pinyin);
  const firstSyllable = numbered.split(" ")[0];
  const exact = entries.filter(entry => entry.numbered === numbered);
  const loose = entries.filter(entry => entry.numbered.replace(/5/g, "") === numbered.replace(/5/g, ""));
  const sameStart = entries.filter(entry => entry.numbered.split(" ")[0] === firstSyllable);
  const pool = exact.length ? exact : loose.length ? loose : sameStart.length ? sameStart : entries;
  const ranked = [...pool].sort((a, b) => {
    const aUseful = a.senses.some(sense => !isWeakSense(sense)) ? 0 : 1;
    const bUseful = b.senses.some(sense => !isWeakSense(sense)) ? 0 : 1;
    return aUseful - bUseful;
  });
  const chosen = ranked[0];
  let useful = chosen.senses.filter(sense => !isWeakSense(sense));
  if (useful[0]) return shortenGloss(useful[0].replace(/;/g, ",")) || useful[0];
  const variant = chosen.senses.find(sense => /^biến thể/.test(sense));
  if (variant) {
    const resolved = resolveVariant(cvdict, variant);
    return shortenGloss(resolved.replace(/;/g, ",")) || resolved;
  }
  return "";
}

function parseCurrentById(filePath) {
  const map = new Map();
  if (!fs.existsSync(filePath)) return map;
  const src = fs.readFileSync(filePath, "utf8");
  const re = /\{\s*id:\s*(\d+),\s*hanzi:\s*"([^"]+)",\s*pinyin:\s*"([^"]+)",\s*vietnamese:\s*"([^"]+)"/g;
  let match;
  while ((match = re.exec(src))) {
    map.set(Number(match[1]), match[4]);
  }
  return map;
}

function loadOfficialWords() {
  const files = ["hsk-1.csv", "hsk-2.csv", "hsk-3.csv", "hsk-4.csv", "hsk-5.csv", "hsk-6.csv"];
  const words = [];
  for (const file of files) {
    const rows = parseCsv(fs.readFileSync(path.join(dataDir, file), "utf8"));
    for (const row of rows) {
      words.push({
        id: Number(row.id),
        level: Number(row.level),
        hanzi: normalizeHanzi(row.hanzi),
        pinyin: row.pinyin.replace(/’/g, "'"),
        pos: row.part_of_speech,
        homograph: row.homograph
      });
    }
  }
  return words.sort((a, b) => a.id - b.id);
}

function verifyAgainstSyllabus(words) {
  const syllabusPath = path.join(dataDir, "hsk-syllabus-2025.txt");
  if (!fs.existsSync(syllabusPath)) {
    return { checked: false, missing: [] };
  }
  const text = fs.readFileSync(syllabusPath, "utf8");
  const missing = words.filter(word => !text.includes(word.hanzi));
  return { checked: true, missing };
}

function build() {
  const official = loadOfficialWords();
  if (official.length !== 5400) {
    throw new Error(`Expected 5400 HSK 1-6 entries, got ${official.length}`);
  }

  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  official.forEach(word => {
    counts[word.level] += 1;
  });
  if (counts[1] !== 300 || counts[2] !== 200 || counts[3] !== 500 || counts[4] !== 1000 || counts[5] !== 1600 || counts[6] !== 1800) {
    throw new Error(`Unexpected level counts: ${JSON.stringify(counts)}`);
  }

  const verification = verifyAgainstSyllabus(official);
  if (verification.checked && verification.missing.length) {
    console.warn("Words not found as raw strings in syllabus extract:");
    verification.missing.forEach(word => console.warn(`- ${word.id} ${word.hanzi}`));
  }

  const currentGloss = parseCurrentById(path.join(root, "js", "vocabulary.js"));
  const oldGloss = parseOldVocabulary(path.join(root, "js", "vocabulary.js"));
  const cvdict = parseCvdict(path.join(dataDir, "CVDICT.u8"));
  const missing = [];

  const built = official.map(word => {
    const key = `${word.hanzi}|${normalizePinyin(word.pinyin)}`;
    const vietnamese =
      currentGloss.get(word.id) ||
      MANUAL_GLOSS[`${key}|${word.pos}`] ||
      MANUAL_GLOSS[key] ||
      MANUAL_GLOSS[`${word.hanzi}|${word.pinyin}`] ||
      oldGloss.get(key) ||
      lookupCvdict(cvdict, word.hanzi, word.pinyin, word.pos) ||
      oldGloss.get(word.hanzi) ||
      "";
    if (!vietnamese) missing.push(`${word.id} ${word.hanzi} ${word.pinyin}`);
    return {
      id: word.id,
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      vietnamese: vietnamese || word.hanzi,
      level: word.level
    };
  });

  const outputWords = built;
  const lines = [
    "// HSK 3.0 vocabulary, levels 1-6, with Vietnamese translations",
    "// Word list: Syllabus for the Chinese Proficiency Test, November 2025",
    "// Vietnamese glosses: site notes + CVDICT (CC BY-SA 4.0, Phong Phan)",
    "const HSK_VOCABULARY = ["
  ];
  for (const word of outputWords) {
    lines.push(
      `  { id: ${word.id}, hanzi: ${JSON.stringify(word.hanzi)}, pinyin: ${JSON.stringify(word.pinyin)}, vietnamese: ${JSON.stringify(word.vietnamese)}, level: ${word.level} },`
    );
  }
  lines.push("];", "", "const HSK1_VOCABULARY = HSK_VOCABULARY;", "");

  fs.writeFileSync(path.join(root, "js", "vocabulary.js"), lines.join("\n"), "utf8");
  fs.writeFileSync(
    path.join(dataDir, "hsk3-build-report.json"),
    JSON.stringify(
      {
        totalOfficial: official.length,
        counts,
        missingVietnamese: missing,
        syllabusMissing: verification.missing.map(word => word.hanzi)
      },
      null,
      2
    ),
    "utf8"
  );

  console.log(`Wrote ${outputWords.length} entries to js/vocabulary.js`);
  console.log(`Missing Vietnamese glosses: ${missing.length}`);
  if (missing.length) console.log(missing.join("\n"));
}

build();

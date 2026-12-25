import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "data");
const lines = fs.readFileSync(path.join(dataDir, "hsk-syllabus-2025.txt"), "utf8").split(/\r?\n/);
const rows = [];

function cleanPinyin(value) {
  return value.replace(/汉考国际/g, "").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
}

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  const match = line.match(/^(\d+)\s+(\d)(?:（[^）]+）)?\s+(\S+)\s+(\S.*)$/);
  if (!match) continue;
  const id = Number(match[1]);
  if (id < 1 || id > 5400) continue;

  const level = Number(match[2]);
  const rawHanzi = match[3];
  let rest = match[4].trim();
  let next = i + 1;
  while (next < lines.length && !lines[next].trim()) next += 1;
  if (next < lines.length && /汉考国际\s*$/.test(lines[next].trim()) && !/^\d+\s+/.test(lines[next].trim())) {
    rest = `${rest} ${lines[next].trim()}`;
  }

  rest = rest.replace(/汉考国际/g, "").trim();
  const parts = rest.split(/\s+/);
  let pinyin = "";
  let pos = "";
  if (parts.length === 1) {
    pinyin = parts[0];
  } else {
    const last = parts[parts.length - 1];
    if (/[\u4e00-\u9fff（）()]/.test(last) || /^(名|动|形|副|代|量|介|连|助|叹|数|前缀|后缀)/.test(last)) {
      pos = last;
      pinyin = parts.slice(0, -1).join(" ");
    } else {
      pinyin = parts.join(" ");
    }
  }

  rows.push({
    id,
    level,
    hanzi: rawHanzi.replace(/\d+$/g, ""),
    rawHanzi,
    pinyin: cleanPinyin(pinyin),
    pos,
    homograph: /\d$/.test(rawHanzi) ? rawHanzi.slice(-1) : ""
  });
}

const byId = new Map();
for (const row of rows) {
  if (!byId.has(row.id)) byId.set(row.id, row);
}

const missing = [];
for (let id = 1001; id <= 5400; id++) {
  if (!byId.has(id)) missing.push(id);
}

const counts = { 4: 0, 5: 0, 6: 0 };
for (const row of byId.values()) {
  if (row.level >= 4) counts[row.level] += 1;
}

const emptyPinyin = [...byId.values()].filter(row => row.level >= 4 && !row.pinyin);
const samples = [1120, 2200, 3680, 4130, 1033, 5400].map(id => byId.get(id));
console.log(JSON.stringify({ counts, missingCount: missing.length, missing: missing.slice(0, 20), emptyPinyin, samples }, null, 2));

if (counts[4] !== 1000 || counts[5] !== 1600 || counts[6] !== 1800 || missing.length) {
  throw new Error("HSK 4-6 extract is incomplete");
}

for (const level of [4, 5, 6]) {
  const levelRows = [...byId.values()].filter(row => row.level === level).sort((a, b) => a.id - b.id);
  const csv = [
    "id,level,hanzi,pinyin,part_of_speech,entry,homograph,level_label,source_pdf_page",
    ...levelRows.map(row =>
      [row.id, row.level, row.hanzi, row.pinyin, row.pos, row.rawHanzi, row.homograph, String(row.level), ""].join(",")
    )
  ].join("\n");
  fs.writeFileSync(path.join(dataDir, `hsk-${level}.csv`), `${csv}\n`, "utf8");
  console.log(`Wrote hsk-${level}.csv (${levelRows.length})`);
}

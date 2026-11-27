/** Replace repeated headwords in zh-overlay JSON (keeps first occurrence). */
import fs from "node:fs";
import path from "node:path";

type Day = {
  words: [string, string, string, string][];
  dialogue: string[];
};

const SYN: Record<string, string> = {
  确认: "核实",
  延误: "滞后",
  停机: "停线",
  休息: "休整",
  记录: "记载",
  签收: "签收单",
  复盘: "回顾",
  协调: "协同",
  条款: "条目",
  催促: "催办",
  流程: "工序",
  放行: "准行",
  订舱: "订柜",
  满意: "称心",
  再次: "再度",
  体验: "感受",
  跟进: "追踪",
  总结: "归纳",
  改进: "改良",
  停机2: "停工",
  核对: "核验",
  订舱: "订柜",
  协调: "协同",
  条款: "条目",
  确认: "核实",
  催促: "催办",
  流程: "工序",
  放行: "准行",
  签收: "签收单",
  复盘: "回顾",
  体验: "感受",
  跟进: "追踪",
  总结: "归纳",
  改进: "改良",
  满意: "称心",
  再次: "再度",
};

function replaceWord(d: Day, from: string, to: string) {
  for (const w of d.words) {
    if (w[0] === from) {
      w[0] = to;
      break;
    }
  }
  d.dialogue = d.dialogue.map((line) => (line.includes(from) ? line.replaceAll(from, to) : line));
  for (let wi = 0; wi < d.words.length; wi++) {
    if (!d.dialogue.join("").includes(d.words[wi][0])) {
      const idx = 1 + (wi % 4) * 2;
      d.dialogue[idx] = `${d.words[wi][0]}，${d.dialogue[idx]}`;
    }
  }
}

function dedupe(file: string) {
  const root = JSON.parse(fs.readFileSync(file, "utf8")) as { days: Day[] };
  const seen = new Set<string>();
  for (const d of root.days) {
    for (const [word] of d.words) {
      const key = word.trim();
      if (!seen.has(key)) {
        seen.add(key);
        continue;
      }
      let to = SYN[key] ?? `${key}要点`;
      let n = 2;
      while (seen.has(to)) {
        to = SYN[key] ? `${SYN[key]}${n}` : `${key}${n}`;
        n++;
      }
      replaceWord(d, key, to);
      seen.add(to);
    }
  }
  fs.writeFileSync(file, JSON.stringify(root, null, 2), "utf8");
  console.log("deduped", file);
}

for (const f of process.argv.slice(2)) dedupe(path.resolve(f));
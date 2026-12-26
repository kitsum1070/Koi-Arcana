import type { LocalizedText } from "../packs/types";
import { isValidMmDd, normalizeMmDd } from "./weather";

export type FestiveMotif = "snow" | "lantern" | "spark" | "petal" | "star" | "ember";

type FestivalRule =
  | { calendar: "solar"; month: number; day: number }
  | { calendar: "lunar"; month: number; day: number }
  | { calendar: "winter_solstice" };

export interface FestivalDef {
  id: string;
  name: LocalizedText;
  note: LocalizedText;
  greeting: LocalizedText;
  step: LocalizedText;
  seal: LocalizedText;
  motif: FestiveMotif;
  rule: FestivalRule;
  days?: number;
}

export interface FestivalOccurrence {
  def: FestivalDef;
  date: Date;
  mmdd: string;
  daysUntil: number;
}

export interface TodayFestival {
  id: string;
  name: LocalizedText;
  greeting: LocalizedText;
  note: LocalizedText | null;
  step: LocalizedText | null;
  seal: LocalizedText | null;
  motif: FestiveMotif;
  builtIn: boolean;
}

export const FESTIVAL_DEFS: FestivalDef[] = [
  {
    id: "new_year",
    name: { hk: "元旦", ja: "元日", en: "New Year" },
    note: { hk: "新年第一頁", ja: "新年の最初の頁", en: "First page of the year" },
    greeting: { hk: "新年快樂", ja: "あけましておめでとう", en: "Happy New Year" },
    step: { hk: "寫下今年最想完成的一件事", ja: "今年いちばんやりたいことを一つ書く", en: "Write down one thing you want to finish this year" },
    seal: { hk: "元", ja: "元" },
    motif: "spark",
    rule: { calendar: "solar", month: 1, day: 1 }
  },
  {
    id: "lunar_new_year",
    name: { hk: "農曆新年", ja: "旧正月", en: "Lunar New Year" },
    note: { hk: "初一迎春", ja: "迎春", en: "Welcoming spring" },
    greeting: { hk: "新春快樂", ja: "新春おめでとう", en: "Happy Lunar New Year" },
    step: { hk: "給家人傳一句新年祝福", ja: "家族に新年のひとことを送る", en: "Send a short New Year greeting to family" },
    seal: { hk: "春", ja: "春" },
    motif: "lantern",
    rule: { calendar: "lunar", month: 1, day: 1 },
    days: 3
  },
  {
    id: "valentine",
    name: { hk: "情人節", ja: "バレンタイン", en: "Valentine's Day" },
    note: { hk: "朱古力與信箋", ja: "ショコラと手紙", en: "Chocolates and notes" },
    greeting: { hk: "情人節快樂", ja: "ハッピーバレンタイン", en: "Happy Valentine's Day" },
    step: { hk: "寫一張小卡給在意的人", ja: "大切な人に小さなカードを書く", en: "Write a short card for someone you care about" },
    seal: { hk: "戀", ja: "恋" },
    motif: "petal",
    rule: { calendar: "solar", month: 2, day: 14 }
  },
  {
    id: "lantern_festival",
    name: { hk: "元宵節", ja: "元宵節", en: "Lantern Festival" },
    note: { hk: "花燈與湯圓", ja: "灯籠の夜", en: "Lanterns and tangyuan" },
    greeting: { hk: "元宵快樂", ja: "元宵節おめでとう", en: "Happy Lantern Festival" },
    step: { hk: "煮一碗湯圓慢慢吃", ja: "湯圓を一杯、ゆっくり味わう", en: "Make a warm bowl of tangyuan and enjoy it slowly" },
    seal: { hk: "燈", ja: "灯" },
    motif: "lantern",
    rule: { calendar: "lunar", month: 1, day: 15 }
  },
  {
    id: "hinamatsuri",
    name: { hk: "女兒節", ja: "ひな祭り", en: "Hinamatsuri" },
    note: { hk: "桃花與雛偶", ja: "桃の花と雛人形", en: "Peach blossom dolls" },
    greeting: { hk: "女兒節快樂", ja: "楽しいひな祭りを", en: "Happy Hinamatsuri" },
    step: { hk: "泡一杯甜茶，整理一格抽屜", ja: "甘いお茶を淹れて引き出しを一段片づける", en: "Brew a cup of sweet tea and tidy one drawer" },
    seal: { hk: "雛", ja: "雛" },
    motif: "petal",
    rule: { calendar: "solar", month: 3, day: 3 }
  },
  {
    id: "white_day",
    name: { hk: "白色情人節", ja: "ホワイトデー", en: "White Day" },
    note: { hk: "回禮之日", ja: "お返しの日", en: "A day for replies" },
    greeting: { hk: "白色情人節快樂", ja: "ハッピーホワイトデー", en: "Happy White Day" },
    step: { hk: "回覆一則一直未回的訊息", ja: "返しそびれていた連絡に返事をする", en: "Reply to one message you have been meaning to answer" },
    seal: { hk: "白", ja: "白" },
    motif: "petal",
    rule: { calendar: "solar", month: 3, day: 14 }
  },
  {
    id: "dragon_boat",
    name: { hk: "端午節", ja: "端午", en: "Dragon Boat" },
    note: { hk: "仲夏艾草", ja: "夏のはじまり", en: "Early summer" },
    greeting: { hk: "端午安康", ja: "端午の節句", en: "Warm wishes for Dragon Boat Festival" },
    step: { hk: "吃一隻粽，認真休息十分鐘", ja: "ちまきを一つ食べて十分休む", en: "Enjoy a rice dumpling and rest for ten minutes" },
    seal: { hk: "粽", ja: "端" },
    motif: "petal",
    rule: { calendar: "lunar", month: 5, day: 5 }
  },
  {
    id: "tanabata",
    name: { hk: "七夕", ja: "七夕", en: "Tanabata" },
    note: { hk: "星河與短冊", ja: "星と短冊", en: "Stars and wish slips" },
    greeting: { hk: "七夕快樂", ja: "星に願いを", en: "Happy Tanabata" },
    step: { hk: "寫下一個願望，貼在看得見的地方", ja: "願いごとを一つ書いて見える所に貼る", en: "Write one wish and put it where you can see it" },
    seal: { hk: "星", ja: "星" },
    motif: "star",
    rule: { calendar: "solar", month: 7, day: 7 }
  },
  {
    id: "mid_autumn",
    name: { hk: "中秋節", ja: "中秋", en: "Mid-Autumn" },
    note: { hk: "賞月點燈", ja: "月見と灯り", en: "Moon watching and lanterns" },
    greeting: { hk: "中秋快樂", ja: "良いお月見を", en: "Happy Mid-Autumn Festival" },
    step: { hk: "到窗邊看五分鐘月亮", ja: "窓辺で五分、月を眺める", en: "Watch the moon from the window for five minutes" },
    seal: { hk: "月", ja: "月" },
    motif: "lantern",
    rule: { calendar: "lunar", month: 8, day: 15 }
  },
  {
    id: "chung_yeung",
    name: { hk: "重陽節", ja: "重陽", en: "Double Ninth" },
    note: { hk: "登高賞菊", ja: "菊と高台", en: "Chrysanthemums and hills" },
    greeting: { hk: "重陽安康", ja: "重陽の節句", en: "Warm wishes for Double Ninth" },
    step: { hk: "出門走一段平時不走的路", ja: "いつもと違う道を少し歩く", en: "Take a short walk along a different route" },
    seal: { hk: "菊", ja: "菊" },
    motif: "petal",
    rule: { calendar: "lunar", month: 9, day: 9 }
  },
  {
    id: "halloween",
    name: { hk: "萬聖節", ja: "ハロウィン", en: "Halloween" },
    note: { hk: "南瓜燈夜", ja: "かぼちゃ灯の夜", en: "Lantern night" },
    greeting: { hk: "萬聖節快樂", ja: "ハッピーハロウィン", en: "Happy Halloween" },
    step: { hk: "準備一份小零食犒賞自己", ja: "自分へのお菓子を用意する", en: "Treat yourself to a small snack" },
    seal: { hk: "魔", ja: "魔" },
    motif: "ember",
    rule: { calendar: "solar", month: 10, day: 31 }
  },
  {
    id: "winter_solstice",
    name: { hk: "冬至", ja: "冬至", en: "Winter Solstice" },
    note: { hk: "圍爐湯圓", ja: "柚子湯の夜", en: "Longest night" },
    greeting: { hk: "冬至快樂", ja: "良い冬至を", en: "Warm Winter Solstice" },
    step: { hk: "煮一碗熱湯暖暖身", ja: "温かいスープで体を温める", en: "Warm up with a bowl of hot soup" },
    seal: { hk: "冬", ja: "冬" },
    motif: "snow",
    rule: { calendar: "winter_solstice" }
  },
  {
    id: "christmas_eve",
    name: { hk: "平安夜", ja: "クリスマスイブ", en: "Christmas Eve" },
    note: { hk: "暖燈晚茶", ja: "暖かい紅茶", en: "Warm lamp and tea" },
    greeting: { hk: "平安夜快樂", ja: "メリークリスマスイブ", en: "Merry Christmas Eve" },
    step: { hk: "點一盞暖燈，寫三件今年的好事", ja: "灯りをともして今年の良かったことを三つ書く", en: "Light a warm lamp and write three good things from this year" },
    seal: { hk: "夜", ja: "夜" },
    motif: "snow",
    rule: { calendar: "solar", month: 12, day: 24 }
  },
  {
    id: "christmas",
    name: { hk: "聖誕節", ja: "クリスマス", en: "Christmas" },
    note: { hk: "雪夜與禮物", ja: "雪の夜と贈り物", en: "Snowy night and gifts" },
    greeting: { hk: "聖誕快樂", ja: "メリークリスマス", en: "Merry Christmas" },
    step: { hk: "給一位朋友傳句聖誕祝福", ja: "友だちにクリスマスのひとことを送る", en: "Send a Christmas message to a friend" },
    seal: { hk: "聖", ja: "聖" },
    motif: "snow",
    rule: { calendar: "solar", month: 12, day: 25 }
  },
  {
    id: "new_year_eve",
    name: { hk: "除夕", ja: "大晦日", en: "New Year's Eve" },
    note: { hk: "歲末鐘聲", ja: "除夜の鐘", en: "Year-end bells" },
    greeting: { hk: "歲末平安", ja: "良いお年を", en: "Wishing you a gentle new year" },
    step: { hk: "回顧今年，記下一件值得驕傲的事", ja: "今年を振り返り、誇れることを一つ書く", en: "Look back on the year and note one thing you are proud of" },
    seal: { hk: "鐘", ja: "鐘" },
    motif: "spark",
    rule: { calendar: "solar", month: 12, day: 31 }
  }
];

const DAY_MS = 24 * 60 * 60 * 1000;

const LUNAR_KEYS = ["1/1", "1/15", "5/5", "8/15", "9/9"];

const LUNAR_ALMANAC: Record<number, string> = {
  2024: "0210 0224 0610 0917 1011",
  2025: "0129 0212 0531 1006 1029",
  2026: "0217 0303 0619 0925 1018",
  2027: "0206 0220 0609 0915 1008",
  2028: "0126 0209 0528 1003 1026",
  2029: "0213 0227 0616 0922 1016",
  2030: "0203 0217 0605 0912 1005",
  2031: "0123 0206 0624 1001 1024",
  2032: "0211 0225 0612 0919 1012",
  2033: "0131 0214 0601 0908 1001",
  2034: "0219 0305 0620 0927 1020",
  2035: "0208 0222 0610 0916 1009",
  2036: "0128 0211 0530 1004 1027"
};

let lunarFormatter: Intl.DateTimeFormat | null | undefined;

function getLunarFormatter(): Intl.DateTimeFormat | null {
  if (lunarFormatter !== undefined) return lunarFormatter;
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-chinese", {
      month: "numeric",
      day: "numeric",
      timeZone: "UTC"
    });
    lunarFormatter = fmt.resolvedOptions().calendar === "chinese" ? fmt : null;
  } catch {
    lunarFormatter = null;
  }
  return lunarFormatter;
}

type LunarYearTable = Map<string, { month: number; day: number }>;

const lunarYearCache = new Map<number, LunarYearTable>();

function readAlmanac(year: number): LunarYearTable | null {
  const row = LUNAR_ALMANAC[year];
  if (!row) return null;
  const table: LunarYearTable = new Map();
  row.split(" ").forEach((mmdd, idx) => {
    table.set(LUNAR_KEYS[idx], { month: Number(mmdd.slice(0, 2)), day: Number(mmdd.slice(2)) });
  });
  return table;
}

function computeLunarYear(year: number): LunarYearTable {
  const table: LunarYearTable = new Map();
  const fmt = getLunarFormatter();
  if (!fmt) return table;
  for (let cursor = Date.UTC(year, 0, 1, 12); new Date(cursor).getUTCFullYear() === year; cursor += DAY_MS) {
    const parts = fmt.formatToParts(new Date(cursor));
    const month = parts.find((p) => p.type === "month")?.value ?? "";
    const day = parts.find((p) => p.type === "day")?.value ?? "";
    if (!/^\d+$/.test(month) || !/^\d+$/.test(day)) continue;
    const key = `${Number(month)}/${Number(day)}`;
    if (!table.has(key)) {
      const date = new Date(cursor);
      table.set(key, { month: date.getUTCMonth() + 1, day: date.getUTCDate() });
    }
  }
  return table;
}

function lunarDatesInYear(year: number): LunarYearTable {
  const cached = lunarYearCache.get(year);
  if (cached) return cached;
  const table = readAlmanac(year) ?? computeLunarYear(year);
  lunarYearCache.set(year, table);
  return table;
}

function winterSolsticeDay(year: number): number {
  const offset = year - 2000;
  return Math.floor(21.94 + 0.2422 * offset) - Math.floor(offset / 4);
}

export function festivalDateInYear(def: FestivalDef, year: number): Date | null {
  const rule = def.rule;
  if (rule.calendar === "solar") return new Date(year, rule.month - 1, rule.day);
  if (rule.calendar === "winter_solstice") return new Date(year, 11, winterSolsticeDay(year));
  const hit = lunarDatesInYear(year).get(`${rule.month}/${rule.day}`);
  return hit ? new Date(year, hit.month - 1, hit.day) : null;
}

function startOfDay(now: Date): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toMmDd(date: Date): string {
  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;
}

function lastDayOf(def: FestivalDef, start: Date): Date {
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + (def.days ?? 1) - 1);
}

export function upcomingFestivals(now: Date = new Date()): FestivalOccurrence[] {
  const today = startOfDay(now);
  const year = today.getFullYear();
  const out: FestivalOccurrence[] = [];
  for (const def of FESTIVAL_DEFS) {
    const thisYear = festivalDateInYear(def, year);
    const stillOn = thisYear && lastDayOf(def, thisYear) >= today;
    const date = stillOn ? thisYear : festivalDateInYear(def, year + 1);
    if (!date) continue;
    out.push({
      def,
      date,
      mmdd: toMmDd(date),
      daysUntil: Math.max(0, Math.round((date.getTime() - today.getTime()) / DAY_MS))
    });
  }
  return out.sort((a, b) => a.daysUntil - b.daysUntil);
}

export function builtInFestivalOn(now: Date = new Date()): FestivalDef | null {
  const today = startOfDay(now);
  const year = now.getFullYear();
  return (
    FESTIVAL_DEFS.find((def) => {
      const start = festivalDateInYear(def, year);
      return start !== null && start <= today && lastDayOf(def, start) >= today;
    }) ?? null
  );
}

export function festivalStampKey(festivalId: string, now: Date = new Date()): string {
  return `${festivalId}:${now.getFullYear()}`;
}

export function approachingFestival(
  now: Date = new Date(),
  withinDays = 3
): FestivalOccurrence | null {
  const next = upcomingFestivals(now).find((f) => f.daysUntil > 0);
  return next && next.daysUntil <= withinDays ? next : null;
}

export function resolveTodayFestival(
  customDates: { id: string; label: LocalizedText; date: string }[],
  now: Date = new Date()
): TodayFestival | null {
  const builtIn = builtInFestivalOn(now);
  if (builtIn) {
    return {
      id: builtIn.id,
      name: builtIn.name,
      greeting: builtIn.greeting,
      note: builtIn.note,
      step: builtIn.step,
      seal: builtIn.seal,
      motif: builtIn.motif,
      builtIn: true
    };
  }
  const mmdd = toMmDd(now);
  const own = customDates.find((d) => isValidMmDd(d.date) && normalizeMmDd(d.date) === mmdd);
  return own
    ? {
        id: own.id,
        name: own.label,
        greeting: own.label,
        note: null,
        step: null,
        seal: null,
        motif: "spark",
        builtIn: false
      }
    : null;
}

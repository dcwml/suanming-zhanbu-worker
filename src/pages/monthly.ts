import type { Lang } from "../config/site";
import type { PageMeta } from "./registry";
import monthly202701Zh from "../content/monthly/2027-01.zh.html";
import monthly202701En from "../content/monthly/2027-01.en.html";
import monthly202612Zh from "../content/monthly/2026-12.zh.html";
import monthly202612En from "../content/monthly/2026-12.en.html";
import monthly202611Zh from "../content/monthly/2026-11.zh.html";
import monthly202611En from "../content/monthly/2026-11.en.html";
import monthly202610Zh from "../content/monthly/2026-10.zh.html";
import monthly202610En from "../content/monthly/2026-10.en.html";
import monthly202609Zh from "../content/monthly/2026-09.zh.html";
import monthly202609En from "../content/monthly/2026-09.en.html";
import monthly202608Zh from "../content/monthly/2026-08.zh.html";
import monthly202608En from "../content/monthly/2026-08.en.html";

export interface MonthlyPost {
  /** 月份 "YYYY-MM"（URL 键） */
  month: string;
  meta: Record<Lang, PageMeta>;
  content: Record<Lang, string>;
}

export interface MonthlyArchiveItem {
  month: string;
  title: Record<Lang, string>;
}

/** 归档页元信息：供 nav.ts / footer.ts 引用（不进 registry） */
export const MONTHLY_ARCHIVE_META = {
  title: { zh: "每月运势", en: "Monthly Horoscope" } as Record<Lang, string>,
  slug: "monthly",
} as const;

export const MONTHLY_POSTS: readonly MonthlyPost[] = [
  {
    month: "2027-01",
    meta: {
      zh: {
        title: "2027年1月十二生肖每月运势（辛丑月）",
        description: "2027年1月（农历辛丑月）十二生肖每月运势：小寒入丑月、湿土金库当令，月支丑六合鼠、三合蛇鸡、冲羊害马；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — January 2027",
        description: "January 2027 monthly fortune for all twelve Chinese zodiac signs: the Xīn Chǒu Ox month brings damp winter earth from Minor Cold through Major Cold; the month branch harmonizes with Rat, forms a trinity with Snake and Rooster while clashing with Goat; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202701Zh, en: monthly202701En },
  },
  {
    month: "2026-12",
    meta: {
      zh: {
        title: "2026年12月十二生肖每月运势（庚子月）",
        description: "2026年12月（农历庚子月）十二生肖每月运势：大雪寒水至旺、冬至一阳初生，月支子六合牛、三合猴龙、冲马害羊；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — December 2026",
        description: "December 2026 monthly fortune for all twelve Chinese zodiac signs: the Gēng Zǐ Rat month brings peak Winter Water from Major Snow to the Winter Solstice; the month branch harmonizes with Ox, forms a trinity with Monkey and Dragon while clashing with Horse; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202612Zh, en: monthly202612En },
  },
  {
    month: "2026-11",
    meta: {
      zh: {
        title: "2026年11月十二生肖每月运势（己亥月）",
        description: "2026年11月（农历己亥月）十二生肖每月运势：立冬寒水当令，月支亥六合虎、三合兔羊、冲蛇害猴；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — November 2026",
        description: "November 2026 monthly fortune for all twelve Chinese zodiac signs: the Jǐ Hài Pig month brings deep Water energy from the Start of Winter; the month branch harmonizes with Tiger, Rabbit and Goat while clashing with Snake; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202611Zh, en: monthly202611En },
  },
  {
    month: "2026-10",
    meta: {
      zh: {
        title: "2026年10月十二生肖每月运势（戊戌月）",
        description: "2026年10月（农历戊戌月）十二生肖每月运势：寒露燥土当令，月支戌六合兔、三合虎马、冲龙害鸡；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — October 2026",
        description: "October 2026 monthly fortune for all twelve Chinese zodiac signs: the Wù Xū Dog month brings dry Earth energy from Cold Dew; the month branch harmonizes with Rabbit, Tiger and Horse while clashing with Dragon; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202610Zh, en: monthly202610En },
  },
  {
    month: "2026-09",
    meta: {
      zh: {
        title: "2026年9月十二生肖每月运势（丁酉月）",
        description: "2026年9月（农历丁酉月）十二生肖每月运势：白露金气肃降，月支酉六合龙、三合蛇牛、冲兔害狗；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — September 2026",
        description: "September 2026 monthly fortune for all twelve Chinese zodiac signs: the Dīng Yǒu Rooster month brings crisp Metal energy from White Dew; the month branch harmonizes with Dragon, Snake and Ox while clashing with Rabbit; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202609Zh, en: monthly202609En },
  },
  {
    month: "2026-08",
    meta: {
      zh: {
        title: "2026年8月十二生肖每月运势（丙申月）",
        description: "2026年8月（农历丙申月）十二生肖每月运势：立秋金气渐旺，月支申六合蛇、三合鼠龙、冲虎害猪；附本月嫁娶、搬家、开业、出行、修造吉日速查。",
      },
      en: {
        title: "Monthly Horoscope for All 12 Zodiacs — August 2026",
        description: "August 2026 monthly fortune for all twelve Chinese zodiac signs: the Bǐng Shēn Monkey month brings sharp Metal energy from the Start of Autumn; the month branch harmonizes with Snake, Rat and Dragon while clashing with Tiger; plus a quick reference of auspicious days for weddings, moving, business, travel and construction.",
      },
    },
    content: { zh: monthly202608Zh, en: monthly202608En },
  },
];

export function findMonthlyPost(month: string): MonthlyPost | undefined {
  return MONTHLY_POSTS.find((p) => p.month === month);
}

export function monthlyArchive(): MonthlyArchiveItem[] {
  return [...MONTHLY_POSTS]
    .sort((a, b) => b.month.localeCompare(a.month))
    .map((p) => ({ month: p.month, title: { zh: p.meta.zh.title, en: p.meta.en.title } }));
}

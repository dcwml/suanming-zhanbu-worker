import type { Lang } from "../config/site";
import type { PageMeta } from "./registry";
import weekly20261228Zh from "../content/weekly/2026-12-28.zh.html";
import weekly20261228En from "../content/weekly/2026-12-28.en.html";
import weekly20261221Zh from "../content/weekly/2026-12-21.zh.html";
import weekly20261221En from "../content/weekly/2026-12-21.en.html";
import weekly20261214Zh from "../content/weekly/2026-12-14.zh.html";
import weekly20261214En from "../content/weekly/2026-12-14.en.html";
import weekly20261130Zh from "../content/weekly/2026-11-30.zh.html";
import weekly20261130En from "../content/weekly/2026-11-30.en.html";
import weekly20261116Zh from "../content/weekly/2026-11-16.zh.html";
import weekly20261116En from "../content/weekly/2026-11-16.en.html";
import weekly20261109Zh from "../content/weekly/2026-11-09.zh.html";
import weekly20261109En from "../content/weekly/2026-11-09.en.html";
import weekly20261102Zh from "../content/weekly/2026-11-02.zh.html";
import weekly20261102En from "../content/weekly/2026-11-02.en.html";
import weekly20261026Zh from "../content/weekly/2026-10-26.zh.html";
import weekly20261026En from "../content/weekly/2026-10-26.en.html";
import weekly20261019Zh from "../content/weekly/2026-10-19.zh.html";
import weekly20261019En from "../content/weekly/2026-10-19.en.html";
import weekly20261012Zh from "../content/weekly/2026-10-12.zh.html";
import weekly20261012En from "../content/weekly/2026-10-12.en.html";
import weekly20261005Zh from "../content/weekly/2026-10-05.zh.html";
import weekly20261005En from "../content/weekly/2026-10-05.en.html";
import weekly20260928Zh from "../content/weekly/2026-09-28.zh.html";
import weekly20260928En from "../content/weekly/2026-09-28.en.html";
import weekly20260921Zh from "../content/weekly/2026-09-21.zh.html";
import weekly20260921En from "../content/weekly/2026-09-21.en.html";
import weekly20260914Zh from "../content/weekly/2026-09-14.zh.html";
import weekly20260914En from "../content/weekly/2026-09-14.en.html";
import weekly20260907Zh from "../content/weekly/2026-09-07.zh.html";
import weekly20260907En from "../content/weekly/2026-09-07.en.html";
import weekly20260831Zh from "../content/weekly/2026-08-31.zh.html";
import weekly20260831En from "../content/weekly/2026-08-31.en.html";
import weekly20260824Zh from "../content/weekly/2026-08-24.zh.html";
import weekly20260824En from "../content/weekly/2026-08-24.en.html";
import weekly20260817Zh from "../content/weekly/2026-08-17.zh.html";
import weekly20260817En from "../content/weekly/2026-08-17.en.html";

export interface WeeklyPost {
  /** 该周周一的 ISO 日期 "YYYY-MM-DD"（URL 键） */
  monday: string;
  meta: Record<Lang, PageMeta>;
  content: Record<Lang, string>;
}

export interface WeeklyArchiveItem {
  monday: string;
  title: Record<Lang, string>;
}

/** 归档页元信息：供 nav.ts / footer.ts 引用（不进 registry） */
export const WEEKLY_ARCHIVE_META = {
  title: { zh: "每周运势", en: "Weekly Horoscope" } as Record<Lang, string>,
  slug: "weekly",
} as const;

export const WEEKLY_POSTS: readonly WeeklyPost[] = [
  {
    monday: "2026-12-28",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年12月28日–2027年1月3日）",
        description: "2026年12月28日至2027年1月3日十二生肖每周运势：特吉生肖猴、鸡、狗，次吉生肖鼠、牛、猪，丙午本命年的属马者本周宜守；周一金匮吉日冲马却宜项极简，周二天德吉日冲羊宜项次丰、开市交易立券移徙入宅皆宜，周三白虎凶日冲猴宜修造安葬忌嫁娶开市，周四跨年夜玉堂吉日冲鸡馀事勿取，周五元旦天牢凶日冲狗却宜项全周最丰、忌开市纳采订盟，周六玄武凶日冲猪宜嫁娶移徙入宅忌出行，周日司命吉日冲鼠馀事勿取收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Dec 28, 2026 – Jan 3, 2027",
        description: "Weekly fortune for all twelve Chinese zodiac signs, December 28, 2026 – January 3, 2027: Monkey, Rooster and Dog top the luckiest signs with Rat, Ox and Pig following, while Horse — in its own Bǐng Wǔ year — is advised to play it safe; Monday's Golden Chest day clashes the Horse yet keeps a spare almanac, Tuesday's Heavenly Virtue day carries the week's second-richest almanac with openings, trade and moving in favored, Wednesday's White Tiger day suits construction and burials yet bars weddings and openings, Thursday's New Year's Eve Jade Hall day marks nothing else advisable, Friday's New Year's Day Heavenly Prison runs the week's richest almanac yet bars market openings and betrothals, Saturday's Black Tortoise day favors weddings and moving in while barring travel, and Sunday's Director of Fate day closes with nothing else advisable; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261228Zh, en: weekly20261228En },
  },
  {
    monday: "2026-12-21",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年12月21日–27日）",
        description: "2026年12月21日至27日十二生肖每周运势：特吉生肖兔、马、羊，次吉生肖虎、龙、蛇，属鼠者本周宜守；周一玄武凶日冲猪宜嫁娶祭祀会友安床，周二冬至司命吉日冲鼠馀事勿取，周三勾陈凶日冲牛宜项次丰、忌开市安葬，周四青龙吉日冲虎宜嫁娶出行入宅移徙，周五明堂吉日冲兔宜纳财理发扫舍，周六天刑凶日冲龙却宜项全周最丰、纳采订盟修造置产皆宜，周日朱雀凶日冲蛇宜入宅移徙出行收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Dec 21–27, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, December 21–27, 2026: Rabbit, Horse and Goat top the luckiest signs with Tiger, Dragon and Snake following, while Rat is advised to play it safe; Monday's Black Tortoise day clashes the Pig with weddings, worship and gatherings favored, Tuesday's Director of Fate day lands on the Winter Solstice marking nothing else advisable, Wednesday's Hook Array day suits haircuts and tomb repairs yet bars market openings, Thursday's Azure Dragon day carries weddings, travel and moving in, Friday's Bright Hall day favors wealth-taking and house-cleaning, Saturday's Heavenly Punishment day runs the week's richest almanac with betrothal, construction and property purchases favored, and Sunday's Vermilion Bird day closes with moving in and travel favored; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261221Zh, en: weekly20261221En },
  },
  {
    monday: "2026-12-14",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年12月14日–20日）",
        description: "2026年12月14日至20日十二生肖每周运势：特吉生肖鼠、虎、猪，次吉生肖兔、狗、牛，属龙者本周宜守；周一壬戌天刑凶日冲龙宜祭祀修造置产，周二癸亥朱雀凶日冲蛇宜沐浴裁衣筑堤，周三甲子金匮吉日冲马宜交易进人口，周四乙丑天德吉日冲羊宜项全周最全、嫁娶出行入宅交易皆宜，周五丙寅白虎凶日冲猴却宜项最丰、开市交易立券皆宜，周六丁卯玉堂吉日冲鸡馀事勿取，周日戊辰天牢凶日冲狗宜纳采订盟移徙安葬而忌开市置产；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Dec 14–20, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, December 14–20, 2026: Rat, Tiger and Pig top the luckiest signs with Rabbit, Dog and Ox following, while Dragon is advised to play it safe; Monday's Heavenly Punishment day clashes the Dragon with worship, construction and property purchases favored, Tuesday's Vermilion Bird day suits bathing and tailoring, Wednesday's Golden Chest 甲子 day favors trade, Thursday's Heavenly Virtue day carries the week's most complete almanac with weddings, travel, moving in and trade all favored, Friday's White Tiger day runs the richest do-list with market openings and contracts favored yet weddings barred, Saturday's Jade Hall day marks nothing else advisable, and Sunday's Heavenly Prison day closes with betrothal and burials favored while market openings are barred; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261214Zh, en: weekly20261214En },
  },
  {
    monday: "2026-11-30",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年11月30日–12月6日）",
        description: "2026年11月30日至12月6日十二生肖每周运势：特吉生肖龙、鼠、牛，次吉生肖蛇、虎、兔，属羊者本周宜守；周一戊申天刑凶日冲虎宜项精简，周二己酉朱雀凶日宜项众多、开市纳财皆宜，周三庚戌金匮吉日冲龙宜祭祀理发置产，周四辛亥天德吉日冲蛇馀事勿取，周五壬子白虎凶日冲马却宜项全周最丰、嫁娶移徙入宅修造皆宜，周六癸丑玉堂吉日冲羊宜塑绘会亲友，周日甲寅天牢凶日冲猴宜纳采开市交易立券；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Nov 30–Dec 6, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, November 30–December 6, 2026: Dragon, Rat and Ox top the luckiest signs with Snake, Tiger and Rabbit following, while Goat is advised to play it safe; Monday's Heavenly Punishment day keeps the almanac spare, Tuesday's Vermilion Bird day runs rich with market openings and wealth-taking favored, Wednesday's Golden Chest day suits haircuts and property purchases, Thursday's Heavenly Virtue day marks nothing else advisable, Friday's White Tiger day carries the week's richest almanac with weddings, moving in and construction favored, Saturday's Jade Hall day favors icon-painting and gatherings, and Sunday's Heavenly Prison day closes with betrothal, market openings and contracts favored; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261130Zh, en: weekly20261130En },
  },
  {
    monday: "2026-11-16",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年11月16日–22日）",
        description: "2026年11月16日至22日十二生肖每周运势：特吉生肖虎、兔、龙，次吉生肖蛇、马、羊，属鼠者本周宜守；周一青龙吉日冲鼠开局宜项全周次丰、嫁娶开市入宅皆宜，周三周六两度馀事勿取，周五金匮吉日宜嫁娶安床，周日白虎凶日恰逢小雪却宜项全周最丰收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Nov 16–22, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, November 16–22, 2026: Tiger, Rabbit and Dragon top the luckiest signs with Snake, Horse and Goat following, while Rat is advised to play it safe; Monday's Azure Dragon day opens with the week's second-richest almanac as weddings, market openings and moving in are favored, Wednesday and Saturday both mark nothing else advisable, Friday's Golden Chest day suits weddings and bed-setting, and Sunday's White Tiger day lands on Minor Snow with the week's richest almanac to close; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261116Zh, en: weekly20261116En },
  },
  {
    monday: "2026-11-09",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年11月9日–15日）",
        description: "2026年11月9日至15日十二生肖每周运势：特吉生肖鸡、鼠、牛，次吉生肖猴、狗、猪，丙午本命年的属马者本周宜守；周一寒衣节天德吉日宜祭祀沐浴馀事勿取，周二白虎凶日宜项全周最丰、嫁娶出行入宅移徙皆宜，周四天牢凶日宜开市交易立券，周五玄武凶日宜开市交易挂匾，周六司命吉日忌项繁多，周日勾陈凶日馀事勿取收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Nov 9–15, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, November 9–15, 2026: Rooster, Rat and Ox top the luckiest signs with Monkey, Dog and Pig following, while Horse — in its own Bǐng Wǔ year — is advised to play it safe; Monday's Heavenly Virtue day lands on the Winter Clothing Festival with worship only and nothing else advisable, Tuesday's White Tiger day carries the week's richest almanac with weddings, travel and moving in favored, Thursday's Heavenly Prison day suits market openings and contracts, Friday's Black Tortoise day favors trade and plaques, Saturday's Siming day runs a long avoid-list, and Sunday's Hook Array day closes with nothing else advisable; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261109Zh, en: weekly20261109En },
  },
  {
    monday: "2026-11-02",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年11月2日–8日）",
        description: "2026年11月2日至8日十二生肖每周运势：特吉生肖蛇、马、猴，次吉生肖龙、鸡、羊，属狗者本周宜守；周一青龙吉日开局馀事勿取，周三天刑凶日宜项最丰、嫁娶开市出行皆宜，周五金匮吉日嫁娶移徙入宅皆宜，周六朱雀凶日恰逢立冬馀事勿取，周日金匮吉日忌入宅嫁娶开市收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Nov 2–8, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, November 2–8, 2026: Snake, Horse and Monkey top the luckiest signs with Dragon, Rooster and Goat following, while Dog is advised to play it safe; Monday's Azure Dragon day opens quiet with nothing else advisable, Wednesday's Heavenly Punishment day carries the week's richest almanac with weddings, travel and market openings favored, Friday's Golden Chest day suits weddings and moving in, Saturday's Vermilion Bird day lands on the Start of Winter with nothing else advisable, and Sunday's Golden Chest day bars moving in, weddings and openings to close; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261102Zh, en: weekly20261102En },
  },
  {
    monday: "2026-10-26",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年10月26日–11月1日）",
        description: "2026年10月26日至11月1日十二生肖每周运势：特吉生肖牛、虎、猪，次吉生肖兔、狗、鼠，属猴者本周宜守；周一癸酉天德吉日开局宜嫁娶出行移徙，周四天牢凶日宜项最丰、开市交易立券皆宜，周五周六连日馀事勿取，周日勾陈凶日仍宜嫁娶入宅上梁收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Oct 26 – Nov 1, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, October 26 – November 1, 2026: Ox, Tiger and Pig top the luckiest signs with Rabbit, Dog and Rat following, while Monkey is advised to play it safe; Monday's Heavenly Virtue day opens with weddings, travel and relocation favored, Thursday's Heavenly Lock day carries the week's richest almanac with market openings, trade and contracts all favored, Friday and Saturday both mark nothing else advisable, and Sunday's Hook Array day still favors weddings and raising beams to close; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261026Zh, en: weekly20261026En },
  },
  {
    monday: "2026-10-19",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年10月19日–25日）",
        description: "2026年10月19日至25日十二生肖每周运势：特吉生肖狗、马、羊，次吉生肖猪、猴、鸡，属牛者本周宜守；周一司命吉日开局馀事勿取，周四明堂吉日利会友纳财，周五天刑凶日恰逢霜降仍宜嫁娶开市交易，周日金匮吉日出行嫁娶皆宜收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Oct 19–25, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, October 19–25, 2026: Dog, Horse and Goat top the luckiest signs with Pig, Monkey and Rooster following, while Ox is advised to play it safe; Monday's Director of Fate day opens with nothing else advisable, Thursday's Bright Hall day favors gatherings and wealth-taking, Friday's Heavenly Punishment day lands on Frost's Descent with the week's richest almanac, and Sunday's Golden Chest day closes with travel and weddings favored; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261019Zh, en: weekly20261019En },
  },
  {
    monday: "2026-10-12",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年10月12日–18日）",
        description: "2026年10月12日至18日十二生肖每周运势：特吉生肖兔、龙、蛇，次吉生肖鼠、牛、虎，属羊者本周宜守；周二金匮吉日宜嫁娶开市交易，周三天德吉日利嫁娶动土，周五玉堂吉日出行理发皆宜，周日玄武凶日恰逢重阳节馀事勿取；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Oct 12–18, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, October 12–18, 2026: Rabbit, Dragon and Snake top the luckiest signs with Rat, Ox and Tiger following, while Goat is advised to play it safe; Tuesday's Golden Chest day favors weddings and trade, Wednesday's Heavenly Virtue day suits weddings and ground-breaking, Friday's Jade Hall day favors travel, and Sunday's Black Tortoise day lands on the Double Ninth Festival with nothing else advisable; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261012Zh, en: weekly20261012En },
  },
  {
    monday: "2026-10-05",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年10月5日–11日）",
        description: "2026年10月5日至11日十二生肖每周运势：特吉生肖猴、鸡、狗，次吉生肖鼠、牛、猪，属马者逢本命之年本周宜守；周一司命吉日开局馀事勿取，周四寒露逢勾陈凶日，周六明堂吉日恰逢农历九月初一、嫁娶纳财皆宜，周日天刑凶日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Oct 5–11, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, October 5–11, 2026: Monkey, Rooster and Dog top the luckiest signs with Rat, Ox and Pig following, while Horse — in its own year — is advised to play it safe; Monday's Director of Fate day opens quiet with nothing else advisable, Thursday's Cold Dew lands under Hook Array, Saturday's Bright Hall day and the first day of the ninth lunar month favor weddings and wealth, and Sunday's Heavenly Punishment day closes with caution; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20261005Zh, en: weekly20261005En },
  },
  {
    monday: "2026-09-28",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年9月28日–10月4日）",
        description: "2026年9月28日至10月4日十二生肖每周运势：特吉生肖兔、马、羊，次吉生肖虎、龙、蛇，属鼠者本周宜守；周二金匮吉日馀事勿取，周三天德吉日利会友求学，周四白虎凶日恰逢国庆黄金周首日，周日玄武凶日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Sep 28 – Oct 4, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, September 28 – October 4, 2026: Rabbit, Horse and Goat top the luckiest signs with Tiger, Dragon and Snake following, while Rat is advised to play it safe; Tuesday's Golden Chest day keeps a quiet profile, Wednesday's Heavenly Virtue day favors gatherings and study, Thursday's White Tiger day lands on the first day of the Golden Week holiday, and Sunday's Black Tortoise day closes with caution; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260928Zh, en: weekly20260928En },
  },
  {
    monday: "2026-09-21",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年9月21日–27日）",
        description: "2026年9月21日至27日十二生肖每周运势：特吉生肖鼠、虎、猪，次吉生肖兔、狗、牛，属龙者本周宜守；周三秋分司命吉日、周五中秋青龙吉日双节相映，周六明堂吉日馀事勿取，周日天刑凶日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Sep 21–27, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, September 21–27, 2026: Rat, Tiger and Pig top the luckiest signs with Rabbit, Dog and Ox following, while Dragon is advised to play it safe; Wednesday's Autumn Equinox under Director of Fate and Friday's Mid-Autumn Festival under Azure Dragon brighten the week, Saturday's Bright Hall day keeps a quiet profile, and Sunday's Heavenly Punishment day closes with caution; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260921Zh, en: weekly20260921En },
  },
  {
    monday: "2026-09-14",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年9月14日–20日）",
        description: "2026年9月14日至20日十二生肖每周运势：特吉生肖蛇、羊、猴，次吉生肖龙、鸡、马，属虎者本周宜守；周四金匮吉日诸事顺遂，周五天德吉日馀事勿取，周日玉堂吉日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Sep 14–20, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, September 14–20, 2026: Snake, Goat and Monkey top the luckiest signs with Dragon, Rooster and Horse following, while Tiger is advised to play it safe; Thursday's Golden Chest day brings all-around good fortune, Friday's Heavenly Virtue day offers a quiet window, and Sunday's Jade Hall day closes the week well; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260914Zh, en: weekly20260914En },
  },
  {
    monday: "2026-09-07",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年9月7日–13日）",
        description: "2026年9月7日至13日十二生肖每周运势：特吉生肖龙、鼠、牛，次吉生肖蛇、虎、兔，属羊者本周宜守；周一恰逢白露却值白虎凶日，周二玉堂吉日、周五司命吉日、周日青龙吉日三周吉穿插；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Sep 7–13, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, September 7–13, 2026: Dragon, Rat and Ox top the luckiest signs with Snake, Tiger and Rabbit following, while Goat is advised to play it safe; Monday marks White Dew under White Tiger, while Tuesday Jade Hall, Friday Director of Fate and Sunday Azure Dragon offer auspicious windows; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260907Zh, en: weekly20260907En },
  },
  {
    monday: "2026-08-31",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年8月31日–9月6日）",
        description: "2026年8月31日至9月6日十二生肖每周运势：特吉生肖鸡、狗、猪，次吉生肖马、羊、猴，属牛者本周宜守；周四金匮吉日诸事顺遂，周六白虎凶日宜慎，周日玉堂吉日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Aug 31 – Sep 6, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, August 31 – September 6, 2026: Rooster, Dog and Pig top the luckiest signs with Horse, Goat and Monkey following, while Ox is advised to play it safe; Thursday's Golden Chest day brings all-around good fortune, Saturday's White Tiger day calls for caution, and Sunday's Jade Hall day closes the week well; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260831Zh, en: weekly20260831En },
  },
  {
    monday: "2026-08-24",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年8月24日–30日）",
        description: "2026年8月24日至30日十二生肖每周运势：特吉生肖虎、兔、龙，次吉生肖蛇、马、羊，属鼠者本周宜守；周四逢农历七月十五中元节，周日青龙吉日收官；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Aug 24–30, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, August 24–30, 2026: Tiger, Rabbit and Dragon top the luckiest signs with Snake, Horse and Goat following, while Rat is advised to play it safe; Thursday marks the Ghost Festival and Sunday's Azure Dragon day closes the week well; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260824Zh, en: weekly20260824En },
  },
  {
    monday: "2026-08-17",
    meta: {
      zh: {
        title: "十二生肖一周运势（2026年8月17日–23日）",
        description: "2026年8月17日至23日十二生肖每周运势：特吉生肖鸡、牛、鼠，次吉生肖猴、猪、狗，属马者本周宜守；逐日干支速览与每日冲忌提醒。",
      },
      en: {
        title: "Weekly Horoscope for All 12 Zodiacs — Aug 17–23, 2026",
        description: "Weekly fortune for all twelve Chinese zodiac signs, August 17–23, 2026: Rooster, Ox and Rat lead the luckiest signs; Horse is advised to play it safe; plus a day-by-day stems-and-branches overview with daily clash alerts.",
      },
    },
    content: { zh: weekly20260817Zh, en: weekly20260817En },
  },
];

export function findWeeklyPost(monday: string): WeeklyPost | undefined {
  return WEEKLY_POSTS.find((p) => p.monday === monday);
}

export function weeklyArchive(): WeeklyArchiveItem[] {
  return [...WEEKLY_POSTS]
    .sort((a, b) => b.monday.localeCompare(a.monday))
    .map((p) => ({ monday: p.monday, title: { zh: p.meta.zh.title, en: p.meta.en.title } }));
}

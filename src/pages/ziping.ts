import type { Lang } from "../config/site";
import type { PageMeta } from "./registry";
import zipingIntroductionZh from "../content/ziping/introduction.zh.html";
import zipingIntroductionEn from "../content/ziping/introduction.en.html";
import zipingYinYangWuxingZh from "../content/ziping/yin-yang-wuxing.zh.html";
import zipingYinYangWuxingEn from "../content/ziping/yin-yang-wuxing.en.html";
import zipingTianGanZh from "../content/ziping/tian-gan.zh.html";
import zipingTianGanEn from "../content/ziping/tian-gan.en.html";
import zipingDiZhi1Zh from "../content/ziping/di-zhi-1.zh.html";
import zipingDiZhi1En from "../content/ziping/di-zhi-1.en.html";
import zipingDiZhi2Zh from "../content/ziping/di-zhi-2.zh.html";
import zipingDiZhi2En from "../content/ziping/di-zhi-2.en.html";
import zipingNianZhuYueZhuZh from "../content/ziping/nian-zhu-yue-zhu.zh.html";
import zipingNianZhuYueZhuEn from "../content/ziping/nian-zhu-yue-zhu.en.html";
import zipingRiZhuShiZhuZh from "../content/ziping/ri-zhu-shi-zhu.zh.html";
import zipingRiZhuShiZhuEn from "../content/ziping/ri-zhu-shi-zhu.en.html";
import zipingDaYunLiuNianZh from "../content/ziping/da-yun-liu-nian.zh.html";
import zipingDaYunLiuNianEn from "../content/ziping/da-yun-liu-nian.en.html";
import zipingPaiPanZh from "../content/ziping/pai-pan.zh.html";
import zipingPaiPanEn from "../content/ziping/pai-pan.en.html";
import zipingShiShenZonglunZh from "../content/ziping/shi-shen-zonglun.zh.html";
import zipingShiShenZonglunEn from "../content/ziping/shi-shen-zonglun.en.html";
import zipingZhengGuanQiShaZh from "../content/ziping/zheng-guan-qi-sha.zh.html";
import zipingZhengGuanQiShaEn from "../content/ziping/zheng-guan-qi-sha.en.html";
import zipingYinXingZh from "../content/ziping/yin-xing.zh.html";
import zipingYinXingEn from "../content/ziping/yin-xing.en.html";
import zipingBiJianJieCaiZh from "../content/ziping/bi-jian-jie-cai.zh.html";
import zipingBiJianJieCaiEn from "../content/ziping/bi-jian-jie-cai.en.html";
import zipingShiShenShangGuanZh from "../content/ziping/shi-shen-shang-guan.zh.html";
import zipingShiShenShangGuanEn from "../content/ziping/shi-shen-shang-guan.en.html";
import zipingCaiXingZuheZh from "../content/ziping/cai-xing-zuhe.zh.html";
import zipingCaiXingZuheEn from "../content/ziping/cai-xing-zuhe.en.html";
import zipingYueLingGeJuZh from "../content/ziping/yueling-geju.zh.html";
import zipingYueLingGeJuEn from "../content/ziping/yueling-geju.en.html";
import zipingGejuShangZh from "../content/ziping/geju-shang.zh.html";
import zipingGejuShangEn from "../content/ziping/geju-shang.en.html";
import zipingGejuXiaZh from "../content/ziping/geju-xia.zh.html";
import zipingGejuXiaEn from "../content/ziping/geju-xia.en.html";

export interface ZipingLesson {
  /** 常青章节 slug（URL 键，双语共用，无日期无序号） */
  slug: string;
  /** 所属阶 1..6 */
  stage: 1 | 2 | 3 | 4 | 5 | 6;
  /** 全课程序号 1..29（排序与上一讲/下一讲的依据） */
  no: number;
  /** 发布日 ISO "YYYY-MM-DD"（Article JSON-LD datePublished） */
  publishedAt: string;
  meta: Record<Lang, PageMeta>;
  content: Record<Lang, string>;
}

export interface ZipingArchiveItem {
  slug: string;
  stage: 1 | 2 | 3 | 4 | 5 | 6;
  no: number;
  title: Record<Lang, string>;
}

/** 归档页元信息：供 nav.ts / footer.ts 引用（不进 registry） */
export const ZIPING_ARCHIVE_META = {
  title: { zh: "子平学堂", en: "Ziping Academy" } as Record<Lang, string>,
  slug: "ziping",
} as const;

/** 课程讲次，按全课程序号升序维护；新增一讲 = 加内容文件 + 本数组追加一条 */
export const ZIPING_LESSONS: readonly ZipingLesson[] = [
  {
    slug: "introduction",
    stage: 1,
    no: 1,
    publishedAt: "2026-12-15",
    meta: {
      zh: {
        title: "导论：什么是子平学",
        description:
          "子平学堂第 1 讲：从李虚中三柱到徐子平四柱的源流，四部经典各自的侧重，与课程六阶二十九讲的学习路线。",
      },
      en: {
        title: "What Is Ziping?",
        description:
          "Lesson 1 of Ziping Academy: from Li Xuzhong's three pillars to Xu Ziping's four, what each of the four classics contributes, and the full 29-lesson roadmap.",
      },
    },
    content: { zh: zipingIntroductionZh, en: zipingIntroductionEn },
  },
  {
    slug: "yin-yang-wuxing",
    stage: 1,
    no: 2,
    publishedAt: "2026-12-16",
    meta: {
      zh: {
        title: "阴阳与五行",
        description:
          "子平学堂第 2 讲：阴阳四性，五行生克四向全表，五行配四时方位与土王四季，旺相休囚死五档强弱口诀与全表。",
      },
      en: {
        title: "Yin, Yang and the Five Elements",
        description:
          "Lesson 2 of Ziping Academy: the four properties of yin and yang, the full four-neighbour table of generation and control, the elements across seasons and directions, and the wang-xiang-xiu-qiu-si ladder of strength.",
      },
    },
    content: { zh: zipingYinYangWuxingZh, en: zipingYinYangWuxingEn },
  },
  {
    slug: "tian-gan",
    stage: 1,
    no: 3,
    publishedAt: "2026-12-17",
    meta: {
      zh: {
        title: "天干：属性、五合与四冲",
        description:
          "子平学堂第 3 讲：十天干的阴阳五行与经典意象，五合五组与四冲四组，合化须月令引化的规矩，奇阳偶阴总规律。",
      },
      en: {
        title: "The Ten Heavenly Stems",
        description:
          "Lesson 3 of Ziping Academy: the ten stems' yin-yang and five-element attributes with classical imagery, the five stem combinations and four stem clashes, and the rule that transformation awaits the Month Branch.",
      },
    },
    content: { zh: zipingTianGanZh, en: zipingTianGanEn },
  },
  {
    slug: "di-zhi-1",
    stage: 1,
    no: 4,
    publishedAt: "2026-12-18",
    meta: {
      zh: {
        title: "地支（上）：月建、六合与六冲",
        description:
          "子平学堂第 4 讲：十二地支的阴阳五行生肖总表，正月建寅的月建职务，六合六组与六冲六组，合冲是子平讲「动」的语言。",
      },
      en: {
        title: "Earthly Branches I: Month Order, Harmonies and Clashes",
        description:
          "Lesson 4 of Ziping Academy: the twelve branches with polarity, elements and zodiac animals, the commanding branch of the month, the six harmonies and six clashes, and harmonies-and-clashes as the language of motion.",
      },
    },
    content: { zh: zipingDiZhi1Zh, en: zipingDiZhi1En },
  },
  {
    slug: "di-zhi-2",
    stage: 1,
    no: 5,
    publishedAt: "2026-12-19",
    meta: {
      zh: {
        title: "地支（下）：三合、六害、相刑与藏干",
        description:
          "子平学堂第 5 讲：三合局四组与半合，六害三刑自刑，地支藏干全表与人元司令分野，以核验命例演示月令藏干透出天干的查找。",
      },
      en: {
        title: "Earthly Branches II: Trines, Harms, Punishments and Hidden Stems",
        description:
          "Lesson 5 of Ziping Academy: the four trines and half combinations, six harms and punishments, the full Hidden Stems table with the Month-Command division, and a worked example of hidden stems revealed in the stems.",
      },
    },
    content: { zh: zipingDiZhi2Zh, en: zipingDiZhi2En },
  },
  {
    slug: "nian-zhu-yue-zhu",
    stage: 2,
    no: 6,
    publishedAt: "2026-12-20",
    meta: {
      zh: {
        title: "年柱与月柱：立春与五虎遁",
        description:
          "子平学堂第 6 讲：立春换年不以正月初一，月柱以十二节为准不涉中气，五虎遁月口诀逐句拆解，附立春与惊蛰交界日对照核验命例。",
      },
      en: {
        title: "Year and Month Pillars: Lichun and the Five-Tiger Method",
        description:
          "Lesson 6 of Ziping Academy: the year turns at Lichun not the lunar new year, months follow the twelve terms, the Five-Tiger verse taken apart line by line, with verified same-day cases straddling Lichun and Jingzhe.",
      },
    },
    content: { zh: zipingNianZhuYueZhuZh, en: zipingNianZhuYueZhuEn },
  },
  {
    slug: "ri-zhu-shi-zhu",
    stage: 2,
    no: 7,
    publishedAt: "2026-12-21",
    meta: {
      zh: {
        title: "日柱与时柱：日数推算与五鼠遁",
        description:
          "子平学堂第 7 讲：干支纪日连续循环与基准日推算原理，五鼠遁时口诀逐句拆解，0 点早子时口径定约，附五鼠遁推导全程核验命例。",
      },
      en: {
        title: "Day and Hour Pillars: the Five-Rat Method",
        description:
          "Lesson 7 of Ziping Academy: the unbroken sixty-day ganzhi chain and the reference-day principle, the Five-Rat verse taken apart line by line, the early-Zi-hour convention fixed, with a fully verified derivation case.",
      },
    },
    content: { zh: zipingRiZhuShiZhuZh, en: zipingRiZhuShiZhuEn },
  },
  {
    slug: "da-yun-liu-nian",
    stage: 2,
    no: 8,
    publishedAt: "2026-12-22",
    meta: {
      zh: {
        title: "大运与流年：顺逆与起运",
        description:
          "子平学堂第 8 讲：大运自月柱顺逆排（阳年男顺阴年男逆阳年女逆阴年女顺），起运岁数三天折一岁，干支并管十年口径，流年与小运定位，附同一命例顺逆两链核验。",
      },
      en: {
        title: "Luck Pillars and Annual Cycles",
        description:
          "Lesson 8 of Ziping Academy: Luck Pillars run forward or backward from the month pillar by year-stem polarity and gender, the starting age counts three days per year, ten years per pillar with stem and branch together, and one case shown both ways.",
      },
    },
    content: { zh: zipingDaYunLiuNianZh, en: zipingDaYunLiuNianEn },
  },
  {
    slug: "pai-pan",
    stage: 2,
    no: 9,
    publishedAt: "2026-12-23",
    meta: {
      zh: {
        title: "排盘实践：读懂一张命盘",
        description:
          "子平学堂第 9 讲：命盘五要素逐项走读（四柱、十神、藏干、大运、神煞），真太阳时与北京时间的口径边界，排盘自查清单四项，附完整核验命例。",
      },
      en: {
        title: "Hands-on: Reading a Full Chart",
        description:
          "Lesson 9 of Ziping Academy: walking a full chart item by item (four pillars, Ten Gods, hidden stems, Luck Pillars, symbolic stars), true solar time versus Beijing time, and the four-point casting checklist, with a fully verified example shared with Lesson 29.",
      },
    },
    content: { zh: zipingPaiPanZh, en: zipingPaiPanEn },
  },
  {
    slug: "shi-shen-zonglun",
    stage: 3,
    no: 10,
    publishedAt: "2026-12-24",
    meta: {
      zh: {
        title: "十神总论",
        description:
          "子平学堂第 10 讲：以日主为「我」的十神命名规则全表（同性为偏异性为正），五对人事意象框架，十神配宫位与六亲的通行口径，附批量核验的标注练习。",
      },
      en: {
        title: "The Ten Gods: Overview",
        description:
          "Lesson 10 of Ziping Academy: the full naming rules taking the Day Master as the self (same polarity indirect, different polarity direct), the five paired frames of imagery, and the palaces and family correspondences, with bulk-verified exercises.",
      },
    },
    content: { zh: zipingShiShenZonglunZh, en: zipingShiShenZonglunEn },
  },
  {
    slug: "zheng-guan-qi-sha",
    stage: 3,
    no: 11,
    publishedAt: "2026-12-25",
    meta: {
      zh: {
        title: "正官与七杀",
        description:
          "子平学堂第 11 讲：克我者的第一对——正官有情之克与七杀无情之克，官杀混杂与去留两法，制杀两路（食神制杀、印化杀）与杀不离制，附官透与食神制杀两个核验命例。",
      },
      en: {
        title: "Direct Officer and Seven Killings",
        description:
          "Lesson 11 of Ziping Academy: the first controlling pair — the affectionate Officer and the merciless Killings, mixing and keep-one remedies, the two routes of taming (Eating God and Resource), with two verified cases reused in Lesson 17.",
      },
    },
    content: { zh: zipingZhengGuanQiShaZh, en: zipingZhengGuanQiShaEn },
  },
  {
    slug: "yin-xing",
    stage: 3,
    no: 12,
    publishedAt: "2026-12-26",
    meta: {
      zh: {
        title: "印星：正印与偏印",
        description:
          "子平学堂第 12 讲：生我者的第一对——正印有情庇荫与偏印（枭）生中带距，枭神夺食的中性口径，印多埋印（母旺子病），官印相生主线伏笔。",
      },
      en: {
        title: "Resource Stars: Direct and Indirect",
        description:
          "Lesson 12 of Ziping Academy: what generates the self — the Direct Resource's affectionate shelter and the Indirect's offbeat craft, the Owl seizing the Eating God read neutrally, buried Resource and the Officer-Resource relay.",
      },
    },
    content: { zh: zipingYinXingZh, en: zipingYinXingEn },
  },
  {
    slug: "bi-jian-jie-cai",
    stage: 3,
    no: 13,
    publishedAt: "2026-12-27",
    meta: {
      zh: {
        title: "比肩与劫财",
        description:
          "子平学堂第 13 讲：同我者的第一对——比肩如兄、劫财别名败财，身弱得助与身旺再旺的吉凶反转，十干禄位与四组阳刃（阴刃不采），比劫夺财的结构意象。",
      },
      en: {
        title: "Peer and Rob Wealth",
        description:
          "Lesson 13 of Ziping Academy: same-as-self — the Peer like a brother and Rob Wealth alias losing wealth, the reversal of help for the weak and surplus for the strong, the ten growth seats and four Yang Blades, and peers robbing wealth as structural imagery.",
      },
    },
    content: { zh: zipingBiJianJieCaiZh, en: zipingBiJianJieCaiEn },
  },
  {
    slug: "shi-shen-shang-guan",
    stage: 3,
    no: 14,
    publishedAt: "2026-12-28",
    meta: {
      zh: {
        title: "食神与伤官",
        description:
          "子平学堂第 14 讲：我生者的一对——食神温和吐秀与伤官锋芒外露，两条生财路线与化解路数，「伤官见官」古歌的语境边界，附两张旧盘的泄秀判断。",
      },
      en: {
        title: "Eating God and Hurting Officer",
        description:
          "Lesson 14 of Ziping Academy: what the self generates — the Eating God's gentle flow and the Hurting Officer's sharp edge, two wealth routes and two remedies, and the context boundary of the old verse, with the output pair read on two standing charts.",
      },
    },
    content: { zh: zipingShiShenShangGuanZh, en: zipingShiShenShangGuanEn },
  },
  {
    slug: "cai-xing-zuhe",
    stage: 3,
    no: 15,
    publishedAt: "2026-12-29",
    meta: {
      zh: {
        title: "财星与十神组合",
        description:
          "子平学堂第 15 讲：十神篇收官——我克者的正财偏财两副面孔，身旺任财与身弱财重，六组经典组合速览，与「组合吉凶的语境性」收官结论。",
      },
      en: {
        title: "Wealth Stars and Ten-God Combinations",
        description:
          "Lesson 15 of Ziping Academy: Stage 3 closes — the two faces of Wealth, carrying wealth versus being carried by it, six classic combinations at a glance, and the closing principle that combinations judge only in context.",
      },
    },
    content: { zh: zipingCaiXingZuheZh, en: zipingCaiXingZuheEn },
  },
  {
    slug: "yueling-geju",
    stage: 4,
    no: 16,
    publishedAt: "2026-12-30",
    meta: {
      zh: {
        title: "月令与格局总论",
        description:
          "子平学堂第 16 讲：格局篇开篇——月令为提纲（当令之气、司令之权），八格名目，取格三步法（本气→透干→会支），格局用神与扶抑用神的定调声明，附三步法各一核验命例。",
      },
      en: {
        title: "The Month Branch and Structures",
        description:
          "Lesson 16 of Ziping Academy: Stage 4 opens — the Month Branch as the Pivot, the eight structures, the three steps of taking a Structure (main qi, revealed stems, gathered frames), and the orientation statement on the two senses of the Useful God, with one verified case per step.",
      },
    },
    content: { zh: zipingYueLingGeJuZh, en: zipingYueLingGeJuEn },
  },
  {
    slug: "geju-shang",
    stage: 4,
    no: 17,
    publishedAt: "2027-01-01",
    meta: {
      zh: {
        title: "格局详解（上）：官杀财四格",
        description:
          "子平学堂第 17 讲：顺用与逆用总纲——正官格喜财生印护、七杀格喜食制印化、正偏财格喜食伤生忌比劫分，附七张经 lunar-javascript 核验的成破对照命例。",
      },
      en: {
        title: "Structures I: Officer, Killings and Wealth",
        description:
          "Lesson 17 of Ziping Academy: the nurture principle across the Officer, Killings and two Wealth structures — likes, dreads, standing and broken forms, with seven verified case charts in matched pairs.",
      },
    },
    content: { zh: zipingGejuShangZh, en: zipingGejuShangEn },
  },
  {
    slug: "geju-xia",
    stage: 4,
    no: 18,
    publishedAt: "2027-01-02",
    meta: {
      zh: {
        title: "格局详解（下）：印食伤四格",
        description:
          "子平学堂第 18 讲：正印格官印相生忌财坏印、偏印格枭得制名拟印、食神格身旺生财忌枭夺，伤官格配印用财见官三路之辨——逆用原则正式登场，附同日三盘等八例核验命例。",
      },
      en: {
        title: "Structures II: Resource and Output",
        description:
          "Lesson 18 of Ziping Academy: the Direct Resource's Officer relay and Wealth's damage, the tamed Owl, the Eating God's chain, and the Hurting Officer's three routes — the rein principle on stage, with eight verified cases including a same-day triple.",
      },
    },
    content: { zh: zipingGejuXiaZh, en: zipingGejuXiaEn },
  },
];

export function findZipingLesson(slug: string): ZipingLesson | undefined {
  return ZIPING_LESSONS.find((l) => l.slug === slug);
}

/** 上一讲/下一讲（按序号相邻；首讲无上一讲、末讲无下一讲） */
export function zipingNeighbors(
  slug: string,
): { prev: ZipingLesson | undefined; next: ZipingLesson | undefined } {
  const i = ZIPING_LESSONS.findIndex((l) => l.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  return { prev: ZIPING_LESSONS[i - 1], next: ZIPING_LESSONS[i + 1] };
}

export function zipingArchive(): ZipingArchiveItem[] {
  return [...ZIPING_LESSONS]
    .sort((a, b) => a.no - b.no)
    .map((l) => ({
      slug: l.slug,
      stage: l.stage,
      no: l.no,
      title: { zh: l.meta.zh.title, en: l.meta.en.title },
    }));
}

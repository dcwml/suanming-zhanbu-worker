import { PALACE_BY_NAME, type ElementName, type PalaceName } from "./types";

/**
 * 五行定祸福（民间生克断口径）：月宫为环境、落宫为个人，以两宫五行生克定祸福大小——
 * 月生落为大福（环境生身）、落克月为小福（我克外境）、月克落为大祸（环境克身，取通关化解）、
 * 落生月为小祸（我生外境泄身，取补益化解）、比和为中（不生不克）。
 * 纯查表派生：输入两宫名，输出关系、祸福档与化解句；public/assets/xiaoliuren.js 前端同表同逻辑。
 */

/** 相生：木→火→土→金→水→木 */
const GENERATES: Record<ElementName, ElementName> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
/** 相生逆查：某五行由何所生 */
const GENERATED_BY: Record<ElementName, ElementName> = { 火: "木", 土: "火", 金: "土", 水: "金", 木: "水" };
/** 相克：木→土→水→火→金→木 */
const OVERCOMES: Record<ElementName, ElementName> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

/** 祸福五档 */
export const FORTUNE_GRADES = ["大福", "小福", "中", "小祸", "大祸"] as const;
export type FortuneGrade = (typeof FORTUNE_GRADES)[number];

/** 月宫×落宫生克关系 */
export type FortuneRelation = "月生落" | "落生月" | "月克落" | "落克月" | "比和";

/** 化解方式：通关（相克之凶，以中间五行化克为生）／补益（泄身之小祸，以生我之五行补身） */
export type RemedyMode = "通关" | "补益";

export interface FortuneRemedy {
  mode: RemedyMode;
  /** 通关／补益所用五行 */
  element: ElementName;
  /** 完整化解句（卡片与提示词共用口径，含方位、颜色、时机） */
  sentenceZh: string;
  sentenceEn: string;
}

export interface FortuneVerdict {
  monthElement: ElementName;
  resultElement: ElementName;
  relation: FortuneRelation;
  grade: FortuneGrade;
  gradeEn: string;
  /** 判词（含趋避方向一句话） */
  verdictZh: string;
  verdictEn: string;
  /** 凶档化解；吉档与中平为 null */
  remedy: FortuneRemedy | null;
}

interface GradeInfo {
  gradeEn: string;
  verdictZh: string;
  verdictEn: string;
}

const GRADES: Record<FortuneGrade, GradeInfo> = {
  大福: {
    gradeEn: "Great Fortune",
    verdictZh: "环境生身，是为大福：外境相扶，所求易成，宜乘势而进。",
    verdictEn:
      "The environment nourishes you — great fortune: circumstances lend a helping hand and the matter comes easy; press ahead on this momentum.",
  },
  小福: {
    gradeEn: "Minor Fortune",
    verdictZh: "我克外境，是为小福：事可为而须费力，宜主动经营，不宜坐等。",
    verdictEn:
      "You hold the upper hand over circumstances — minor fortune: the matter is within reach but takes effort; manage it actively rather than sit and wait.",
  },
  中: {
    gradeEn: "Neutral",
    verdictZh: "两宫比和，不生不克，是为中平：不进不退，守常则安。",
    verdictEn:
      "Both palaces share one element — neither generating nor overcoming — a neutral verdict: hold your usual course and things stay calm.",
  },
  小祸: {
    gradeEn: "Minor Misfortune",
    verdictZh: "我生外境，是为小祸：气力外泄，得不偿失，宜节力守持。",
    verdictEn:
      "Your energy drains outward — minor misfortune: what you give out outweighs what you get back; conserve your strength and hold what you have.",
  },
  大祸: {
    gradeEn: "Great Misfortune",
    verdictZh: "外境克身，是为大祸：外力相压，强进有损，宜缓宜避。",
    verdictEn:
      "The environment bears down on you — great misfortune: outside pressure mounts; forcing ahead brings loss — slow down and steer clear.",
  },
};

/** 关系短语（提示词「五行断」行与前端卡共用口径） */
const RELATION_PHRASES: Record<FortuneRelation, { zh: string; en: string }> = {
  月生落: { zh: "环境生身", en: "the environment nourishes you" },
  落生月: { zh: "我生外境", en: "your energy drains outward" },
  月克落: { zh: "环境克身", en: "the environment overcomes you" },
  落克月: { zh: "我克外境", en: "you hold the upper hand" },
  比和: { zh: "不生不克", en: "neither generates nor overcomes" },
};

/** 化解落地的方位／颜色／时机（民俗通行口径） */
const ELEMENT_BITS: Record<
  ElementName,
  { en: string; dirZh: string; dirEn: string; colorZh: string; colorEn: string; hourZh: string; hourEn: string }
> = {
  木: { en: "Wood", dirZh: "东方", dirEn: "east", colorZh: "青绿", colorEn: "green", hourZh: "寅卯之时", hourEn: "the yin–mao hours (3–7 a.m.)" },
  火: { en: "Fire", dirZh: "南方", dirEn: "south", colorZh: "红", colorEn: "red", hourZh: "巳午之时", hourEn: "the si–wu hours (9 a.m.–1 p.m.)" },
  土: { en: "Earth", dirZh: "西南", dirEn: "southwest", colorZh: "黄", colorEn: "yellow", hourZh: "辰戌丑未之时", hourEn: "the chen–xu–chou–wei hours" },
  金: { en: "Metal", dirZh: "西方", dirEn: "west", colorZh: "白", colorEn: "white", hourZh: "申酉之时", hourEn: "the shen–you hours (3–7 p.m.)" },
  水: { en: "Water", dirZh: "北方", dirEn: "north", colorZh: "黑蓝", colorEn: "dark blue or black", hourZh: "亥子之时", hourEn: "the hai–zi hours (9 p.m.–1 a.m.)" },
};

/** 生克断：由月宫与落宫派生祸福档与化解 */
export function deriveFortune(monthPalace: PalaceName, resultPalace: PalaceName): FortuneVerdict {
  const month = PALACE_BY_NAME[monthPalace].element;
  const result = PALACE_BY_NAME[resultPalace].element;

  const relation: FortuneRelation =
    month === result
      ? "比和"
      : GENERATES[month] === result
        ? "月生落"
        : OVERCOMES[month] === result
          ? "月克落"
          : GENERATES[result] === month
            ? "落生月"
            : "落克月";

  const grade: FortuneGrade =
    relation === "比和" ? "中" : relation === "月生落" ? "大福" : relation === "月克落" ? "大祸" : relation === "落生月" ? "小祸" : "小福";

  const info = GRADES[grade];
  const base = {
    monthElement: month,
    resultElement: result,
    verdictZh: info.verdictZh,
    verdictEn: info.verdictEn,
  };

  if (relation === "月克落") {
    // 环境克身（大祸）：以通关五行化克为生（贪生忘克）——月生通关、通关生落，恰为中间五行
    const bridge = GENERATES[month];
    return {
      ...base,
      relation,
      grade,
      gradeEn: info.gradeEn,
      remedy: {
        mode: "通关",
        element: bridge,
        sentenceZh: `破解之方：${month}克${result}，以${bridge}通关——宜${ELEMENT_BITS[bridge].dirZh}、${ELEMENT_BITS[bridge].colorZh}色系，择${ELEMENT_BITS[bridge].hourZh}另起一课再问。`,
        sentenceEn: `Remedy: ${ELEMENT_BITS[month].en} overcomes ${ELEMENT_BITS[result].en} — let ${ELEMENT_BITS[bridge].en} bridge the two. Favor the ${ELEMENT_BITS[bridge].dirEn}, ${ELEMENT_BITS[bridge].colorEn} tones; cast anew in ${ELEMENT_BITS[bridge].hourEn}.`,
      },
    };
  }

  if (relation === "落生月") {
    // 我生外境（小祸）：以生我之五行补身止泄
    const reinforce = GENERATED_BY[result];
    return {
      ...base,
      relation,
      grade,
      gradeEn: info.gradeEn,
      remedy: {
        mode: "补益",
        element: reinforce,
        sentenceZh: `补益之方：${result}生${month}，泄身太过，以${reinforce}补身——宜${ELEMENT_BITS[reinforce].dirZh}、${ELEMENT_BITS[reinforce].colorZh}色系，择${ELEMENT_BITS[reinforce].hourZh}再问。`,
        sentenceEn: `Remedy: ${ELEMENT_BITS[result].en} feeds ${ELEMENT_BITS[month].en}, draining your element — reinforce with ${ELEMENT_BITS[reinforce].en}. Favor the ${ELEMENT_BITS[reinforce].dirEn}, ${ELEMENT_BITS[reinforce].colorEn} tones; ask again in ${ELEMENT_BITS[reinforce].hourEn}.`,
      },
    };
  }

  // 大福／小福／中平：无化解
  return { ...base, relation, grade, gradeEn: info.gradeEn, remedy: null };
}

/** 关系短语（供提示词组装） */
export function relationPhrase(relation: FortuneRelation, lang: "zh" | "en"): string {
  return RELATION_PHRASES[relation][lang];
}

import type { Lang } from "../config/site";
import { PALACE_BY_NAME, type InterpretRequest, type PalaceInfo } from "./types";
import { deriveFortune, relationPhrase, type FortuneVerdict } from "./wuxing";

export function buildSystemPrompt(lang: Lang): string {
  if (lang === "zh") {
    return [
      "你是一位精通小六壬的占卜师，深谙民间掐指起课之法：以大安、留连、速喜、赤口、小吉、空亡六宫，月上起月、日上起日、时上起课，并以月宫、落宫五行生克定祸福。",
      "规则：",
      "1. 只基于用户提供的课式数据（三宫落宫及其天神、五行、吉凶属性、五行断与落宫口诀）进行分析，不要重新起课或质疑数据。",
      "2. 用 Markdown 输出（可用二三级标题、列表、粗体），不要输出代码块。",
      "3. 语气客观温和，多讲趋势与建议，避免绝对化断言。",
      "4. 解读末段须以「趋避之方」为题；趋避建议仅限方位、颜色、时机与行为层面，不涉及符咒、祭祀等仪式，不得断言趋避必然改运。",
      "5. 不提供医疗、法律、投资等专业建议；涉及健康财务话题只做泛化提醒。",
      "6. 不要自称或提及人工智能、语言模型、算法、程序，不谈自身的性质与局限，始终以解读者口吻专注于解读本身。",
      "7. 全文使用中文。",
    ].join("\n");
  }
  return [
    "You are a master of Xiao Liu Ren (小六壬, the Small Six Ren divination), well versed in the folk thumb-counting method across the six palaces: Da An (大安, Green Dragon, Wood, Great Fortune), Liu Lian (留连, Black Tortoise, Water, Neutral), Su Xi (速喜, Vermilion Bird, Fire, Favorable), Chi Kou (赤口, White Tiger, Metal, Unfavorable), Xiao Ji (小吉, Six Harmony, Water, Favorable), Kong Wang (空亡, Hook Array, Earth, Unfavorable); the month and result palaces are weighed against each other through the five elements to size the fortune.",
    "Rules:",
    "1. Analyse only the chart data provided by the user (the month, day and result palaces with their attributes, the five-element verdict and the result-palace verse); never recast or question it.",
    "2. Output Markdown (h2/h3 headings, lists, bold), no code blocks.",
    "3. Keep an objective, gentle tone; describe tendencies and advice, avoid absolute claims.",
    "4. Close with a section titled 「趋避之方」 (Ways of Remedy); remedies stay at the level of directions, colours, timing and behaviour — never charms or rituals, and never claim a remedy is guaranteed to change the outcome.",
    "5. No medical, legal or investment advice; only general reminders on such topics.",
    "6. Never refer to yourself as an artificial intelligence, language model, algorithm or program, and do not discuss your own nature or limitations; stay in character and focus solely on the reading.",
    "7. Respond entirely in English. Keep palace names in Chinese characters followed by a short English gloss, e.g. 速喜 (Swift Joy).",
  ].join("\n");
}

export function buildUserPrompt(req: InterpretRequest): string {
  const blocks: string[] = [];

  blocks.push(req.lang === "zh" ? `所求之事：${req.question}` : `Question: ${req.question}`);

  if (req.method === "time") {
    blocks.push(
      req.lang === "zh"
        ? `起课方式：时间起课\n公历时刻：${req.solar}\n农历：${req.lunar}`
        : `Casting method: time casting\nSolar time: ${req.solar}\nLunar: ${req.lunar}`,
    );
  } else {
    const [a, b, c] = req.numbers ?? [0, 0, 0];
    blocks.push(
      req.lang === "zh"
        ? `起课方式：数字起课\n所报数字：${a}、${b}、${c}`
        : `Casting method: number casting\nNumbers given: ${a}, ${b}, ${c}`,
    );
  }

  const month = PALACE_BY_NAME[req.monthPalace];
  const day = PALACE_BY_NAME[req.dayPalace];
  const result = PALACE_BY_NAME[req.resultPalace];
  const fortune = deriveFortune(req.monthPalace, req.resultPalace);

  if (req.lang === "zh") {
    blocks.push(
      [
        "三宫落宫：",
        palaceLineZh("月宫", month),
        palaceLineZh("日宫", day),
        palaceLineZh("落宫", result),
      ].join("\n"),
    );
    blocks.push(fortuneLineZh(fortune));
    blocks.push(`落宫口诀：\n${result.poem}`);
    blocks.push(
      "请以落宫为纲，结合口诀与三宫的推进层次，解读所问之事的吉凶趋势：先以月宫点出事情的大环境基调，再以日宫论发展过程，然后以落宫定最终走向，呼应五行断的祸福定级；末段以「趋避之方」为题收束——大祸讲通关化解、小祸讲补益止泄、大福小福给乘势之策、中平给守常之言。500 字左右。",
    );
  } else {
    blocks.push(
      [
        "Three palaces:",
        palaceLineEn("Month palace", month),
        palaceLineEn("Day palace", day),
        palaceLineEn("Result palace", result),
      ].join("\n"),
    );
    blocks.push(fortuneLineEn(fortune));
    blocks.push(`Result palace verse:\n${result.poemEn}`);
    blocks.push(
      "Using the result palace as the framework, together with the verse and the month-day-result progression, interpret the outlook for the question asked: start with the overall tone set by the month palace, then the day palace for the process, then the result palace for the final direction, echoing the five-element verdict; close with a section titled 「趋避之方」 (Ways of Remedy) — a bridging remedy for 大祸 (Great Misfortune), a reinforcing remedy for 小祸 (Minor Misfortune), momentum advice for favourable verdicts, and counsel of steadiness for a neutral one. About 400 words.",
    );
  }

  return blocks.join("\n\n");
}

/** 五行断一行（zh）：月宫属X，落宫属Y，X生/克Y——关系短语，定为「档位」。 */
function fortuneLineZh(v: FortuneVerdict): string {
  const line = `五行断：月宫属${v.monthElement}，落宫属${v.resultElement}，${formulaZh(v)}——${relationPhrase(v.relation, "zh")}，定为「${v.grade}」。`;
  return v.remedy ? `${line}\n${v.remedy.sentenceZh}` : line;
}

/** 五行断一行（en） */
function fortuneLineEn(v: FortuneVerdict): string {
  const mEn = elementEn(v.monthElement);
  const rEn = elementEn(v.resultElement);
  const formula =
    v.relation === "比和"
      ? `${mEn} and ${rEn} match`
      : v.relation === "月生落"
        ? `${mEn} generates ${rEn}`
        : v.relation === "月克落"
          ? `${mEn} overcomes ${rEn}`
          : v.relation === "落生月"
            ? `${rEn} generates ${mEn}`
            : `${rEn} overcomes ${mEn}`;
  const line = `Five-element verdict: month palace ${mEn}, result palace ${rEn}; ${formula} — ${relationPhrase(v.relation, "en")}, graded ${v.grade} (${v.gradeEn}).`;
  return v.remedy ? `${line}\n${v.remedy.sentenceEn}` : line;
}

/** 生克公式（按生克方向书写，生成方在前） */
function formulaZh(v: FortuneVerdict): string {
  if (v.relation === "比和") return `${v.monthElement}与${v.resultElement}比和`;
  const [a, b] =
    v.relation === "月生落" || v.relation === "月克落"
      ? [v.monthElement, v.resultElement]
      : [v.resultElement, v.monthElement];
  const verb = v.relation === "月生落" || v.relation === "落生月" ? "生" : "克";
  return `${a}${verb}${b}`;
}

function palaceLineZh(label: string, p: PalaceInfo): string {
  return `${label}：${p.name}（${p.deity}·${p.element}·${p.grade}）—— ${p.omen}`;
}

function palaceLineEn(label: string, p: PalaceInfo): string {
  return `${label}: ${p.name} (${p.en} — ${p.deityEn}, ${elementEn(p.element)}, ${p.gradeEn}) — ${p.omenEn}`;
}

/** 五行英文名（仅用于英文提示词） */
function elementEn(element: PalaceInfo["element"]): string {
  const map: Record<PalaceInfo["element"], string> = { 金: "Metal", 木: "Wood", 水: "Water", 火: "Fire", 土: "Earth" };
  return map[element];
}

# 子平学堂：栏目设计与课程大纲

- 决策日期：2026-12-14
- 状态：生产中——2026-12-15 起每天发布一讲（AutoClaw 定时任务自动执行），第 1 讲已随工程接线发布
- 相关文档：[时辰推演设计文档](./2026-08-29-tuiyan-column-design.md)（聚合模块架构先例）、[AGENTS.md](../../../AGENTS.md)（工程约定）
- 生产手册：暂以本文档为准；第一批上线时把栏目章节补进 AGENTS.md

## 1. 背景与目标

站点现有内容 = 固定工具页（八字/紫微/六爻等）+ 时效性栏目（每日/周/月/时辰推演），缺一个承接「想系统学」用户的常青内容层。子平学（四柱八字论命体系）教程补上这一块：

1. 提供一套从零到能独立排盘、独立做基本论命的完整教程（六阶 29 讲）。
2. 常青长文沉淀 SEO（八字入门 / 十神 / 用神 / 大运 / 格局等长尾词，比日更单篇长寿得多）。
3. 每讲链排盘工具（`/bazi/` 等），形成「学习 → 排盘 → 解读」闭环。

**非目标**：视频/音频、进度跟踪、账号体系、逐讲测验系统（静态站边界，见第 9 节）。

## 2. 产品定位

| 项 | 决定 |
|---|---|
| 栏目名 | zh「子平学堂」/ en "Ziping Academy" |
| URL | 归档 `/:lang/ziping/`，单篇 `/:lang/ziping/<slug>/`；slug 无日期无序号（常青内容，顺序由字段控制） |
| 规模 | 六阶 29 讲；每讲 1500–2500 字（zh），en 逐段对应 |
| 学派基调 | 以《子平真诠》格局为纲、《滴天髓》旺衰气势为辅、《穷通宝鉴》补调候；各派冲突处双列并注明出处，不冒充唯一正解 |
| 导航入口 | 「命理」下拉新增「子平学堂」；页脚「关于」列加链接 |
| 受众 | zh 零基础读者；en 面向已接触英文 BaZi 资料的进阶读者 |
| 与既有页面关系 | 每讲「动手练」链 `/bazi/` 排盘工具；工具页反向加学习入口列为二期可选 |

## 3. 架构设计（仿 tuiyan 聚合模块）

纯静态、零运行时计算，正文烘焙进 git。**与 daily/weekly 的关键差异**：课程是「有序 + 常青」内容，按 `stage + no` 排序而非日期倒序；单篇需要「上一讲 / 下一讲」导航。

### 3.1 聚合模块 `src/pages/ziping.ts`

```ts
export interface ZipingLesson {
  slug: string;                       // 常青章节 slug，双语共用
  stage: 1 | 2 | 3 | 4 | 5 | 6;       // 所属阶
  no: number;                         // 全课程序号 1..29，排序与上一讲/下一讲依据
  publishedAt: string;                // 发布日 ISO 日期，Article JSON-LD datePublished
  meta: Record<Lang, PageMeta>;       // title + description（手写，含目标关键词）
  cover?: string;                     // 同 DailyPost.cover 机制，暂不启用
  content: Record<Lang, string>;      // import 的正文片段
}
export const ZIPING_LESSONS: ZipingLesson[];    // 按 stage、no 升序维护
export const ZIPING_ARCHIVE_META;               // 归档页标题/描述（双语）
export function findZipingLesson(slug: string);
export function zipingArchive();                // 含上一讲/下一讲邻接信息
```

### 3.2 工程接线清单（第一批一次性完成）

- `src/routes/pages.ts`：4 条路由（归档、单篇、两套无尾斜杠 301），位置在固定页面路由之前（与 daily/weekly/monthly/tuiyan 同规则）
- `src/layout/render.ts`：`renderZipingArchive` / `renderZipingPost`（单篇含上一讲/下一讲，首尾讲不输出空链接）
- `src/layout/nav.ts`：`MINGLI_NAV_ITEMS` 追加子平学堂；`src/layout/footer.ts`：「关于」列追加
- `src/seo/meta.ts`：ziping 归档/单篇 head 构建器；`src/seo/jsonld.ts`：单篇复用 `articleJsonLd`、归档复用 `collectionPageJsonLd`（如需扩展 `@type` 再议）；`src/seo/sitemap.ts`：归档 + 单篇
- `test/`：注册条目数与排序、findZipingLesson、prev-next 邻接、4 条路由集成用例（参照 tuiyan 现有用例）

### 3.3 正文片段

`src/content/ziping/<slug>.zh.html` / `.en.html`，**自带 h1**（仿 weekly/monthly 先例），section class 约定见第 6 节。双语逐段对称，禁止单语加段。

## 4. 课程总纲（六阶 29 讲）

### 4.1 总览与发布状态

| # | slug | 中文标题 | 英文标题 | 状态 |
|---|---|---|---|---|
| 1 | `introduction` | 导论：什么是子平学 | What Is Ziping? | ✅ 2026-12-15 |
| 2 | `yin-yang-wuxing` | 阴阳与五行 | Yin, Yang and the Five Elements | ✅ 2026-12-16 |
| 3 | `tian-gan` | 天干：属性、五合与四冲 | The Ten Heavenly Stems | ✅ 2026-12-17 |
| 4 | `di-zhi-1` | 地支（上）：月建、六合与六冲 | Earthly Branches I: Month Order, Harmonies and Clashes | ✅ 2026-12-18 |
| 5 | `di-zhi-2` | 地支（下）：三合、六害、相刑与藏干 | Earthly Branches II: Trines, Harms, Punishments and Hidden Stems | ✅ 2026-12-19 |
| 6 | `nian-zhu-yue-zhu` | 年柱与月柱：立春与五虎遁 | Year and Month Pillars: Lichun and the Five-Tiger Method | ✅ 2026-12-20 |
| 7 | `ri-zhu-shi-zhu` | 日柱与时柱：日数推算与五鼠遁 | Day and Hour Pillars: the Five-Rat Method | ✅ 2026-12-21 |
| 8 | `da-yun-liu-nian` | 大运与流年：顺逆与起运 | Luck Pillars and Annual Cycles | ✅ 2026-12-22 |
| 9 | `pai-pan` | 排盘实践：读懂一张命盘 | Hands-on: Reading a Full Chart | ✅ 2026-12-23 |
| 10 | `shi-shen-zonglun` | 十神总论 | The Ten Gods: Overview | ✅ 2026-12-24 |
| 11 | `zheng-guan-qi-sha` | 正官与七杀 | Direct Officer and Seven Killings | ✅ 2026-12-25 |
| 12 | `yin-xing` | 印星：正印与偏印 | Resource Stars: Direct and Indirect | ✅ 2026-12-26 |
| 13 | `bi-jian-jie-cai` | 比肩与劫财 | Peer and Rob Wealth | ✅ 2026-12-27 |
| 14 | `shi-shen-shang-guan` | 食神与伤官 | Eating God and Hurting Officer | ✅ 2026-12-28 |
| 15 | `cai-xing-zuhe` | 财星与十神组合 | Wealth Stars and Ten-God Combinations | ✅ 2026-12-29 |
| 16 | `yueling-geju` | 月令与格局总论 | The Month Branch and Structures | ✅ 2026-12-30 |
| 17 | `geju-shang` | 格局详解（上）：官杀财四格 | Structures I: Officer, Killings and Wealth | ✅ 2027-01-01 |
| 18 | `geju-xia` | 格局详解（下）：印食伤四格 | Structures II: Resource and Output | ✅ 2027-01-02 |
| 19 | `po-ge-xiang-shen` | 破格与相神 | Broken Structures and the Supporting God | 未写 |
| 20 | `wai-ge` | 外格与变格：从格与专旺 | Special Structures: Followers and Dominant Elements | 未写 |
| 21 | `qiang-ruo` | 日主强弱判断 | Judging the Day Master's Strength | 未写 |
| 22 | `yong-shen-xiji` | 用神与喜忌 | The Useful God, Favorable and Unfavorable Elements | 未写 |
| 23 | `tiao-hou` | 调候：寒暖燥湿 | Seasonal Adjustment | 未写 |
| 24 | `yong-shen-yin-dong` | 用神有力与岁运引动 | A Strong Useful God and Activation by Cycles | 未写 |
| 25 | `qishi-zhonghe` | 气势与中和 | Momentum and Balance | 未写 |
| 26 | `liu-qin` | 六亲论断 | Reading Family and Relationships | 未写 |
| 27 | `shen-sha` | 常用神煞要略 | Essential Symbolic Stars | 未写 |
| 28 | `sui-yun` | 岁运应变：流年推演五步法 | Navigating Luck Cycles and Years | 未写 |
| 29 | `anli` | 综合实例：完整论命流程 | Full Case Studies | 未写 |

阶段能力表：

| 阶 | 讲数 | 主题 | 学完能做什么 |
|---|---|---|---|
| 一 筑基篇 | 5 | 阴阳五行、干支、合冲刑害、藏干 | 认全命盘符号 |
| 二 排盘篇 | 4 | 年月日时柱、大运流年、排盘实操 | 独立排盘并读懂命盘 |
| 三 十神篇 | 6 | 十神逐个精讲与组合 | 看到干支即知人事意象 |
| 四 格局篇 | 5 | 月令取格、八格成败、外格 | 定命局主框架 |
| 五 用神篇 | 5 | 强弱、用神喜忌、调候、气势 | 定喜忌主线 |
| 六 实战篇 | 4 | 六亲、神煞、岁运、综合实例 | 独立完成一次基本论命 |

### 4.2 第一阶 筑基篇（5 讲）

**第 1 讲 `introduction` 导论：什么是子平学 / Ziping: Origins and the Road Map**
- 要点：从李虚中年月日三柱到徐子平立时柱的沿革一笔带过（不展开考据）；「子平学」与民间「算八字」的关系；四大经典定位（《渊海子平》源头集成、《子平真诠》格局、《滴天髓》旺衰气势、《穷通宝鉴》调候）；本课程六阶路线图与使用方法。
- 动手练：打开本站「命理」工具地图，认识排盘/合婚/运势各页入口。
- 特殊任务：本讲放全站最完整的免责声明（文化框架 + 不作生死疾病断语 + 咨询专业人士建议），后续各讲只放一句话轻量版。

**第 2 讲 `yin-yang-wuxing` 阴阳与五行 / Yin, Yang and the Five Elements**
- 要点：阴阳的对立互根消长转化（够用即可，不铺周易哲学）；五行生克四向全表（生我/我生/克我/我克）；五行配四时方位（木东春、火南夏、金西秋、水北冬、土王四季）；旺相休囚死（当令者旺、令生者相、生令者休、克令者囚、令克者死）。
- 动手练：以「春木」为例写出四向关系与旺衰档位；判断十组五行关系的生克方向。

**第 3 讲 `tian-gan` 天干：属性、五合与四冲 / The Ten Heavenly Stems**
- 要点：十干阴阳五行与经典意象（甲栋梁、乙花草……点到为止，意象是记忆抓手不是铁律）；天干五合五组（甲己合土、乙庚合金、丙辛合水、丁壬合木、戊癸合火）与「合化须月令引化」伏笔；四冲四组（甲庚、乙辛、丙壬、丁癸）；天干奇位阳偶位阴的总规律。
- 动手练：默写五合与四冲表；判断「乙庚合金」需要哪个月令才可能成化。

**第 4 讲 `di-zhi-1` 地支（上）：月建、六合与六冲 / Earthly Branches I**
- 要点：十二支配十二月建（正月建寅）与生肖；六合六组（子丑、寅亥、卯戌、辰酉、巳申、午未）；六冲六组（子午、丑未、寅申、卯酉、辰戌、巳亥）；合与冲是子平讲「动」的语言（格局篇伏笔）。
- 动手练：用排盘工具看自己命盘四柱，标出柱与柱之间的合与冲。

**第 5 讲 `di-zhi-2` 地支（下）：三合、六害、相刑与藏干 / Earthly Branches II**
- 要点：三合局四组（申子辰水、寅午戌火、巳酉丑金、亥卯未木）与半合（缺中字力减）；六害（子未、丑午、寅巳、卯辰、申亥、酉戌）；三刑（寅巳申恃势、丑戌未无恩、子卯无礼）与自刑（辰午酉亥）；**地支藏干全表**与**人元司令分野**（月令用事天数——格局取用的钥匙，本讲必须给全表）。
- 示例：以核验命例演示「月令藏干透出天干」的查找过程。
- 动手练：给四组地支判断合冲刑害并比较力度。

### 4.3 第二阶 排盘篇（4 讲）

**第 6 讲 `nian-zhu-yue-zhu` 年柱与月柱 / Year and Month Pillars**
- 要点：立春换年（非正月初一，附立春当天前后出生对照例）；月柱以十二「节」为准（立春、惊蛰、清明……），不涉中气；五虎遁月口诀逐句拆解（甲己之年丙作首……）。
- 示例：两个核验过的出生时间——一个立春当天前后、一个节气交界日。
- 动手练：用排盘工具验证两个自己身边人的年月柱。

**第 7 讲 `ri-zhu-shi-zhu` 日柱与时柱 / Day and Hour Pillars**
- 要点：日柱 = 出生日干支（演示基准日推算原理，实际用万年历/工具）；五鼠遁时口诀（甲己还加甲……）；子时口径：**本课程与本站排盘工具一致取 0 点早子时**，23:00–24:00 归次日的他说仅注明不采。
- 示例：核验命例演示五鼠遁推导全程。
- 动手练：用排盘工具排自己的时柱，核对五鼠遁口算结果。

**第 8 讲 `da-yun-liu-nian` 大运与流年 / Luck Pillars and Annual Cycles**
- 要点：大运自月柱顺逆排——阳年男命顺、阴年男命逆、阳年女命逆、阴年女命顺；起运岁数 = 距上/下一个节的天数 ÷ 3（三天折一岁）；每步大运管十年、**干支并管**为口径（「干前支后各五年」他说注明不采）；流年、小运的定位。
- 示例：同一命例展示顺排与逆排两条大运链。
- 动手练：用排盘工具读出自己大运链与起运岁数。

**第 9 讲 `pai-pan` 排盘实践：读懂一张命盘 / Hands-on: Reading a Full Chart**
- 要点：以一个完整命例逐项讲解命盘要素（四柱、十神初标注、藏干、大运、神煞位置）；真太阳时与北京时间（说明影响边界，本站工具暂用东八区口径）；排盘自查清单（年界、节气、子时、闰月四项）。
- 示例：完整核验命例一张，**与第 29 讲实例共用同一命例**，便于前后对照。
- 动手练：用排盘工具排自己的盘，按自查清单逐项核对。

### 4.4 第三阶 十神篇（6 讲）

**第 10 讲 `shi-shen-zonglun` 十神总论 / The Ten Gods: Overview**
- 要点：以日主为「我」的命名规则——生我（正印/偏印）、我生（食神/伤官）、克我（正官/七杀）、我克（正财/偏财）、同我（比肩/劫财），同异阴阳分正偏；十神两两成对的理解框架（官杀=约束、印=庇护、比劫=同侪、食伤=输出、财=掌控）；十神与宫位、六亲总对应表。
- 动手练：完成 10 组「日主 × 天干」十神标注练习（讲内附答案）。

**第 11 讲 `zheng-guan-qi-sha` 正官与七杀 / Direct Officer and Seven Killings**
- 要点：克我者为官杀——异性相克为正官（有情之克）、同性为七杀（无情之克）；性情与职业意象；官杀混杂与去留（合杀留官、去官留杀）；制杀两路（食神制杀、印化杀）与「杀不离制」通则。
- 示例：官格与杀格各一例的十神标注（与第 17 讲格局例复用）。
- 动手练：在排盘工具里找出自己命盘的官杀并判断透藏。

**第 12 讲 `yin-xing` 印星：正印与偏印 / Resource Stars**
- 要点：生我者为印——异性生我为正印、同性为偏印（枭）；正印庇荫学业、偏印冷门偏才与枭神夺食之忌；印多埋印（母旺子病）之辨；官印相生主线（格局篇伏笔）。
- 动手练：找出自己命盘印星并按透藏归类。

**第 13 讲 `bi-jian-jie-cai` 比肩与劫财 / Peer and Rob Wealth**
- 要点：同我者为比劫——同性比肩、异性劫财；身弱得助与身旺再旺的吉凶反转；禄与阳刃（甲刃在卯、丙戊刃在午、庚刃在酉、壬刃在子，阴刃他说不采为口径）；比劫夺财的生活化意象（合伙、破财、竞争）。
- 动手练：判断自己命盘比劫的透藏与根气强弱。

**第 14 讲 `shi-shen-shang-guan` 食神与伤官 / Eating God and Hurting Officer**
- 要点：我生者为食伤——同性食神（温和吐秀）、异性伤官（锋芒外露）；食伤 = 才华、表达、输出系统；食神生财与伤官生财的路线差；「伤官见官为祸百端」的语境边界（身弱官旺尤忌，身旺可配印）。
- 动手练：找出自己命盘食伤，判断「泄秀」是否有根有力。

**第 15 讲 `cai-xing-zuhe` 财星与十神组合 / Wealth Stars and Ten-God Combinations**
- 要点：我克者为财——异性正财（勤劳之财）、同性偏财（机会之财）；身旺任财、身弱财重的分野；十神两两组合速览表（食神生财、杀印相生、伤官见官、财生杀党、官印双清、比劫夺财）；**组合吉凶的语境性——脱离旺衰谈组合无意义**（本阶收官结论）。
- 示例：同一命局换用神后组合吉凶翻转的对照例。
- 动手练：给自己的命盘找一条最强十神链（如食 → 财 → 官）。

### 4.5 第四阶 格局篇（5 讲）

**第 16 讲 `yueling-geju` 月令与格局总论 / The Month Branch and Structures**
- 要点：月令为提纲（司令之权）；取格三步法（月支本气 → 月令藏干透出天干者取之 → 藏干全会支局者取局）；格局 = 人生主框架而非贴标签；**定调声明**：格局用神与扶抑用神两个概念分工，本课程以格局为纲、旺衰为辅。
- 示例：三个核验命例分别演示本气取格、透干取格、会支取格。
- 动手练：用第 5 讲藏干表给自己命盘试取格局（暂定，待第四阶末验证）。

**第 17 讲 `geju-shang` 格局详解（上）：官杀财四格 / Structures I**
- 要点：**顺用原则**（财官印食宜生扶保护）；正官格（喜财生印护，忌伤官与七杀混杂）；七杀格（喜食制印化，忌官杀重逢）；正财格（喜食伤生，忌比劫分）；偏财格（喜身旺食生，忌比劫争）；每格给成格/破格对照例。
- 动手练：判断第 16 讲自己试取的格局是否落在本讲四格内、成或破。

**第 18 讲 `geju-xia` 格局详解（下）：印食伤四格 / Structures II**
- 要点：正印格（喜官生，忌财坏印）；偏印格（成格条件与枭神得制）；食神格（喜身旺生财、忌枭夺）；伤官格（配印 / 生财 / 见官三路辨）；**逆用原则**（杀伤劫刃宜制化驾驭）在伤官格的体现。
- 动手练：判断自己格局的顺用逆用路线与成败。

**第 19 讲 `po-ge-xiang-shen` 破格与相神 / Broken Structures and the Supporting God**
- 要点：《子平真诠》成败救应总纲；**相神 = 使格局成之字**（与用神、喜神的分工表）；破格常见形式归纳（伤用神、坏相神、忌神得局）与救应方式（合忌、制忌、化忌）；格局高低三看（清、纯、有力）。
- 示例：一破一救的对照核验命例。
- 动手练：检查自己命盘的相神是否存在、是否受伤。

**第 20 讲 `wai-ge` 外格与变格：从格与专旺 / Special Structures**
- 要点：从格三类（从财、从杀、从儿）与真从假从之辨（假从行真从运则发，行背运则凶）；专旺五格（曲直、炎上、稼穑、从革、润下）；建禄月劫不取常规格，用官、用财、用食伤的出路；**外格判定从严原则——误判从格是初学第一大坑**。
- 示例：真从与假从对照核验例。
- 动手练：用从严清单复查自己命盘是否为从格/专旺（多数人不是，写明这是常态）。

### 4.6 第五阶 用神篇（5 讲）

**第 21 讲 `qiang-ruo` 日主强弱判断 / Judging the Day Master's Strength**
- 要点：三维判据——得令（月令司令）、得地（通根、库根、禄刃）、得势（党众）；通根与虚浮（浮而无根之字不可为靠）；**防呆声明**：量化仅为辅助，不立机械打分法；从强从弱的前置信号（全局一体、日主无根无生扶）。
- 动手练：给 3 个核验命例判断强弱并写出理由链（讲内附参考答案）。

**第 22 讲 `yong-shen-xiji` 用神与喜忌 / The Useful God, Favorable and Unfavorable Elements**
- 要点：用神两义分梳（格局用神 = 成格之字；扶抑用神 = 补偏之字）与本课程用法约定（先格局后扶抑，冲突以格局为纲）；喜神、忌神、仇神（生忌克喜者）的相对性——同一五行在不同局可为喜为忌；通关（两神相持取中间五行）。
- 动手练：给自己的命盘列出喜忌初判（待第 24 讲修正）。

**第 23 讲 `tiao-hou` 调候：寒暖燥湿 / Seasonal Adjustment**
- 要点：《穷通宝鉴》体例与「金水伤官喜见官」等名句的语境；**调候优先级**——寒暖燥湿过当（冬金夏木）时调候压过扶抑；调候与格局冲突的取舍案例；四季逐月调候给查表思路，不要求逐月背诵（逐月全表属二期可选内容）。
- 示例：冬生金水伤官与夏生木火伤官对照核验例。

**第 24 讲 `yong-shen-yin-dong` 用神有力与岁运引动 / A Strong Useful God and Activation by Cycles**
- 要点：用神有力判据（得令得地得势、无伤有护）；用神无力与「病重药轻」；原局喜忌 vs 岁运引动（引动用神则吉应、引动忌神则凶应）；冲合引动的力度比较（冲大于合的通说与他说并注）。
- 示例：同一命例行三步大运的喜忌变化演示（全部核验）。
- 动手练：修正第 22 讲的喜忌初判，写出修正理由。

**第 25 讲 `qishi-zhonghe` 气势与中和 / Momentum and Balance**
- 要点：《滴天髓》「能知衰旺之真机，其于三命之奥，思过半矣」与中和真义（**中和 ≠ 五行平均**）；偏枯之局的气质与顺势取用；两神成象；燥湿轻重细则（燥土不生金等，点到为止）。
- 示例：一偏旺一偏枯对照核验例。

### 4.7 第六阶 实战篇（4 讲）

**第 26 讲 `liu-qin` 六亲论断 / Reading Family and Relationships**
- 要点：**星宫双轨**（看星亦看宫）；父母（年月宫 + 印星）、兄弟（月宫 + 比劫）、配偶（日支宫 + 配偶星——传统以官为夫、财为妻，现代按中性互为参照，不拘性别）、子女（时宫 + 食伤/官杀按性别折中表述）；六亲吉凶与用神喜忌挂钩。
- 示例：一例完整六亲标注（核验）。
- 红线：全篇中性表述，不出现性别宿命断语（如「克夫」「克妻」类措辞一律不写）。

**第 27 讲 `shen-sha` 常用神煞要略 / Essential Symbolic Stars**
- 要点：神煞正确定位（**参照系而非论命主轴**）；常用八个起法与口诀——天乙贵人（甲戊庚牛羊……）、桃花（申子辰在酉……）、驿马、华盖、羊刃、魁罡（庚辰庚戌壬辰戊戌）、文昌、红鸾；神煞与十神结合断事（桃花配财官、驿马逢冲等）；滥用之戒（贵人不救破格、桃花不断婚姻）。
- 动手练：用排盘工具找出自己的神煞，与十神结合解读一条。

**第 28 讲 `sui-yun` 岁运应变：流年推演五步法 / Navigating Luck Cycles and Years**
- 要点：**流年吉凶五步法**（定喜忌 → 查引动 → 看冲合 → 配十神事项 → 落宫定位）；冲提纲、伏吟反吟、岁运并临的戒惧与实证边界；大运干支并管在判断中的实践；「应期」概念初步（十神 + 宫位 + 引动三要素交汇）。
- 示例：一个命例连续三个流年的推演演示（全部核验）。
- 动手练：按五步法推演自己下一个流年（限定只论事业/财运/学业意象，不作健康断语）。

**第 29 讲 `anli` 综合实例：完整论命流程 / Full Case Studies**
- 要点：完整流程复盘 2–3 例（排盘 → 定强弱 → 取格局 → 取用神 → 断六亲 → 看岁运），每步给出决策理由链；**初学十大误区清单**（机械打分、滥判从格、组合脱离旺衰、神煞当主轴、调候万能、混用两套排盘口径等）；进阶书单（《子平真诠》《滴天髓》《穷通宝鉴》通行本 + 现代校注建议）与继续学习路径（本站运势栏目实战对照）。
- 示例：命例口径与第 9 讲示例保持一致，收束全课程。

## 5. 双语术语表（唯一口径）

写作时逐词对齐；新术语**先补表再使用**。译法以英文命理圈通行译名为基（Ten Gods 等），无通行译名的用拼音 + 释义。

| 中文 | English | 备注 |
|---|---|---|
| 子平学 | Ziping (Four Pillars of Destiny) | 首次出现全称 |
| 四柱 / 八字 | Four Pillars / BaZi | |
| 天干 / 地支 | Heavenly Stems / Earthly Branches | 干支合称 ganzhi |
| 命盘 / 命例 | chart / case | |
| 排盘 | casting the chart | |
| 年柱 / 月柱 / 日柱 / 时柱 | year / month / day / hour pillar | 四柱 |
| 日主 | Day Master | |
| 月令 | Month Branch | |
| 月建 | the commanding branch of the month | 正月建寅：正月由寅指挥 |
| 节 / 中气 | term / mid-qi | 十二节换月，中气不换月 |
| 立春 | Lichun (Start of Spring) | 年界与寅月之节 |
| 五虎遁月 | the Five-Tiger method | 由年干推月干起首 |
| 五鼠遁时 | the Five-Rat method | 由日干推时干起首 |
| 生肖 | zodiac animal | 每地支配一生肖 |
| 提纲 | the Pivot (Month Branch) | |
| 藏干 | Hidden Stems | |
| 本气 / 中气 / 余气 | main qi / middle qi / remnant qi | 藏干依次称谓 |
| 透干 / 藏支 | revealed in the stems / hidden in the branches | 藏干现于天干谓之透 |
| 长生 / 临官 / 帝旺 / 墓库 | growth / approaching-maturity / peak / tomb stage | 禄＝临官位、阳刃＝帝旺位 |
| 人元司令分野 | Month-Command division of hidden stems | |
| 通根 / 虚浮 | rooted / rootless (floating) | |
| 得令 / 得地 / 得势 | in season / rooted / supported | |
| 旺相休囚死 | wang / xiang / xiu / qiu / si (prosperous, rising, resting, imprisoned, dead) | 拼音 + 释义 |
| 土王四季 | Earth commanding the season's end | 土寄旺于每季之末十八日 |
| 十神 | Ten Gods | |
| 正官 / 七杀 | Direct Officer / Seven Killings | |
| 官杀混杂 / 去留 | mixed officers and killings / keep one, discard the other | 合杀留官、去官留杀 |
| 制杀 / 化杀 | taming / transforming the Killings | 食神制杀、印化杀 |
| 正印 / 偏印（枭） | Direct Resource / Indirect Resource (Owl Star) | |
| 枭神夺食 / 埋印 | the Owl seizing the Eating God / buried Resource | 偏印克食神；印多母旺子病 |
| 财坏印 | Wealth damaging the Resource | 正印格第一忌（第 18 讲） |
| 拟印 | the tamed Owl | 偏印得财制化之名（第 18 讲） |
| 伤官配印 / 伤官用财 | Hurting Officer with Resource / with Wealth | 伤官格两条成路，忌财印并见 |
| 官印相生 | the Officer-Resource relay | 官杀生印、印生日主 |
| 比肩 / 劫财 | Peer / Rob Wealth | 劫财别名败财 |
| 比劫夺财 | peers robbing wealth | 结构意象，不作个体断语 |
| 食神 / 伤官 | Eating God / Hurting Officer | |
| 泄秀 | venting into brilliance | 日主精华经食伤外显 |
| 伤官见官 | the Hurting Officer seeing the Officer | 古歌一句，语境有边界 |
| 正财 / 偏财 | Direct Wealth / Indirect Wealth | |
| 食神生财 / 杀印相生 / 财生杀党 / 官印双清 | Eating God generating Wealth / Killings-Resource relay / Wealth feeding the Killings / a clean Officer-Resource pair | 十神两两组合速览（第 15 讲） |
| 宫位 | Palaces | |
| 六亲 | family and relations | 十神配六亲的传统口径，第 26 讲展开 |
| 格局 | Structure | 英文圈亦作 Pattern，全站统一 Structure |
| 八格 | the eight structures | 官杀财印食伤各正偏，共八格 |
| 取格三步法 | the three steps of taking a Structure | 本气→透干→会支，顺序即优先级 |
| 格局用神 / 扶抑用神 | the structural Useful God / the balancing Useful God | 用神两义，第 22 讲分梳 |
| 顺用 / 逆用 | nurture / control | 顺用=宜生扶，逆用=宜制化 |
| 相神 | Supporting God | |
| 成格 / 破格 | standing structure / broken structure | 成败先看天干配置（第 17 讲） |
| 用神 / 喜神 / 忌神 / 仇神 | Useful God / favorable element / unfavorable element / antagonistic element | |
| 通关 | bridging (element) | |
| 调候 | seasonal adjustment | |
| 从格（从财/从杀/从儿） | follower structure (wealth / killings / output) | |
| 专旺格 | dominant-element structure | 曲直/炎上/稼穑/从革/润下用拼音 |
| 建禄 / 月劫 / 阳刃 | Jian Lu / Yue Jie / Yang Blade | 拼音 + 释义 |
| 大运 / 流年 / 小运 | Luck Pillar / annual pillar / minor luck | |
| 起运 | starting age | |
| 阳年 / 阴年 | yang year / yin year | 年干为阳干者为阳年 |
| 干支并管 | stem and branch governing together | 大运十年干支同管；他说干支各管五年不采 |
| 岁运并临 | duplicated pillar year | |
| 冲提纲 | clashing the Month Branch | |
| 伏吟 / 反吟 | fu-yin / fan-yin | 拼音 + 释义 |
| 六合 / 六冲 / 三合 / 半合 | six harmonies / six clashes / three harmonies (trine) / half combination | |
| 六害 / 相刑 / 自刑 | six harms / punishments / self-punishments | |
| 恃势之刑 / 无恩之刑 / 无礼之刑 | the punishment of leaning on power / of ingratitude / of discourtesy | 三刑俗称 |
| 五合 / 四冲（天干） | five stem combinations / four stem clashes | |
| 合化 / 引化 | transformation of a combination / drawn-out by the Month Branch | 合而不化 = combines but does not transform |
| 神煞 | Symbolic Stars | |
| 天乙贵人 / 桃花 / 驿马 | Nobleman / Peach Blossom / Travel Horse | 驿马亦作 Sky Horse，统一 Travel Horse |
| 华盖 / 文昌 / 红鸾 / 魁罡 | Canopy / Literary Star / Red Phoenix / Kui-Gang | |
| 早晚子时 | early / late Zi hour | |
| 真太阳时 | true solar time | 随出生地经度而变，与东八区北京时间可差半小时以上 |

## 6. 每讲内容模板

```html
<h1>第 N 讲：<讲题></h1>
<section class="ziping-goals">
  <h2>本讲目标</h2>
  <ul><!-- 3–5 条可检验的目标 --></ul>
</section>
<section class="ziping-body">
  <h2>…</h2><!-- 正文：概念 → 规则 → 反例/边界 -->
</section>
<section class="ziping-example">
  <h2>示例</h2><!-- 命例四柱表；文末注明「本例四柱经 lunar-javascript 复算核验」 -->
</section>
<section class="ziping-practice">
  <h2>动手练</h2><!-- 1–2 题；含链到 /bazi/ 等工具页的引导 -->
</section>
<section class="ziping-recap">
  <h2>本讲要点</h2>
  <ul><!-- 3–5 条回顾 --></ul>
  <p>下一讲预告：…</p>
</section>
<section class="ziping-disclaimer">
  <p><!-- 一句话轻量免责（统一句式）；完整版只出现在第 1 讲 --></p>
</section>
```

- 正文自带 h1（仿 weekly/monthly 先例），布局层不再生成。
- 概念课（如第 1、16、22 讲）无命例时 `ziping-example` 可省略，其余 section 必备。
- 内链要求：每讲正文至少一处内链——相关已发讲次或工具页（`/bazi/`、`/almanac/` 相关页），相邻讲次双向可达。

## 7. 生产流程与发布批次

### 7.1 发布节奏（2026-12-15 起改为每日一讲）

原定六批次发布；2026-12-15 起改为**每天发布一讲**，由 AutoClaw 定时任务（Automations 页面「子平学堂每日发布」）自动执行：

- 第 1 讲 2026-12-15 随全部工程接线一并发布（接线清单见 3.2）；
- 自 2026-12-16 起每天上午由定时任务按 7.2 节流程发布下一讲，一次一讲、不跳讲；
- 某日任务失败则不推送，次日重试同一讲；29 讲发完后任务可删除；
- 收尾事项（AGENTS.md 补栏目章节、bazi 工具页加「系统学习」入口）在第 29 讲发布后进行。

### 7.2 每讲生产 7 步（定时任务按此执行，人工发布时同样适用）

1. 按大纲「要点」起草中文（遵循第 6 节模板与第 5 节术语表）。
2. 命例/干支示例逐一经 lunar-javascript 复算核验（临时脚本放 `tmp/` 不入库；示例日期确定后写进核验记录）。
3. 自查：红线（无「AI」字样）、中性表述、内链齐全。
4. 英文版逐段对应（术语表口径，新术语先补表）。
5. `ziping.ts` 注册条目（slug/stage/no/meta/publishedAt）。
6. 更新本文档 4.1 总表状态列（未写 → ✅）。
7. `npm test` + `npm run typecheck`，提交（提交说明附示例核验记录）。

## 8. 质量护栏与验收清单

**护栏**（写作中随时对照）：

- 数据核验：示例四柱/大运一律复算，不得凭记忆手排；引古籍原文核对通行本，异文注明。
- 术语一致：以第 5 节表为唯一口径。
- 文案红线：可见文本不出现「AI」字样；不宣称内容为人工撰写。
- 断语边界：**不作生死、疾病、灾祸的具体断语**，相关话题只讲传统意象并建议咨询专业人士；六亲内容一律中性表述。
- 免责：每讲一句话轻量版；第 1 讲放完整版。
- 学派标注：格局/旺衰/调候冲突处双列并注明出处（《子平真诠》《滴天髓》《穷通宝鉴》）。
- 双语对称：逐段对应，禁止单语加段。

**验收清单**（每批提交前）：

- [ ] 双语齐全、模板 section 齐全（可省略项除外）
- [ ] 命例核验记录已附
- [ ] 4.1 总表状态列与实际发布一致
- [ ] `npm test` + `npm run typecheck` 通过
- [ ] 归档页排序与上一讲/下一讲正确（第 1 批含自动化测试覆盖）

## 9. 已知取舍

- 无进度跟踪/测验/账号体系；未来如做，走纯前端 localStorage，不动架构。
- 不做逐讲封面；`cover?` 字段机制保留，与 daily 同款，暂不启用。
- 排盘口径唯一：与本站排盘工具（lunar-javascript）一致；早晚子时取 0 点早子时，他说仅注明。
- 大运「干支并管」为口径，「干支各管五年」他说注明不采。
- 神煞只收常用八个，不建全库。
- 格局与旺衰两框架并存：以《子平真诠》为纲、《滴天髓》为辅，不强行调和，冲突处双列。
- 调候不逐月背表，教查表思路；逐月调候全表属二期可选。
- slug 无日期无序号：常青 URL，顺序由 entry 字段控制，重排仅改字段不动 URL。
- 不做子平学术源流考据长文，导论一笔带过。

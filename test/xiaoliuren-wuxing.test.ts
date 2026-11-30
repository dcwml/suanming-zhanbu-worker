import { describe, expect, it } from "vitest";
import { PALACES } from "../src/xiaoliuren/types";
import { deriveFortune, type FortuneVerdict } from "../src/xiaoliuren/wuxing";

/** 经典五行规则（独立于实现的对照表，作全组合测试的参照） */
const GENERATES: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const OVERCOMES: Record<string, string> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

describe("xiaoliuren deriveFortune", () => {
  it("月生落（环境生身）判大福，无化解", () => {
    const v = deriveFortune("大安", "速喜"); // 木生火
    expect(v.relation).toBe("月生落");
    expect(v.grade).toBe("大福");
    expect(v.gradeEn).toBe("Great Fortune");
    expect(v.remedy).toBeNull();
    expect(v.verdictZh).toContain("大福");
    expect(v.verdictEn.length).toBeGreaterThan(0);
  });

  it("落克月（我克外境）判小福，无化解", () => {
    const v = deriveFortune("空亡", "大安"); // 木克土，落宫克月宫
    expect(v.relation).toBe("落克月");
    expect(v.grade).toBe("小福");
    expect(v.remedy).toBeNull();
  });

  it("月克落（环境克身）判大祸，通关化解取中间五行", () => {
    const v = deriveFortune("赤口", "大安"); // 金克木
    expect(v.relation).toBe("月克落");
    expect(v.grade).toBe("大祸");
    expect(v.remedy?.mode).toBe("通关");
    expect(v.remedy?.element).toBe("水"); // 金生水、水生木
    expect(v.remedy?.sentenceZh).toContain("金克木");
    expect(v.remedy?.sentenceZh).toContain("以水通关");
    expect(v.remedy?.sentenceZh).toContain("北方");
    expect(v.remedy?.sentenceEn).toContain("Water");
    expect(v.remedy?.sentenceEn).toContain("north");
  });

  it("落生月（我生外境）判小祸，补益化解取生身之五行", () => {
    const v = deriveFortune("速喜", "大安"); // 木生火
    expect(v.relation).toBe("落生月");
    expect(v.grade).toBe("小祸");
    expect(v.remedy?.mode).toBe("补益");
    expect(v.remedy?.element).toBe("水"); // 水生木补身
    expect(v.remedy?.sentenceZh).toContain("木生火");
    expect(v.remedy?.sentenceZh).toContain("以水补身");
    expect(v.remedy?.sentenceZh).toContain("北方");
    expect(v.remedy?.sentenceEn).toContain("Water");
    expect(v.remedy?.sentenceEn).toContain("reinforce");
  });

  it("两宫比和判中平，无化解", () => {
    const v = deriveFortune("留连", "小吉"); // 同属水
    expect(v.relation).toBe("比和");
    expect(v.grade).toBe("中");
    expect(v.remedy).toBeNull();
  });

  it("五行通关对照：五组相克各归其通关之五行", () => {
    const cases: Array<[string, string, string]> = [
      ["赤口", "大安", "水"], // 金克木，水通关
      ["大安", "空亡", "火"], // 木克土，火通关
      ["空亡", "留连", "金"], // 土克水，金通关
      ["留连", "速喜", "木"], // 水克火，木通关
      ["速喜", "赤口", "土"], // 火克金，土通关
    ];
    for (const [month, result, bridge] of cases) {
      const v = deriveFortune(month as never, result as never);
      expect(v.grade, `${month}→${result}`).toBe("大祸");
      expect(v.remedy?.element, `${month}→${result}`).toBe(bridge);
    }
  });

  it("全部 36 组宫位组合与经典五行规则一致", () => {
    for (const m of PALACES) {
      for (const r of PALACES) {
        const v = deriveFortune(m.name, r.name);
        const me = m.element;
        const re = r.element;
        expect(v.monthElement, `${m.name}→${r.name}`).toBe(me);
        expect(v.resultElement, `${m.name}→${r.name}`).toBe(re);
        expect(v.verdictZh.length, `${m.name}→${r.name}`).toBeGreaterThan(0);
        expect(v.verdictEn.length, `${m.name}→${r.name}`).toBeGreaterThan(0);

        let expected: FortuneVerdict["relation"];
        if (me === re) expected = "比和";
        else if (GENERATES[me] === re) expected = "月生落";
        else if (GENERATES[re] === me) expected = "落生月";
        else if (OVERCOMES[me] === re) expected = "月克落";
        else expected = "落克月";
        expect(v.relation, `${m.name}→${r.name}`).toBe(expected);

        if (v.relation === "月生落") {
          expect(v.grade).toBe("大福");
          expect(v.remedy).toBeNull();
        } else if (v.relation === "落克月") {
          expect(v.grade).toBe("小福");
          expect(v.remedy).toBeNull();
        } else if (v.relation === "比和") {
          expect(v.grade).toBe("中");
          expect(v.remedy).toBeNull();
        } else if (v.relation === "月克落") {
          expect(v.grade).toBe("大祸");
          expect(v.remedy?.mode).toBe("通关");
          expect(GENERATES[me]).toBe(v.remedy!.element); // 月生通关
          expect(GENERATES[v.remedy!.element]).toBe(re); // 通关生落
        } else {
          expect(v.grade).toBe("小祸");
          expect(v.remedy?.mode).toBe("补益");
          expect(GENERATES[v.remedy!.element]).toBe(re); // 补益生落宫
        }
      }
    }
  });
});

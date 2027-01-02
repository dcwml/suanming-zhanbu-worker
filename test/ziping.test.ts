import { describe, expect, it } from "vitest";
import {
  ZIPING_ARCHIVE_META,
  ZIPING_LESSONS,
  findZipingLesson,
  zipingArchive,
  zipingNeighbors,
} from "../src/pages/ziping";

describe("ziping archive module", () => {
  it("registers lesson 1 (introduction) in both languages", () => {
    const lesson = findZipingLesson("introduction");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(1);
    expect(lesson!.stage).toBe(1);
    expect(lesson!.publishedAt).toBe("2026-12-15");
    expect(lesson!.meta.zh.title).toContain("什么是子平学");
    expect(lesson!.meta.en.title).toContain("What Is Ziping");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("<h1>");
    expect(lesson!.content.en).toContain("<h1>");
  });

  it("registers lesson 2 (yin-yang-wuxing) in both languages", () => {
    const lesson = findZipingLesson("yin-yang-wuxing");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(2);
    expect(lesson!.stage).toBe(1);
    expect(lesson!.publishedAt).toBe("2026-12-16");
    expect(lesson!.meta.zh.title).toContain("阴阳与五行");
    expect(lesson!.meta.en.title).toContain("Yin, Yang and the Five Elements");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("<h1>");
    expect(lesson!.content.en).toContain("<h1>");
  });

  it("registers lesson 3 (tian-gan) in both languages", () => {
    const lesson = findZipingLesson("tian-gan");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(3);
    expect(lesson!.stage).toBe(1);
    expect(lesson!.publishedAt).toBe("2026-12-17");
    expect(lesson!.meta.zh.title).toContain("天干");
    expect(lesson!.meta.en.title).toContain("Ten Heavenly Stems");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("<h1>");
    expect(lesson!.content.en).toContain("<h1>");
  });

  it("registers lesson 4 (di-zhi-1) in both languages", () => {
    const lesson = findZipingLesson("di-zhi-1");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(4);
    expect(lesson!.stage).toBe(1);
    expect(lesson!.publishedAt).toBe("2026-12-18");
    expect(lesson!.meta.zh.title).toContain("地支");
    expect(lesson!.meta.en.title).toContain("Earthly Branches I");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("<h1>");
    expect(lesson!.content.en).toContain("<h1>");
  });

  it("registers lesson 5 (di-zhi-2) in both languages", () => {
    const lesson = findZipingLesson("di-zhi-2");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(5);
    expect(lesson!.stage).toBe(1);
    expect(lesson!.publishedAt).toBe("2026-12-19");
    expect(lesson!.meta.zh.title).toContain("地支");
    expect(lesson!.meta.en.title).toContain("Earthly Branches II");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 6 (nian-zhu-yue-zhu) in both languages", () => {
    const lesson = findZipingLesson("nian-zhu-yue-zhu");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(6);
    expect(lesson!.stage).toBe(2);
    expect(lesson!.publishedAt).toBe("2026-12-20");
    expect(lesson!.meta.zh.title).toContain("年柱与月柱");
    expect(lesson!.meta.en.title).toContain("Year and Month Pillars");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 7 (ri-zhu-shi-zhu) in both languages", () => {
    const lesson = findZipingLesson("ri-zhu-shi-zhu");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(7);
    expect(lesson!.stage).toBe(2);
    expect(lesson!.publishedAt).toBe("2026-12-21");
    expect(lesson!.meta.zh.title).toContain("日柱与时柱");
    expect(lesson!.meta.en.title).toContain("Day and Hour Pillars");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 8 (da-yun-liu-nian) in both languages", () => {
    const lesson = findZipingLesson("da-yun-liu-nian");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(8);
    expect(lesson!.stage).toBe(2);
    expect(lesson!.publishedAt).toBe("2026-12-22");
    expect(lesson!.meta.zh.title).toContain("大运与流年");
    expect(lesson!.meta.en.title).toContain("Luck Pillars");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 9 (pai-pan) in both languages", () => {
    const lesson = findZipingLesson("pai-pan");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(9);
    expect(lesson!.stage).toBe(2);
    expect(lesson!.publishedAt).toBe("2026-12-23");
    expect(lesson!.meta.zh.title).toContain("排盘实践");
    expect(lesson!.meta.en.title).toContain("Hands-on: Reading a Full Chart");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 10 (shi-shen-zonglun) in both languages", () => {
    const lesson = findZipingLesson("shi-shen-zonglun");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(10);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-24");
    expect(lesson!.meta.zh.title).toContain("十神总论");
    expect(lesson!.meta.en.title).toContain("The Ten Gods: Overview");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("lunar-javascript");
  });

  it("registers lesson 11 (zheng-guan-qi-sha) in both languages", () => {
    const lesson = findZipingLesson("zheng-guan-qi-sha");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(11);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-25");
    expect(lesson!.meta.zh.title).toContain("正官与七杀");
    expect(lesson!.meta.en.title).toContain("Direct Officer and Seven Killings");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 12 (yin-xing) in both languages", () => {
    const lesson = findZipingLesson("yin-xing");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(12);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-26");
    expect(lesson!.meta.zh.title).toContain("印星");
    expect(lesson!.meta.en.title).toContain("Resource Stars");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("lunar-javascript");
  });

  it("registers lesson 13 (bi-jian-jie-cai) in both languages", () => {
    const lesson = findZipingLesson("bi-jian-jie-cai");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(13);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-27");
    expect(lesson!.meta.zh.title).toContain("比肩与劫财");
    expect(lesson!.meta.en.title).toContain("Peer and Rob Wealth");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("lunar-javascript");
  });

  it("registers lesson 14 (shi-shen-shang-guan) in both languages", () => {
    const lesson = findZipingLesson("shi-shen-shang-guan");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(14);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-28");
    expect(lesson!.meta.zh.title).toContain("食神与伤官");
    expect(lesson!.meta.en.title).toContain("Eating God and Hurting Officer");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("lunar-javascript");
  });

  it("registers lesson 15 (cai-xing-zuhe) in both languages", () => {
    const lesson = findZipingLesson("cai-xing-zuhe");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(15);
    expect(lesson!.stage).toBe(3);
    expect(lesson!.publishedAt).toBe("2026-12-29");
    expect(lesson!.meta.zh.title).toContain("财星与十神组合");
    expect(lesson!.meta.en.title).toContain("Wealth Stars and Ten-God Combinations");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("lunar-javascript");
  });

  it("registers lesson 16 (yueling-geju) in both languages", () => {
    const lesson = findZipingLesson("yueling-geju");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(16);
    expect(lesson!.stage).toBe(4);
    expect(lesson!.publishedAt).toBe("2026-12-30");
    expect(lesson!.meta.zh.title).toContain("月令与格局总论");
    expect(lesson!.meta.en.title).toContain("The Month Branch and Structures");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript 复算核验");
    expect(lesson!.content.en).toContain("verified by recalculation with lunar-javascript");
  });

  it("registers lesson 17 (geju-shang) in both languages", () => {
    const lesson = findZipingLesson("geju-shang");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(17);
    expect(lesson!.stage).toBe(4);
    expect(lesson!.publishedAt).toBe("2027-01-01");
    expect(lesson!.meta.zh.title).toContain("格局详解（上）");
    expect(lesson!.meta.en.title).toContain("Structures I");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("verified");
  });

  it("registers lesson 18 (geju-xia) in both languages", () => {
    const lesson = findZipingLesson("geju-xia");
    expect(lesson).toBeDefined();
    expect(lesson!.no).toBe(18);
    expect(lesson!.stage).toBe(4);
    expect(lesson!.publishedAt).toBe("2027-01-02");
    expect(lesson!.meta.zh.title).toContain("格局详解（下）");
    expect(lesson!.meta.en.title).toContain("Structures II");
    for (const section of [
      "ziping-goals",
      "ziping-body",
      "ziping-example",
      "ziping-practice",
      "ziping-recap",
      "ziping-disclaimer",
    ]) {
      expect(lesson!.content.zh).toContain(`class="${section}"`);
      expect(lesson!.content.en).toContain(`class="${section}"`);
    }
    expect(lesson!.content.zh).toContain("lunar-javascript");
    expect(lesson!.content.en).toContain("verified");
  });

  it("keeps lessons ordered by course number with unique slugs starting at 1", () => {
    const nos = ZIPING_LESSONS.map((l) => l.no);
    expect([...nos].sort((a, b) => a - b)).toEqual(nos);
    expect(nos[0]).toBe(1);
    expect(new Set(ZIPING_LESSONS.map((l) => l.slug)).size).toBe(ZIPING_LESSONS.length);
  });

  it("finds lessons by slug and misses unknown slugs", () => {
    expect(findZipingLesson("introduction")?.slug).toBe("introduction");
    expect(findZipingLesson("nope")).toBeUndefined();
  });

  it("returns course-order archive items and archive meta for nav and footer", () => {
    const items = zipingArchive();
    expect(items.length).toBe(ZIPING_LESSONS.length);
    expect(items[0].no).toBe(1);
    expect(items[0].title.zh).toContain("什么是子平学");
    expect(items[0].title.en).toContain("What Is Ziping");
    expect(ZIPING_ARCHIVE_META.slug).toBe("ziping");
    expect(ZIPING_ARCHIVE_META.title.zh).toBe("子平学堂");
    expect(ZIPING_ARCHIVE_META.title.en).toBe("Ziping Academy");
  });

  it("gives the first lesson no previous and the last lesson no next", () => {
    const first = zipingNeighbors(ZIPING_LESSONS[0].slug);
    expect(first.prev).toBeUndefined();
    const last = zipingNeighbors(ZIPING_LESSONS[ZIPING_LESSONS.length - 1].slug);
    expect(last.next).toBeUndefined();
  });

  it("keeps the copy red line: no AI mention in lesson content", () => {
    for (const lesson of ZIPING_LESSONS) {
      expect(lesson.content.zh).not.toContain("AI");
      expect(lesson.content.en).not.toContain("AI");
    }
  });
});

import { describe, expect, it } from "vitest";
import { SITE_ORIGIN } from "../src/config/site";
import { buildRobotsTxt, buildSitemapXml } from "../src/seo/sitemap";

describe("buildSitemapXml", () => {
  const xml = buildSitemapXml();

  it("declares sitemap and xhtml namespaces", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
  });

  it("lists every page in both languages", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/bazi/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/bazi/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/divination/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/divination/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/hehun/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/hehun/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/mingli/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/mingli/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/daily/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/daily/</loc>`);
  });

  it("adds xhtml:link alternates per url", () => {
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/"/>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/"/>`);
  });

  it("does not list the 404 page", () => {
    expect(xml).not.toContain("404");
  });

  it("does not list pages marked excludeFromSitemap", () => {
    expect(xml).not.toContain("/stats/");
  });

  it("includes daily posts with bilingual alternates", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/daily/2026-08-03/</loc>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/daily/2026-08-03/"/>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/daily/2026-08-03/"/>`);
  });

  it("includes weekly archive and posts with bilingual alternates", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/weekly/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/weekly/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/weekly/2026-08-17/</loc>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/weekly/2026-08-17/"/>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/weekly/2026-08-17/"/>`);
  });

  it("includes monthly archive and posts with bilingual alternates", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/monthly/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/monthly/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/monthly/2026-08/</loc>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/monthly/2026-08/"/>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/monthly/2026-08/"/>`);
  });

  it("includes tuiyan archive and posts with bilingual alternates", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/tuiyan/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/tuiyan/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/tuiyan/2026-08-13/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/tuiyan/2026-08-13/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/tuiyan/2026-09-11/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/tuiyan/2026-09-11/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/tuiyan/2026-10-10/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/tuiyan/2026-10-10/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/tuiyan/2026-11-09/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/tuiyan/2026-11-09/</loc>`);
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/tuiyan/2026-08-13/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/tuiyan/2026-08-13/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/tuiyan/2026-09-11/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/tuiyan/2026-09-11/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/tuiyan/2026-10-10/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/tuiyan/2026-10-10/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/tuiyan/2026-11-09/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/tuiyan/2026-11-09/"/>`,
    );
  });

  it("includes ziping archive and lessons with bilingual alternates", () => {
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/ziping/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/ziping/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/zh/ziping/introduction/</loc>`);
    expect(xml).toContain(`<loc>${SITE_ORIGIN}/en/ziping/introduction/</loc>`);
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE_ORIGIN}/zh/ziping/introduction/"/>`,
    );
    expect(xml).toContain(
      `<xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/ziping/introduction/"/>`,
    );
  });
});

describe("buildRobotsTxt", () => {
  it("allows crawling, blocks /api/ and points to sitemap", () => {
    const txt = buildRobotsTxt();
    expect(txt).toContain("User-agent: *");
    expect(txt).toContain("Disallow: /api/");
    expect(txt).toContain(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`);
  });
});

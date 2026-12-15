import {
  HTML_LANG,
  SITE_NAME,
  SITE_NAME_EN,
  coverThumbPath,
  coverUrl,
  pagePath,
  type Lang,
} from "../config/site";
import { escapeHtml } from "../seo/meta";
import type { PageEntry } from "../pages/registry";
import { NOT_FOUND_CONTENT } from "../pages/registry";
import type { DailyArchiveItem, DailyPost } from "../pages/daily";
import { DAILY_ARCHIVE_META } from "../pages/daily";
import type { WeeklyArchiveItem, WeeklyPost } from "../pages/weekly";
import { WEEKLY_ARCHIVE_META } from "../pages/weekly";
import type { MonthlyArchiveItem, MonthlyPost } from "../pages/monthly";
import { MONTHLY_ARCHIVE_META } from "../pages/monthly";
import type { TuiyanArchiveItem, TuiyanPost } from "../pages/tuiyan";
import { TUIYAN_ARCHIVE_META } from "../pages/tuiyan";
import type { ZipingArchiveItem, ZipingLesson } from "../pages/ziping";
import { ZIPING_ARCHIVE_META, zipingNeighbors } from "../pages/ziping";
import {
  buildDailyArchiveHead,
  buildDailyPostHead,
  buildHead,
  buildMonthlyArchiveHead,
  buildMonthlyPostHead,
  buildPlainHead,
  buildTuiyanArchiveHead,
  buildTuiyanPostHead,
  buildWeeklyArchiveHead,
  buildWeeklyPostHead,
  buildZipingArchiveHead,
  buildZipingPostHead,
} from "../seo/meta";
import { renderFooter } from "./footer";
import { renderNav } from "./nav";
import bodyStartSnippet from "./snippets/body-start.html";
import headSnippet from "./snippets/head.html";
import type { StatsData } from "../stats";

/** 全站静态片段（验证 meta/GTM 等第三方代码），仅信任仓库内受控内容，不经转义直接注入 */
const HEAD_SNIPPET = headSnippet.trim();
const BODY_START_SNIPPET = bodyStartSnippet.trim();

/** 哨兵 slug：仅用于让导航不高亮任何真实页面；双下划线命名与真实 slug 命名空间不相交 */
const SENTINEL_NOTFOUND = "__notfound__";
const SENTINEL_ERROR = "__error__";

function layout(lang: Lang, head: string, nav: string, main: string): string {
  return `<!DOCTYPE html>
<html lang="${HTML_LANG[lang]}">
  <head>
    ${head}
    ${HEAD_SNIPPET}
    <link rel="stylesheet" href="/assets/style.css">
  </head>
  <body>
    ${BODY_START_SNIPPET}
    <header class="site-header">
      ${nav}
    </header>
    <main>
${main}
    </main>
    ${renderFooter(lang)}
  </body>
</html>
`;
}

export function renderPage(page: PageEntry, lang: Lang): string {
  return layout(lang, buildHead(page, lang), renderNav(lang, page.slug), page.content[lang]);
}

/** 统计页面专用：渲染概览卡片与 API 接口调用明细表格 */
export function renderStatsPage(page: PageEntry, lang: Lang, stats: StatsData | null): string {
  const isZh = lang === "zh";
  const fmt = (n: number) => n.toLocaleString("en-US");

  const s = stats ?? {
    total: { homepage_pv: 0, bazi_usage: 0, liuyao_usage: 0 },
    today: { homepage_pv: 0, bazi_usage: 0, liuyao_usage: 0 },
    api_calls: [],
  };

  const labels = isZh
    ? {
        overviewTitle: "数据概览",
        pvTotal: "全站总访问",
        pvToday: "今日访问",
        baziTotal: "八字排盘",
        liuyaoTotal: "六爻起卦",
        apiTitle: "接口调用明细",
        apiColPath: "接口路径",
        apiColToday: "今日调用",
        apiColTotal: "累计调用",
        emptyApi: "暂无接口调用记录",
      }
    : {
        overviewTitle: "Overview",
        pvTotal: "Total Site Visits",
        pvToday: "Today's Visits",
        baziTotal: "BaZi Chart",
        liuyaoTotal: "I Ching Casting",
        apiTitle: "API Endpoints Breakdown",
        apiColPath: "API Endpoint",
        apiColToday: "Today",
        apiColTotal: "Total Calls",
        emptyApi: "No API call records yet",
      };

  const cardsHtml = `
    <section class="stats-section">
      <h2 class="stats-section-title">${labels.overviewTitle}</h2>
      <div class="stats-grid">
        <div class="stats-card">
          <div class="stats-card-val">${fmt(s.total.homepage_pv)}</div>
          <div class="stats-card-lbl">${labels.pvTotal}</div>
        </div>
        <div class="stats-card">
          <div class="stats-card-val">${fmt(s.today.homepage_pv)}</div>
          <div class="stats-card-lbl">${labels.pvToday}</div>
        </div>
        <div class="stats-card">
          <div class="stats-card-val">${fmt(s.total.bazi_usage)}</div>
          <div class="stats-card-lbl">${labels.baziTotal}</div>
        </div>
        <div class="stats-card">
          <div class="stats-card-val">${fmt(s.total.liuyao_usage)}</div>
          <div class="stats-card-lbl">${labels.liuyaoTotal}</div>
        </div>
      </div>
    </section>
  `;

  let apiTableBody = "";
  if (s.api_calls.length === 0) {
    apiTableBody = `<tr><td colspan="3" class="stats-table-empty">${labels.emptyApi}</td></tr>`;
  } else {
    apiTableBody = s.api_calls
      .map(
        (api) => `<tr>
          <td class="stats-table-path"><code>${escapeHtml(api.api_path)}</code></td>
          <td class="stats-table-num">${fmt(api.today_calls)}</td>
          <td class="stats-table-num stats-table-total">${fmt(api.total_calls)}</td>
        </tr>`,
      )
      .join("\n");
  }

  const tableHtml = `
    <section class="stats-section">
      <h2 class="stats-section-title">${labels.apiTitle}</h2>
      <div class="stats-table-wrapper">
        <table class="stats-table">
          <thead>
            <tr>
              <th>${labels.apiColPath}</th>
              <th>${labels.apiColToday}</th>
              <th>${labels.apiColTotal}</th>
            </tr>
          </thead>
          <tbody>
            ${apiTableBody}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const dashboardHtml = `<div class="stats-dashboard">${cardsHtml}${tableHtml}</div>`;
  const main = `${page.content[lang]}\n${dashboardHtml}`;

  return layout(lang, buildHead(page, lang), renderNav(lang, page.slug), main);
}

export function renderNotFound(lang: Lang): string {
  const title = lang === "zh" ? `页面未找到 - ${SITE_NAME}` : `Page Not Found - ${SITE_NAME_EN}`;
  return layout(lang, buildPlainHead(lang, title), renderNav(lang, SENTINEL_NOTFOUND, ""), NOT_FOUND_CONTENT[lang]);
}

export function renderError(lang: Lang): string {
  const title = lang === "zh" ? `服务器错误 - ${SITE_NAME}` : `Server Error - ${SITE_NAME_EN}`;
  const body =
    lang === "zh"
      ? "      <h1>服务器错误</h1>\n      <p>请稍后再试。</p>"
      : "      <h1>Server Error</h1>\n      <p>Please try again later.</p>";
  return layout(lang, buildPlainHead(lang, title), renderNav(lang, SENTINEL_ERROR, ""), body);
}

/** 封面头图（单篇顶部；尺寸对应生图档位 1K 16:9） */
function postCoverHtml(cover: string, alt: string): string {
  const url = escapeHtml(coverUrl(cover));
  const altText = escapeHtml(alt);
  return `\n      <figure class="post-cover"><img src="${url}" alt="${altText}" width="1312" height="736" loading="eager" fetchpriority="high"></figure>`;
}

/** daily 单篇：导航高亮归档页（slug="daily"），语言切换指向同日期另一语言版 */
export function renderDailyPost(post: DailyPost, lang: Lang): string {
  const cover = post.cover ? postCoverHtml(post.cover, post.meta[lang].title) : "";
  const main = cover ? `${cover}\n${post.content[lang]}` : post.content[lang];
  return layout(
    lang,
    buildDailyPostHead(post, lang),
    renderNav(lang, "daily", `daily/${post.date}`),
    main,
  );
}

/** daily 归档页：按日期倒序列出文章链接（有封面的带缩略图） */
export function renderDailyArchive(items: DailyArchiveItem[], lang: Lang): string {
  const title = DAILY_ARCHIVE_META.title[lang];
  const links = items
    .map((item) => {
      const href = pagePath(lang, `daily/${item.date}`);
      const thumb = item.cover
        ? `\n        <a class="daily-archive-thumb" href="${href}" tabindex="-1" aria-hidden="true"><img src="${escapeHtml(coverUrl(coverThumbPath(item.cover)))}" alt="" width="320" height="180" loading="lazy"></a>`
        : "";
      return `      <article class="daily-archive-item${item.cover ? " has-cover" : ""}">${thumb}\n        <h2><a href="${href}">${item.title[lang]}</a></h2>\n      </article>`;
    })
    .join("\n");
  const main = `      <h1>${title}</h1>\n${links}`;
  return layout(lang, buildDailyArchiveHead(lang), renderNav(lang, "daily", "daily"), main);
}

/** weekly 单篇：导航高亮归档页（slug="weekly"），语言切换指向同周一另一语言版 */
export function renderWeeklyPost(post: WeeklyPost, lang: Lang): string {
  return layout(
    lang,
    buildWeeklyPostHead(post, lang),
    renderNav(lang, "weekly", `weekly/${post.monday}`),
    post.content[lang],
  );
}

/** weekly 归档页：按周一倒序列出文章链接 */
export function renderWeeklyArchive(items: WeeklyArchiveItem[], lang: Lang): string {
  const title = WEEKLY_ARCHIVE_META.title[lang];
  const links = items
    .map(
      (item) =>
        `      <article class="weekly-archive-item">\n        <h2><a href="${pagePath(lang, `weekly/${item.monday}`)}">${item.title[lang]}</a></h2>\n      </article>`,
    )
    .join("\n");
  const main = `      <h1>${title}</h1>\n${links}`;
  return layout(lang, buildWeeklyArchiveHead(lang), renderNav(lang, "weekly", "weekly"), main);
}

/** monthly 单篇：导航高亮归档页（slug="monthly"），语言切换指向同月份另一语言版 */
export function renderMonthlyPost(post: MonthlyPost, lang: Lang): string {
  return layout(
    lang,
    buildMonthlyPostHead(post, lang),
    renderNav(lang, "monthly", `monthly/${post.month}`),
    post.content[lang],
  );
}

/** monthly 归档页：按月份倒序列出文章链接 */
export function renderMonthlyArchive(items: MonthlyArchiveItem[], lang: Lang): string {
  const title = MONTHLY_ARCHIVE_META.title[lang];
  const links = items
    .map(
      (item) =>
        `      <article class="monthly-archive-item">\n        <h2><a href="${pagePath(lang, `monthly/${item.month}`)}">${item.title[lang]}</a></h2>\n      </article>`,
    )
    .join("\n");
  const main = `      <h1>${title}</h1>\n${links}`;
  return layout(lang, buildMonthlyArchiveHead(lang), renderNav(lang, "monthly", "monthly"), main);
}

/** tuiyan 单篇：导航高亮归档页（slug="tuiyan"），语言切换指向同篇另一语言版 */
export function renderTuiyanPost(post: TuiyanPost, lang: Lang): string {
  return layout(
    lang,
    buildTuiyanPostHead(post, lang),
    renderNav(lang, "tuiyan", `tuiyan/${post.firstDay}`),
    post.content[lang],
  );
}

/** tuiyan 归档页：按农历月首日倒序列出文章链接 */
export function renderTuiyanArchive(items: TuiyanArchiveItem[], lang: Lang): string {
  const title = TUIYAN_ARCHIVE_META.title[lang];
  const links = items
    .map(
      (item) =>
        `      <article class="tuiyan-archive-item">\n        <h2><a href="${pagePath(lang, `tuiyan/${item.firstDay}`)}">${item.title[lang]}</a></h2>\n      </article>`,
    )
    .join("\n");
  const main = `      <h1>${title}</h1>\n${links}`;
  return layout(lang, buildTuiyanArchiveHead(lang), renderNav(lang, "tuiyan", "tuiyan"), main);
}

/** ziping 单篇：导航高亮归档页（slug="ziping"），语言切换指向同篇另一语言版；正文后附上一讲/下一讲翻页 */
export function renderZipingPost(lesson: ZipingLesson, lang: Lang): string {
  const pager = zipingPagerHtml(lesson, lang);
  const main = pager ? `${lesson.content[lang]}\n${pager}` : lesson.content[lang];
  return layout(
    lang,
    buildZipingPostHead(lesson, lang),
    renderNav(lang, "ziping", `ziping/${lesson.slug}`),
    main,
  );
}

/** ziping 单篇翻页：按课程序号相邻，首讲无上一讲、末讲无下一讲 */
function zipingPagerHtml(lesson: ZipingLesson, lang: Lang): string {
  const { prev, next } = zipingNeighbors(lesson.slug);
  const links: string[] = [];
  if (prev) {
    const text =
      lang === "zh"
        ? `← 上一讲 · 第 ${prev.no} 讲 · ${escapeHtml(prev.meta[lang].title)}`
        : `← Previous · Lesson ${prev.no}: ${escapeHtml(prev.meta[lang].title)}`;
    links.push(
      `<a class="ziping-pager-prev" href="${pagePath(lang, `ziping/${prev.slug}`)}" rel="prev">${text}</a>`,
    );
  }
  if (next) {
    const text =
      lang === "zh"
        ? `下一讲 · 第 ${next.no} 讲 · ${escapeHtml(next.meta[lang].title)} →`
        : `Next · Lesson ${next.no}: ${escapeHtml(next.meta[lang].title)} →`;
    links.push(
      `<a class="ziping-pager-next" href="${pagePath(lang, `ziping/${next.slug}`)}" rel="next">${text}</a>`,
    );
  }
  if (links.length === 0) return "";
  const aria = lang === "zh" ? "子平学堂课程翻页" : "Ziping Academy pager";
  return `      <nav class="ziping-pager" aria-label="${aria}">\n        ${links.join("\n        ")}\n      </nav>`;
}

/** ziping 归档页：按课程序号正序列出各讲（与日期倒序栏目相反，课程按学习顺序排列） */
export function renderZipingArchive(items: ZipingArchiveItem[], lang: Lang): string {
  const title = ZIPING_ARCHIVE_META.title[lang];
  const lede =
    lang === "zh"
      ? "从阴阳五行到格局用神：六阶二十九讲，每天一讲，从零学会子平论命。"
      : "From yin-yang and the five elements to structures and the useful god — six stages, twenty-nine lessons, one a day.";
  const links = items
    .map((item) => {
      const prefix = lang === "zh" ? `第 ${item.no} 讲 · ` : `Lesson ${item.no}: `;
      return `      <article class="ziping-archive-item">\n        <h2><a href="${pagePath(lang, `ziping/${item.slug}`)}">${prefix}${escapeHtml(item.title[lang])}</a></h2>\n      </article>`;
    })
    .join("\n");
  const main = `      <h1>${escapeHtml(title)}</h1>\n      <p class="ziping-archive-lede">${escapeHtml(lede)}</p>\n${links}`;
  return layout(lang, buildZipingArchiveHead(lang), renderNav(lang, "ziping", "ziping"), main);
}

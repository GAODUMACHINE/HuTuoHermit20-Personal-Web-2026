import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const siteUrl = "https://hutuohermit20.top";
const email = "hutuohermit20@outlook.com";

const groups = [
  {
    label: "科学工程",
    items: [
      ["frontier.html", "学术前沿"],
      ["research-daily.html", "研究日常"],
      ["opensource.html", "开源大赏"]
    ]
  },
  {
    label: "自我提升",
    items: [
      ["journeys.html", "极客之旅"],
      ["knowledge.html", "技术攻略"]
    ]
  },
  {
    label: "我的世界",
    items: [
      ["essays.html", "隐士文集"],
      ["constitution.html", "隐士宪法"],
      ["achievements.html", "隐士成就"]
    ]
  }
];

const pages = [
  {
    file: "frontier.html",
    title: "学术前沿",
    description: "按 arXiv cs.xx 分区查看当日新论文。",
    scene: "milky-way",
    sceneAlt: "高山湖泊上空的银河与雪山剪影",
    kind: "frontier",
    scripts: ["assets/frontier.js"]
  },
  {
    file: "research-daily.html",
    title: "研究日常",
    description: "滹沱小居的研究日常记录。",
    scene: "canyon",
    sceneAlt: "峡谷中的弯曲河流与岩壁",
    board: "research-daily"
  },
  {
    file: "opensource.html",
    title: "开源大赏",
    description: "由版主维护的非排名开源项目榜单。",
    scene: "golden-mountain",
    sceneAlt: "金色晨光下的山脊与针叶林",
    board: "opensource"
  },
  {
    file: "journeys.html",
    title: "极客之旅",
    description: "版主公开的学习路线与收藏。",
    scene: "star-trails",
    sceneAlt: "冬夜雪山与星轨",
    board: "journeys"
  },
  {
    file: "knowledge.html",
    title: "技术攻略",
    description: "版主维护的技术攻略社区。",
    scene: "forest-rays",
    sceneAlt: "秋日针叶林里的光束",
    board: "tech-guides"
  },
  {
    file: "essays.html",
    title: "隐士文集",
    description: "版主原创文学作品。",
    scene: "cabin",
    sceneAlt: "湖畔林间的木屋与暖光",
    board: "essays"
  },
  {
    file: "constitution.html",
    title: "隐士宪法",
    description: "按版本更新的个人隐士宪法。",
    scene: "rocky-peak",
    sceneAlt: "冷灰色岩峰与碎石坡",
    board: "constitution"
  },
  {
    file: "achievements.html",
    title: "隐士成就",
    description: "以项目为单位记录的个人成就。",
    scene: "lake-frame",
    sceneAlt: "树影之间的绿色湖泊",
    board: "achievements"
  },
  {
    file: "article.html",
    title: "文章",
    description: "滹沱小居内容详情。",
    scene: "forest-rays",
    sceneAlt: "秋日针叶林里的光束",
    kind: "article",
    scripts: ["assets/content.js"]
  },
  {
    file: "privacy.html",
    title: "隐私说明",
    description: "滹沱小居的数据与隐私说明。",
    scene: "black-sand",
    sceneAlt: "黑沙滩与远处山脉",
    kind: "privacy"
  },
  {
    file: "404.html",
    title: "这里没有页面",
    description: "滹沱小居的 404 页面。",
    scene: "waves",
    sceneAlt: "深色海面上的白色浪花",
    kind: "not-found"
  }
];

const pageLabel = (file) =>
  groups.flatMap((group) => group.items).find(([href]) => href === file)?.[1] || "";

function navGroups(activeFile, variant = "desktop") {
  return groups
    .map((group) => {
      const active = group.items.some(([href]) => href === activeFile);
      const links = group.items
        .map(([href, label]) => {
          const current = href === activeFile ? ' aria-current="page"' : "";
          return `<a href="${href}"${current}>${label}</a>`;
        })
        .join("");
      if (variant === "mobile") {
        return `<p class="mobile-group-label">${group.label}</p>${links}`;
      }
      return `<details class="nav-more"${active ? ' data-active="true"' : ""}>
        <summary>${group.label}</summary>
        <div class="nav-more-panel">${links}</div>
      </details>`;
    })
    .join("");
}

function footerGroups(activeFile) {
  return groups
    .map((group) => {
      const links = group.items
        .map(([href, label]) => {
          const current = href === activeFile ? ' aria-current="page"' : "";
          return `<li><a href="${href}"${current}>${label}</a></li>`;
        })
        .join("");
      return `<section class="map-group">
        <h3>${group.label}</h3>
        <ul>${links}</ul>
      </section>`;
    })
    .join("");
}

function dialogs() {
  return `<dialog class="contact-dialog" data-contact-dialog aria-labelledby="contact-title">
    <div class="dialog-shell">
      <div class="dialog-head"><h2 id="contact-title">联系版主</h2><button class="dialog-close" type="button" data-contact-close aria-label="关闭">关闭</button></div>
      <p class="dialog-note">如您需要联系版主，请至邮：<a href="mailto:${email}">${email}</a></p>
    </div>
  </dialog>
  <dialog class="content-dialog" data-content-dialog aria-labelledby="content-dialog-title">
    <div class="dialog-shell">
      <div class="dialog-head"><h2 id="content-dialog-title" data-content-dialog-title></h2><button class="dialog-close" type="button" data-content-dialog-close aria-label="关闭">关闭</button></div>
      <div data-content-dialog-body></div>
    </div>
  </dialog>`;
}

function header(activeFile) {
  return `<a class="skip-link" href="#main">跳到主要内容</a>
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="wordmark" href="index.html" aria-label="HTH20 滹沱小居首页">
        <span class="wordmark-code">HTH20</span>
        <span class="wordmark-name">滹沱小居</span>
      </a>
      <nav class="desktop-nav" aria-label="主要导航">${navGroups(activeFile)}</nav>
      <div class="nav-tools">
        <button class="tool-button menu-button" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-nav">菜单</button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav" data-mobile-nav aria-label="移动端导航" hidden>
      <a href="index.html">首页</a>
      ${navGroups(activeFile, "mobile")}
    </nav>
  </header>`;
}

function footer(activeFile = "") {
  return `<footer class="site-footer">
    <div class="container site-map" id="sitemap">
      <div class="site-map-head">
        <span class="site-map-code">HTH20</span>
        <h2 class="site-map-title">网站地图</h2>
      </div>
      <div class="site-map-grid">${footerGroups(activeFile)}</div>
      <nav class="quick-links" aria-label="快捷链接">
        <a href="https://www.sxist.edu.cn/" target="_blank" rel="noopener noreferrer" aria-label="山西科技学院">
          <img class="sxist-emblem" src="assets/images/sxist-emblem.png" width="256" height="256" alt="">
        </a>
        <a href="https://github.com/HuTuoHermit20" target="_blank" rel="noopener noreferrer" aria-label="HuTuoHermit20 GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.17c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.2-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.75 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.75.8 1.2 1.83 1.2 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"></path></svg>
        </a>
        <button type="button" data-contact-open aria-label="联系版主">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h18v15H3v-15Zm1.8 2 7.2 5.1 7.2-5.1M4.8 17.7l5.1-6.1m9.3 6.1-5.1-6.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </button>
      </nav>
      <div class="footer-meta">
        <span>© 2026 滹沱小居</span>
      </div>
    </div>
  </footer>`;
}

function pageHead(page) {
  const suffix = page.file === "index.html" ? "" : "｜滹沱小居";
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#17646d">
    <meta name="description" content="${page.description}">
    <title>${page.title}${suffix}</title>
    <link rel="icon" href="assets/favicon.svg?v=20261206-h" type="image/svg+xml">
    <link rel="canonical" href="${siteUrl}/${page.file === "index.html" ? "" : page.file}">
    <link rel="preload" as="image" href="assets/scenes/${page.scene}.jpg" fetchpriority="high">
    <link rel="stylesheet" href="assets/fonts.css">
    <link rel="stylesheet" href="assets/scene3d.css">
    <link rel="stylesheet" href="assets/redesign.css">
    <script>document.documentElement.classList.add("js")</script>
  </head>`;
}

function atmosphere(page) {
  return `<div class="page-atmosphere">
    <canvas class="scene-canvas" data-scene3d="${page.scene}" role="img" aria-label="${page.sceneAlt}"></canvas>
  </div>`;
}

function scripts(extra = []) {
  const extraScripts = extra
    .map((src) => `\n  <script src="${src}" defer></script>`)
    .join("");
  return `<script src="assets/scene-loader.js" defer></script>
  <script src="assets/site.js" defer></script>${extraScripts}`;
}

function homePage() {
  const page = {
    file: "index.html",
    title: "滹沱小居 一位隐士的空间",
    description: "滹沱小居，一位隐士的空间。把学识深耕祖国的大地，做顺应时代的人民工程师。",
    scene: "volcano",
    sceneAlt: "晨光照耀的绿色山脊与山谷云雾"
  };
  return `${pageHead(page)}
  <body class="home-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main class="home-main" id="main">
      <section class="home-hero container">
        <h1 class="home-title">滹沱小居 一位隐士的空间</h1>
        <p class="home-creed">把学识深耕祖国的大地，<br>做顺应时代的人民工程师！</p>
      </section>
      <section class="home-timeline" id="timeline" aria-labelledby="timeline-title">
        <div class="container">
          <h2 class="home-timeline-title" id="timeline-title">潜龙勿用 · 十年修行 · 心潮澎湃</h2>
          <div data-content-board="timeline">
            <div class="construction">
              <p class="construction-zh">建设中</p>
              <p class="construction-en" lang="en">Under construction</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    ${footer(page.file)}
    ${dialogs()}
    ${scripts(["assets/content.js"])}
  </body>
</html>
`;
}

function boardPage(page) {
  return `${pageHead(page)}
  <body class="inner-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main id="main">
      <header class="container page-hero"><h1>${page.title}</h1></header>
      <section class="container page-content" aria-label="${page.title}">
        <div data-content-board="${page.board}">
          <div class="construction">
            <p class="construction-zh">建设中</p>
            <p class="construction-en" lang="en">Under construction</p>
          </div>
        </div>
      </section>
    </main>
    ${footer(page.file)}
    ${dialogs()}
    ${scripts(["assets/content.js", ...(page.scripts || [])])}
  </body>
</html>
`;
}

function frontierPage(page) {
  return `${pageHead(page)}
  <body class="inner-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main id="main">
      <header class="container page-hero">
        <h1>学术前沿</h1>
        <p class="page-lede">按 cs.xx 分区查看最近一次 arXiv 推送</p>
      </header>
      <section class="container page-content">
        <div data-arxiv-index>
          <div class="construction"><p class="construction-zh">建设中</p><p class="construction-en" lang="en">Under construction</p></div>
        </div>
        <div data-arxiv-daily hidden></div>
      </section>
    </main>
    ${footer(page.file)}
    ${dialogs()}
    ${scripts(page.scripts || [])}
  </body>
</html>
`;
}

function articlePage(page) {
  return `${pageHead(page)}
  <body class="inner-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main class="detail-main" id="main">
      <div data-content-detail>
        <header class="container detail-head">
          <h1 data-detail-title>文章</h1>
          <div data-detail-meta></div>
        </header>
        <div class="container detail-body" data-detail-body></div>
      </div>
    </main>
    ${footer(page.file)}
    ${dialogs()}
    ${scripts(page.scripts || [])}
  </body>
</html>
`;
}

function privacyPage(page) {
  return `${pageHead(page)}
  <body class="inner-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main id="main">
      <header class="container page-hero"><h1>隐私说明</h1></header>
      <section class="container page-content privacy-copy">
        <p>本站不含公开注册、评论提交或第三方分析脚本。服务器为保障访问安全会保留基础访问日志，日志中的 IP 信息不会在公开页面展示。</p>
        <p>栏目内容由版主随文章一并标注北京时间与省级 IP 属地；不会公开更精确的位置。邮件地址仅在访客主动点击 Outlook 链接时复制。</p>
        <p>如需更正或删除公开内容，请通过 <a class="text-link" href="mailto:${email}">${email}</a> 联系。</p>
      </section>
    </main>
    ${footer(page.file)}
    ${dialogs()}
    ${scripts()}
  </body>
</html>
`;
}

function notFoundPage(page) {
  return `${pageHead(page)}
  <body class="inner-page">
    ${atmosphere(page)}
    ${header(page.file)}
    <main id="main">
      <header class="container page-hero"><h1>这里没有页面</h1></header>
      <section class="container page-content">
        <p><a class="text-link" href="index.html">返回滹沱小居</a></p>
      </section>
    </main>
    ${footer()}
    ${dialogs()}
    ${scripts()}
  </body>
</html>
`;
}

for (const page of pages) {
  const html = page.kind === "frontier"
    ? frontierPage(page)
    : page.kind === "article"
      ? articlePage(page)
      : page.kind === "privacy"
        ? privacyPage(page)
        : page.kind === "not-found"
          ? notFoundPage(page)
          : boardPage(page);
  writeFileSync(resolve(process.cwd(), page.file), html, "utf8");
}

writeFileSync(resolve(process.cwd(), "index.html"), homePage(), "utf8");

const sitemapPages = [
  "index.html",
  "frontier.html",
  "research-daily.html",
  "opensource.html",
  "journeys.html",
  "knowledge.html",
  "essays.html",
  "constitution.html",
  "achievements.html",
  "privacy.html"
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages
  .map((file) => `  <url><loc>${siteUrl}/${file === "index.html" ? "" : file}</loc><lastmod>2026-12-06</lastmod></url>`)
  .join("\n")}
</urlset>
`;
writeFileSync(resolve(process.cwd(), "sitemap.xml"), sitemap, "utf8");

console.log(`built ${pages.length + 1} pages and sitemap`);

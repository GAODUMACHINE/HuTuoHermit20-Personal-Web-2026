import { accessSync, constants, existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";

const root = resolve(process.cwd());
const pages = readdirSync(root).filter((file) => extname(file) === ".html");
const required = [
  "assets/styles.css",
  "assets/site.js",
  "assets/cinematic.css",
  "assets/scene3d.css",
  "assets/scene3d.js",
  "assets/scene3d.bundle.js",
  "assets/scene-loader.js",
  "assets/content.js",
  "assets/frontier.js",
  "assets/redesign.css",
  "assets/fonts.css",
  "assets/fonts/noto-sans-sc-subset.woff2",
  "assets/fonts/noto-serif-sc-subset.woff2",
  "assets/fonts/OFL.txt",
  "assets/fonts/NOTICE.txt",
  "assets/vendor/three.module.js",
  "assets/vendor/three.core.js",
  "assets/scenes/volcano.jpg",
  "assets/scenes/milky-way.jpg",
  "assets/scenes/golden-mountain.jpg",
  "assets/scenes/canyon.jpg",
  "assets/scenes/cabin.jpg",
  "assets/scenes/dolphins.jpg",
  "assets/scenes/star-trails.jpg",
  "assets/scenes/rocky-peak.jpg",
  "assets/scenes/lake-frame.jpg",
  "assets/scenes/forest-rays.jpg",
  "assets/scenes/pier.jpg",
  "assets/scenes/fog-forest.jpg",
  "assets/scenes/black-sand.jpg",
  "assets/scenes/waves.jpg",
  "assets/images/sxist-emblem.png",
  "assets/data/content.json",
  "assets/data/arxiv-categories.json",
  "assets/favicon.svg",
  "robots.txt",
  "sitemap.xml"
];
const failures = [];

for (const file of required) {
  try {
    accessSync(resolve(root, file), constants.R_OK);
  } catch {
    failures.push(`missing ${file}`);
  }
}

for (const page of pages) {
  const pagePath = join(root, page);
  const html = readFileSync(pagePath, "utf8");
  if (!/<html lang="zh-CN">/.test(html)) failures.push(`${page}: missing zh-CN language`);
  if (!/<h1[\s>]/.test(html)) failures.push(`${page}: missing h1`);
  if (!/class="site-header"/.test(html)) failures.push(`${page}: missing site header`);
  if (!/class="site-footer"/.test(html)) failures.push(`${page}: missing site footer`);
  if (!/HTH20/.test(html) || !/网站地图/.test(html)) failures.push(`${page}: missing HTH20 site map`);
  if (page === "index.html") {
    if (!/滹沱小居 一位隐士的空间/.test(html)) failures.push(`${page}: missing home title`);
  }

  for (const match of html.matchAll(/<(?:a|link|script|img)[^>]+(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#|data:)/.test(target)) continue;
    const localTarget = decodeURIComponent(target.split(/[?#]/)[0]);
    if (!localTarget) continue;
    const targetPath = resolve(dirname(pagePath), localTarget);
    if (!existsSync(targetPath)) failures.push(`${page}: missing local target ${target}`);
  }

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(match[0])) failures.push(`${page}: image missing alt text`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`checked ${pages.length} pages: OK`);
}

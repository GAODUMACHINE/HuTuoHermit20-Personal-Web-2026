# 滹沱小居 · hutuohermit20.top

“滹沱小居——一位隐士的空间”多页静态网站。页面使用本地 Three.js 自然场景、思源宋体／黑体、响应式版式和公开内容 JSON。

## 栏目

- 科学工程：学术前沿、研究日常、开源大赏
- 自我提升：极客之旅、技术攻略
- 我的世界：隐士文集、隐士宪法、隐士成就
- 首页下滚：潜龙勿用 · 十年修行 · 心潮澎湃

个人栏目当前没有公开内容。页面只显示“建设中 / Under construction”，不生成示例文章、项目、履历或经历。

## 本地运行

需要 Node.js 20 或更高版本。项目没有第三方运行依赖。

```powershell
npm run build
npm run arxiv
npm run dev
```

打开 `http://localhost:4173`。

## 发布内容

公开内容保存在 `assets/data/content.json`。访客页面没有写入口；只有拥有仓库写入权限的版主可以编辑该文件并通过 GitHub 发布。

正式服务器同时提供可视化版主管理端：

```text
https://hutuohermit20.top/yahan6504/
```

管理端使用独立 `hutuo-admin.service` 运行，登录密码以 `scrypt` 加盐单向哈希保存在服务器，不写入仓库；会话使用 HttpOnly Cookie、CSRF 校验和登录限流。发布内容会同时更新服务端权威副本、公开 JSON 快照，并在 `/var/backups/hutuo-admin` 保留最近 60 次原子快照。文章阅读次数与阅读时长保存在服务器本地，不记录访客 IP、Cookie 或设备信息。

每条内容至少需要：

```json
{
  "id": "unique-id",
  "title": "标题",
  "summary": "摘要",
  "body": ["正文段落"],
  "publishedAt": "2026-12-06T10:00:00+08:00",
  "location": "山西省",
  "visibility": "public",
  "media": [],
  "tags": []
}
```

- `publishedAt` 必须包含时区；页面统一转换为北京时间显示。
- `location` 只记录省级公开属地。
- `visibility` 默认为公开；设为 `private` 的条目不会出现在公开页面。
- `media` 支持 `image` 和 `video`，视频需要提供 `src`，可选 `poster`。
- 学术前沿使用 arXiv 当日数据；其他栏目为空时严格只显示中英文“建设中”。
- 十年修行位于首页下方，不单独出现在导航或网站地图中。

修改内容后运行：

```powershell
npm run check
npm run build
```

## 校验

```powershell
npm run check
node <taste-skill-directory>/scripts/lint.mjs .
node <taste-skill-directory>/scripts/inspect.mjs http://localhost:4173/
```

## 技术结构

- `scripts/build-pages.mjs`：生成统一站点框架与 `sitemap.xml`。
- `assets/redesign.css`：新的信息架构、响应式栏目页和内容组件。
- `assets/content.js`：读取版主内容 JSON，渲染信息流、榜单、宪法、项目卡和藤蔓时间轴。
- `assets/frontier.js`：渲染 arXiv cs.xx 分区入口和分区当日推送页。
- `assets/data/arxiv.json`：最近一次 arXiv 元数据快照。
- `assets/data/content.json`：版主维护的全部个人栏目内容。
- `admin/`：版主登录、内容发布、媒体上传与密码修改服务。
- `assets/scenes/`：各栏目 50% 不透明度的首帧场景。
- `assets/fonts/`：本地 Noto Serif SC / Noto Sans SC 子集。
- `assets/images/sxist-emblem.png`：山西科技学院官网“学校标识”页校徽的网页尺寸版本，仅用于页脚外部链接。

## 部署

- 线上站点：`https://hutuohermit20.top/`
- 远端仓库：`https://github.com/GAODUMACHINE/HuTuoHermit20-Personal-Web-2026`
- Nginx 配置：`deploy/nginx-hutuohermit20.top.conf`
- 阿里云部署说明：`DEPLOY-ALIYUN.md`

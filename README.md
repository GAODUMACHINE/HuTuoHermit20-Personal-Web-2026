# 滹沱隐士 · hutuohermit20.top

个人知识站的静态优先首版。当前交付采用可交互的 WebGL 自然场景、思源宋体展示字、思源黑体正文、玻璃页脚与响应式栏目页，覆盖首页、科学之旅、工程宪法、知识专区、开源推荐、科研日常、学术前沿、隐士文集、心潮澎湃、快捷链接、关于、隐私说明与 404 页面。

所有个人资料、文章、学习路线、工程条款和快捷链接当前均为空。页面使用明确的空状态，不使用虚构内容填充。

## 本地运行

需要 Node.js 20 或更高版本。项目没有第三方运行依赖。

```powershell
npm run art
npm run arxiv
npm run dev
```

打开 `http://localhost:4173`。

## 校验

```powershell
npm run check
npm run audit
node <taste-skill-directory>/scripts/lint.mjs .
node <taste-skill-directory>/scripts/inspect.mjs http://localhost:4173/
```

## 当前边界

- 所有文章、学习条目、工程条款、近期记录和公开链接分组当前为空。
- 当前没有登录后台、数据库、访问统计、评论提交、B 站抓取或 Edge 插件。
- 16 组自然场景由本地 Three.js 渲染，不依赖视频或远程图片；场景首帧优先显示，Three.js 在浏览器空闲时加载。
- Noto Serif SC / Noto Sans SC 以本地 WOFF2 子集提供，字体加载完成前使用系统中文字体回退。
- “关于”页的联系方式尚未设置，因此没有生成虚构邮箱。
- 原始示意图由 `scripts/generate-art.mjs` 在本地生成，不冒充个人照片或真实作品。
- 学术前沿的论文元数据来自 arXiv Atom API；每日巡检汇总 `cs.AI` 与 `cs.RO`，不代表版主已逐篇评价。
- 开源推荐、科研日常、隐士文集与心潮澎湃当前为空，等待版主正式内容。

## 部署

- 阿里云域名解析、ECS、Nginx、HTTPS 与 GitHub Actions 步骤见 `DEPLOY-ALIYUN.md`。
- Nginx 配置见 `deploy/nginx-hutuohermit20.top.conf`。
- 远端仓库：`https://github.com/GAODUMACHINE/HuTuoHermit20-Personal-Web-2026`。
- arXiv 每日更新见 `.github/workflows/arxiv-monitor.yml`，默认北京时间约 09:17 执行，也可在 Actions 页面手动运行。

## 技术结构

- `*.html`：可直接部署的多页静态站点。
- `assets/styles.css`：基础 Tokens、亮暗主题、响应式布局与动效。
- `assets/cinematic.css`：栏目页的思源宋体展示字、深色玻璃界面和场景容器。
- `assets/scene3d.css`：3D 画布、主题色变量与文字对比层。
- `assets/scene3d.js`：16 套自然场景的低多边形 WebGL 渲染与指针视差。
- `assets/scene3d.bundle.js`：供线上加载的压缩单文件场景包。
- `assets/scenes/`：由本地 WebGL 场景导出的低体积首帧，用于慢网速与 WebGL 不可用时的即时背景。
- `assets/scene-loader.js`：首屏后按网络、内存与动效偏好决定是否加载交互式场景。
- `assets/fonts/`：按站内字符集裁剪的思源宋体／黑体 WOFF2 与 OFL 许可证。
- `assets/vendor/three.module.js`：本地固定版本 Three.js 与许可证。
- `assets/site.js`：主题记忆、移动导航、站内搜索、arXiv 列表筛选与加载。
- `assets/data/arxiv.json`：最近一次 arXiv 元数据快照。
- `server.mjs`：零依赖本地静态服务器。
- `scripts/generate-art.mjs`：本地生成原创 PNG 示意图。
- `scripts/fetch-arxiv.mjs`：抓取并去重 `cs.AI`、`cs.RO` 新论文。
- 视觉检查截图与本地评审记录保存在 `.taste-skill/`，不纳入远端仓库。

## 下一阶段

建议按以下顺序继续：

1. 确认正式文案、工程条款、开源推荐、科研日常、文集样稿、头像与公开链接。
2. 建立 PostgreSQL 数据模型与登录后台。
3. 实现内容管理、软删除、版本历史与模块化页面编排。
4. 接入访问统计、掩码 IP、审计日志与评论审核。
5. 在获得联网授权后实现 B 站信息获取和 Edge 收藏插件。

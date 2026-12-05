(() => {
  const root = document.documentElement;
  const body = document.body;

  const themeButton = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector("[data-theme-label]");
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const storedTheme = localStorage.getItem("hutuo-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    root.dataset.theme = storedTheme;
  }

  function syncTheme() {
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : media.matches;
    if (themeButton) {
      themeButton.setAttribute("aria-label", isDark ? "切换到亮色模式" : "切换到暗色模式");
      themeButton.setAttribute("aria-pressed", String(isDark));
    }
    if (themeLabel) themeLabel.textContent = isDark ? "亮色" : "暗色";
  }

  syncTheme();
  media.addEventListener?.("change", syncTheme);

  themeButton?.addEventListener("click", () => {
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : media.matches;
    root.dataset.theme = isDark ? "light" : "dark";
    localStorage.setItem("hutuo-theme", root.dataset.theme);
    syncTheme();
  });

  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  function closeMenu() {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  }

  menuButton?.addEventListener("click", () => {
    if (!mobileNav) return;
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    menuButton.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) mobileNav.querySelector("a")?.focus();
  });

  mobileNav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
    document.querySelector(".nav-more[open]")?.removeAttribute("open");
  });

  const navMore = document.querySelector(".nav-more");
  document.addEventListener("click", (event) => {
    if (!navMore?.open || navMore.contains(event.target)) return;
    navMore.removeAttribute("open");
  });
  navMore?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMore.removeAttribute("open"));
  });

  const searchData = [
    {
      title: "学术前沿",
      description: "每日自动汇总 arXiv cs.AI 与 cs.RO 新工作。",
      href: "frontier.html"
    },
    {
      title: "开源推荐",
      description: "版主整理的 GitHub 热门项目与优秀开源工作。",
      href: "opensource.html"
    },
    {
      title: "科研日常",
      description: "科研过程、日常文章与视频记录。",
      href: "research-daily.html"
    },
    {
      title: "隐士文集",
      description: "版主原创文学作品。",
      href: "essays.html"
    },
    {
      title: "心潮澎湃",
      description: "当前暂空的随笔栏目。",
      href: "reflections.html"
    },
    {
      title: "科学之旅",
      description: "学习路线与公开收藏栏目，当前暂无公开内容。",
      href: "journeys.html"
    },
    {
      title: "工程宪法",
      description: "可版本化的工程条款栏目，当前暂无正式条款。",
      href: "constitution.html"
    },
    {
      title: "知识专区",
      description: "长篇文章栏目，当前暂无公开文章。",
      href: "knowledge.html"
    },
    {
      title: "快捷链接",
      description: "公开与私密入口分组，当前暂无公开链接。",
      href: "links.html"
    },
    {
      title: "关于滹沱隐士",
      description: "昵称、域名、联系信息与站点建设状态。",
      href: "about.html"
    },
    {
      title: "隐私说明",
      description: "访问统计、IP 展示方式与数据留存说明。",
      href: "privacy.html"
    }
  ];

  async function initArxivFeed() {
    const feed = document.querySelector("[data-arxiv-feed]");
    if (!feed) return;

    const controls = document.querySelector("[data-arxiv-controls]");
    const status = document.querySelector("[data-arxiv-status]");
    const moreButton = document.querySelector("[data-arxiv-more]");
    const search = document.querySelector("[data-arxiv-search]");
    const categoryButtons = [...document.querySelectorAll("[data-arxiv-category]")];
    let items = [];
    let fetchedAt = null;
    let category = "all";
    let query = "";
    let visibleCount = 20;

    const formatDate = (value) => {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat("zh-CN", {
        month: "2-digit",
        day: "2-digit",
        timeZone: "Asia/Shanghai"
      }).format(date);
    };

    const matchedItems = () =>
      items.filter((item) => {
        const inCategory = category === "all" || item.categories?.includes(category);
        const haystack = `${item.title} ${item.abstract} ${(item.authors || []).join(" ")}`.toLowerCase();
        return inCategory && haystack.includes(query);
      });

    function createPaper(item, index) {
      const article = document.createElement("article");
      article.className = "paper-row";
      article.style.setProperty("--i", index);

      const date = document.createElement("time");
      date.className = "paper-date";
      date.dateTime = item.published;
      date.textContent = formatDate(item.published);

      const body = document.createElement("div");
      body.className = "paper-body";

      const heading = document.createElement("p");
      heading.className = "paper-title";
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.title;
      heading.append(link);

      const authors = document.createElement("p");
      authors.className = "paper-authors";
      const shownAuthors = (item.authors || []).slice(0, 4);
      authors.textContent = shownAuthors.length
        ? `${shownAuthors.join("、")}${item.authors.length > 4 ? " 等" : ""}`
        : "作者信息暂缺";

      const abstract = document.createElement("p");
      abstract.className = "paper-abstract";
      abstract.textContent = item.abstract?.length > 360
        ? `${item.abstract.slice(0, 360).trim()}…`
        : item.abstract;

      const meta = document.createElement("p");
      meta.className = "paper-meta";
      const matchedCategory = ["cs.AI", "cs.RO"].find((categoryName) =>
        item.categories?.includes(categoryName)
      );
      for (const value of [matchedCategory || item.primaryCategory, `arXiv:${item.id}`]) {
        if (!value) continue;
        const span = document.createElement("span");
        span.textContent = value;
        meta.append(span);
      }

      body.append(heading, authors, meta);
      article.append(date, body, abstract);
      return article;
    }

    function render() {
      const matches = matchedItems();
      feed.replaceChildren();

      if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "empty-panel";
        const title = document.createElement("h3");
        title.textContent = items.length ? "没有匹配的论文" : "暂无 arXiv 数据";
        const text = document.createElement("p");
        text.textContent = items.length
          ? "换一个关键词或分类试试。"
          : "每日抓取尚未运行，或在等待第一次数据更新。";
        empty.append(title, text);
        feed.append(empty);
      } else {
        matches.slice(0, visibleCount).forEach((item, index) => {
          feed.append(createPaper(item, Math.min(index, 8)));
        });
      }

      if (status) {
        const updated = fetchedAt
          ? ` · 更新于 ${formatDate(fetchedAt)}`
          : "";
        status.textContent = `共 ${matches.length} 篇${updated}`;
      }
      if (moreButton) moreButton.hidden = matches.length <= visibleCount;
    }

    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        category = button.dataset.arxivCategory || "all";
        visibleCount = 20;
        categoryButtons.forEach((candidate) => {
          candidate.setAttribute("aria-pressed", String(candidate === button));
        });
        render();
      });
    });

    search?.addEventListener("input", () => {
      query = search.value.trim().toLowerCase();
      visibleCount = 20;
      render();
    });

    moreButton?.addEventListener("click", () => {
      visibleCount += 20;
      render();
    });

    try {
      const response = await fetch("assets/data/arxiv.json", { cache: "no-cache" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const payload = await response.json();
      items = Array.isArray(payload.items) ? payload.items : [];
      fetchedAt = payload.fetchedAt;
      controls.hidden = false;
      render();
    } catch (error) {
      if (status) status.textContent = "arXiv 数据读取失败，请稍后刷新。";
      const empty = document.createElement("div");
      empty.className = "empty-panel";
      const title = document.createElement("h3");
      title.textContent = "暂时无法读取论文列表";
      const text = document.createElement("p");
      text.textContent = "数据文件可能尚未生成，或当前网络无法访问本地数据。";
      empty.append(title, text);
      feed.replaceChildren(empty);
      console.error(error);
    }
  }

  initArxivFeed();

  const searchDialog = document.querySelector("[data-search-dialog]");
  const searchInput = searchDialog?.querySelector("[data-search-input]");
  const searchResults = searchDialog?.querySelector("[data-search-results]");
  const openSearchButtons = document.querySelectorAll("[data-search-open]");

  function renderSearch(query = "") {
    if (!searchResults) return;
    const normalized = query.trim().toLowerCase();
    const matches = searchData.filter((item) =>
      `${item.title} ${item.description}`.toLowerCase().includes(normalized)
    );
    searchResults.replaceChildren();

    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "没有找到相关内容，试试“工程”“学习”或“隐私”。";
      searchResults.append(empty);
      return;
    }

    for (const item of matches) {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = item.href;

      const title = document.createElement("strong");
      title.textContent = item.title;
      const description = document.createElement("span");
      description.textContent = item.description;
      link.append(title, description);
      searchResults.append(link);
    }
  }

  function openSearch() {
    if (!searchDialog) return;
    renderSearch();
    searchDialog.showModal();
    requestAnimationFrame(() => searchInput?.focus());
  }

  openSearchButtons.forEach((button) => button.addEventListener("click", openSearch));
  searchInput?.addEventListener("input", () => renderSearch(searchInput.value));

  searchDialog?.addEventListener("click", (event) => {
    if (event.target === searchDialog) searchDialog.close();
  });

  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.closest("[data-filter-group]");
      const targetSelector = group?.dataset.filterTarget;
      const filter = button.dataset.filter;
      if (!targetSelector || !filter) return;

      group.querySelectorAll("[data-filter]").forEach((candidate) => {
        candidate.setAttribute("aria-pressed", String(candidate === button));
      });

      document.querySelectorAll(targetSelector).forEach((item) => {
        const stages = (item.dataset.stage || "").split(" ");
        item.hidden = filter !== "all" && !stages.includes(filter);
      });

      const status = group.querySelector("[data-filter-status]");
      if (status) {
        const visible = [...document.querySelectorAll(targetSelector)].filter((item) => !item.hidden).length;
        status.textContent = `当前显示 ${visible} 条`;
      }
    });
  });

  document.querySelectorAll("[data-copy-code]").forEach((button) => {
    button.addEventListener("click", async () => {
      const block = button.closest(".code-block");
      const code = block?.querySelector("code")?.textContent;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "已复制";
      } catch {
        button.textContent = "复制失败";
      }
      window.setTimeout(() => {
        button.textContent = "复制代码";
      }, 1800);
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) {
    document.querySelectorAll(".page-atmosphere video").forEach((video) => video.pause());
  }
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  const currentFile = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(`.site-header a[href="${currentFile}"]`).forEach((link) => {
    link.setAttribute("aria-current", "page");
  });
})();

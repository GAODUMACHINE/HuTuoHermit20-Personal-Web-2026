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
    if (event.key === "Escape") closeMenu();
  });

  const searchData = [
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

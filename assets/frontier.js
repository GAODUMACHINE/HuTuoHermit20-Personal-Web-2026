(() => {
  const indexHost = document.querySelector("[data-arxiv-index]");
  const dailyHost = document.querySelector("[data-arxiv-daily]");
  if (!indexHost || !dailyHost) return;

  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const construction = () => {
    const box = create("div", "construction");
    box.append(
      create("p", "construction-zh", "建设中"),
      create("p", "construction-en", "Under construction")
    );
    box.querySelector(".construction-en").lang = "en";
    return box;
  };

  const beijingDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "北京时间待同步";
    return `北京时间 ${new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Shanghai"
    }).format(date)}`;
  };

  const paperDate = (value) =>
    new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Shanghai"
    }).format(new Date(value));

  async function loadJson(path) {
    const response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  function paperCard(item, categoryId) {
    const article = create("article", "paper-card");
    const heading = create("p", "paper-title");
    const link = create("a", "", item.title);
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    heading.append(link);

    const abstract = create(
      "p",
      "paper-abstract",
      item.abstract?.length > 280 ? `${item.abstract.slice(0, 280).trim()}…` : item.abstract
    );
    const tags = create("ul", "tag-list");
    const categories = [categoryId, ...(item.categories || [])]
      .filter(Boolean)
      .filter((value, index, list) => list.indexOf(value) === index)
      .slice(0, 4);
    categories.forEach((value) => tags.append(create("li", "", value)));

    const meta = create("footer", "content-meta");
    meta.append(
      create("time", "", `论文时间：${paperDate(item.published)} · 北京时间`),
      create("span", "", `arXiv:${item.id}`)
    );
    article.append(heading, abstract, tags, meta);
    return article;
  }

  function renderCategoryIndex(categories, items, fetchedAt) {
    const intro = create("div", "arxiv-index-head");
    const heading = create("h2", "", "选择 arXiv cs.xx 分区");
    const meta = create("p", "", `${beijingDate(fetchedAt)} · 数据来源：arXiv API`);
    intro.append(heading, meta);

    const grid = create("div", "category-grid");
    categories.forEach((category) => {
      const matching = items.filter((item) => item.categories?.includes(category.id));
      const link = create("a", "category-card");
      link.href = `frontier.html?category=${encodeURIComponent(category.id)}`;
      link.append(
        create("strong", "", category.id),
        create("span", "category-label", category.label),
        create("span", "category-count", `${matching.length} 篇`)
      );
      grid.append(link);
    });
    indexHost.replaceChildren(intro, grid);
  }

  function renderDaily(category, categories, items, fetchedAt) {
    const descriptor = categories.find((item) => item.id === category);
    const matching = items
      .filter((item) => item.categories?.includes(category))
      .sort((a, b) => new Date(b.published) - new Date(a.published));
    const h1 = document.querySelector(".page-hero h1");
    if (h1) h1.textContent = `${category} · ${descriptor?.label || "当日推送"}`;
    const lede = document.querySelector(".page-lede");
    if (lede) lede.textContent = "最近一次推送，按发布时间倒序排列。";
    document.title = `${category} 当日推送｜滹沱小居`;
    indexHost.hidden = true;
    dailyHost.hidden = false;

    if (!matching.length) {
      dailyHost.replaceChildren(construction());
      return;
    }

    const head = create("div", "arxiv-daily-head");
    const back = create("a", "text-link", "返回全部分区");
    back.href = "frontier.html";
    head.append(
      back,
      create("p", "", `${beijingDate(fetchedAt)} · 数据来源：arXiv API`)
    );
    const list = create("div", "paper-list");
    const more = create("button", "button load-more", "加载更多");
    more.type = "button";
    let visibleCount = 10;
    const renderVisible = () => {
      list.replaceChildren();
      matching.slice(0, visibleCount).forEach((item) => list.append(paperCard(item, category)));
      more.hidden = matching.length <= visibleCount;
    };
    more.addEventListener("click", () => {
      visibleCount += 10;
      renderVisible();
    });
    renderVisible();
    dailyHost.replaceChildren(head, list, more);
  }

  Promise.all([
    loadJson("assets/data/arxiv-categories.json"),
    loadJson("assets/data/arxiv.json")
  ])
    .then(([categories, payload]) => {
      const items = Array.isArray(payload.items) ? payload.items : [];
      const category = new URLSearchParams(window.location.search).get("category");
      if (category) renderDaily(category, categories, items, payload.fetchedAt);
      else renderCategoryIndex(categories, items, payload.fetchedAt);
    })
    .catch(() => {
      indexHost.replaceChildren(construction());
      dailyHost.replaceChildren(construction());
    });
})();

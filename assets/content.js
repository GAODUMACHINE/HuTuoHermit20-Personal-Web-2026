(() => {
  const boardHosts = [...document.querySelectorAll("[data-content-board]")];
  const detailHost = document.querySelector("[data-content-detail]");
  if (!boardHosts.length && !detailHost) return;

  const formatBeijingTime = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "北京时间待补";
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
    box.lang = "zh-CN";
    box.querySelector(".construction-en").lang = "en";
    return box;
  };

  const safeHref = (value) => {
    if (!value) return null;
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  };

  const metaLine = (item) => {
    const meta = create("footer", "content-meta");
    const time = create("time", "", formatBeijingTime(item.publishedAt));
    if (item.publishedAt) time.dateTime = item.publishedAt;
    const location = create("span", "", `IP属地：${item.location || "待填写"}`);
    meta.append(time, location);
    return meta;
  };

  const appendBody = (host, item) => {
    const body = Array.isArray(item.body) ? item.body : item.body ? [item.body] : [];
    body.forEach((paragraph) => host.append(create("p", "", paragraph)));
  };

  const appendMedia = (host, item, compact = false) => {
    const media = Array.isArray(item.media) ? item.media : [];
    if (!media.length) return;
    const gallery = create("div", compact ? "post-media post-media-compact" : "post-media");
    for (const entry of media.slice(0, compact ? 1 : 8)) {
      if (entry.type === "video" && safeHref(entry.src)) {
        const video = document.createElement("video");
        video.controls = true;
        video.preload = "metadata";
        video.src = safeHref(entry.src);
        if (entry.poster && safeHref(entry.poster)) video.poster = safeHref(entry.poster);
        gallery.append(video);
      } else if (entry.type === "image" && safeHref(entry.src)) {
        const image = document.createElement("img");
        image.src = safeHref(entry.src);
        image.alt = entry.alt || item.title;
        image.loading = "lazy";
        image.decoding = "async";
        gallery.append(image);
      }
    }
    if (!gallery.childElementCount) return;
    host.append(gallery);
  };

  const appendTags = (host, item) => {
    if (!Array.isArray(item.tags) || !item.tags.length) return;
    const tags = create("ul", "tag-list");
    item.tags.forEach((tag) => tags.append(create("li", "", tag)));
    host.append(tags);
  };

  const detailHref = (board, item) =>
    `article.html?board=${encodeURIComponent(board)}&id=${encodeURIComponent(item.id)}`;

  function renderFeed(board, items, host) {
    const list = create("div", `content-feed content-feed-${board}`);
    items.forEach((item) => {
      const article = create("article", "post-card");
      const head = create("header", "post-head");
      const heading = create("h2", "post-title");
      const link = create("a", "", item.title || "未命名内容");
      link.href = detailHref(board, item);
      heading.append(link);
      head.append(heading);
      article.append(head);

      if (item.summary) article.append(create("p", "post-summary", item.summary));
      appendMedia(article, item, true);
      appendTags(article, item);
      article.append(metaLine(item));
      list.append(article);
    });
    host.replaceChildren(list);
  }

  function renderOpenSource(items, host) {
    const list = create("ul", "source-list");
    items.forEach((item) => {
      const row = create("li", "source-row");
      const heading = create("h2", "source-title");
      const repoUrl = safeHref(item.repoUrl);
      if (repoUrl) {
        const link = create("a", "", item.title);
        link.href = repoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        heading.append(link);
      } else {
        heading.textContent = item.title;
      }
      row.append(heading);
      if (item.summary) row.append(create("p", "source-summary", item.summary));
      appendTags(row, item);
      row.append(metaLine(item));
      list.append(row);
    });
    host.replaceChildren(list);
  }

  function renderJourneys(items, host) {
    const grid = create("div", "journey-grid");
    items.forEach((item) => {
      const card = create("article", "journey-card");
      const kind = create("p", "item-kind", item.kind === "collection" ? "公开收藏" : "学习路线");
      const heading = create("h2", "journey-title");
      const link = create("a", "", item.title);
      link.href = detailHref("journeys", item);
      heading.append(link);
      card.append(kind, heading);
      if (item.summary) card.append(create("p", "journey-summary", item.summary));
      appendTags(card, item);
      card.append(metaLine(item));
      grid.append(card);
    });
    host.replaceChildren(grid);
  }

  function renderConstitution(items, host) {
    const ordered = [...items].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const latest = ordered[0];
    const wrap = create("div", "constitution-layout");
    const current = create("article", "constitution-current");
    current.append(create("h2", "constitution-title", latest.title));
    if (latest.explanation) current.append(create("p", "constitution-explanation", latest.explanation));
    appendTags(current, latest);
    current.append(metaLine(latest));
    wrap.append(current);

    if (ordered.length > 1) {
      const archive = create("section", "constitution-archive");
      archive.append(create("h2", "", "往期宪法"));
      const list = create("ol", "constitution-list");
      ordered.slice(1).forEach((item) => {
        const row = create("li");
        const heading = create("h3");
        const link = create("a", "", item.title);
        link.href = detailHref("constitution", item);
        heading.append(link);
        row.append(heading);
        if (item.explanation) row.append(create("p", "", item.explanation));
        row.append(metaLine(item));
        list.append(row);
      });
      archive.append(list);
      wrap.append(archive);
    }
    host.replaceChildren(wrap);
  }

  function openAchievement(item) {
    const dialog = document.querySelector("[data-content-dialog]");
    if (!dialog) return;
    const title = dialog.querySelector("[data-content-dialog-title]");
    const body = dialog.querySelector("[data-content-dialog-body]");
    if (title) title.textContent = item.title;
    if (body) {
      body.replaceChildren();
      appendMedia(body, item);
      appendBody(body, item);
      appendTags(body, item);
      body.append(metaLine(item));
    }
    dialog.showModal();
  }

  function renderAchievements(items, host) {
    const grid = create("div", "achievement-grid");
    items.forEach((item) => {
      const card = create("article", "achievement-card");
      const cover = create("button", "achievement-open");
      cover.type = "button";
      cover.setAttribute("aria-label", `查看${item.title}的完整内容`);
      const media = Array.isArray(item.media) ? item.media.find((entry) => entry.type === "image") : null;
      if (media && safeHref(media.src)) {
        const image = document.createElement("img");
        image.src = safeHref(media.src);
        image.alt = media.alt || item.title;
        image.loading = "lazy";
        cover.append(image);
      } else {
        cover.append(create("span", "achievement-monogram", "HTH20"));
      }
      const copy = create("span", "achievement-copy");
      copy.append(
        create("strong", "", item.title),
        create("span", "", item.summary || item.role || "")
      );
      cover.append(copy);
      cover.addEventListener("click", () => openAchievement(item));
      card.append(cover, metaLine(item));
      grid.append(card);
    });
    host.replaceChildren(grid);
  }

  function renderTimeline(items, host) {
    const ordered = [...items].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const vine = create("ol", "timeline-vine");
    ordered.forEach((item) => {
      const node = create("li", "timeline-node");
      node.append(create("h2", "timeline-title", item.title));
      if (item.summary) node.append(create("p", "", item.summary));
      appendBody(node, item);
      node.append(metaLine(item));
      vine.append(node);
    });
    host.replaceChildren(vine);
  }

  function renderBoard(host, board, items) {
    const publicItems = items.filter((item) => item.visibility !== "private");
    if (!publicItems.length) {
      host.replaceChildren(construction());
      return;
    }
    if (board === "opensource") return renderOpenSource(publicItems, host);
    if (board === "journeys") return renderJourneys(publicItems, host);
    if (board === "constitution") return renderConstitution(publicItems, host);
    if (board === "achievements") return renderAchievements(publicItems, host);
    if (board === "timeline") return renderTimeline(publicItems, host);
    return renderFeed(board, publicItems, host);
  }

  function renderDetail(board, items) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const item = items.find((entry) => entry.id === id && entry.visibility !== "private");
    if (!item) {
      const box = construction();
      const chinese = box.querySelector(".construction-zh");
      const heading = create("h1", "construction-zh", "建设中");
      chinese.replaceWith(heading);
      detailHost.replaceChildren(box);
      return;
    }
    document.title = `${item.title}｜滹沱小居`;
    const title = document.querySelector("[data-detail-title]");
    const meta = document.querySelector("[data-detail-meta]");
    const body = document.querySelector("[data-detail-body]");
    if (title) title.textContent = item.title;
    if (meta) meta.replaceChildren(metaLine(item));
    if (body) {
      body.replaceChildren();
      appendMedia(body, item);
      if (item.summary) body.append(create("p", "detail-lead", item.summary));
      appendBody(body, item);
      appendTags(body, item);
      if (Array.isArray(item.links)) {
        const links = create("div", "detail-links");
        for (const entry of item.links) {
          const href = safeHref(entry.url);
          if (!href) continue;
          const link = create("a", "text-link", entry.label || entry.url);
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          links.append(link);
        }
        body.append(links);
      }
    }
    detailHost.hidden = false;
    trackReading(board, item);
  }

  function trackReading(board, item) {
    let token = "";
    let accumulatedMs = 0;
    let activeSince =
      document.visibilityState === "visible" ? performance.now() : null;

    const captureActiveTime = () => {
      if (activeSince !== null) {
        accumulatedMs += performance.now() - activeSince;
        activeSince = null;
      }
    };

    const resumeActiveTime = () => {
      if (document.visibilityState === "visible" && activeSince === null) {
        activeSince = performance.now();
      }
    };

    const flush = () => {
      if (!token) return;
      captureActiveTime();
      const seconds = Math.floor(accumulatedMs / 1000);
      if (seconds < 2) {
        resumeActiveTime();
        return;
      }
      accumulatedMs -= seconds * 1000;
      fetch("/api/public/metrics/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, seconds }),
        keepalive: true
      }).catch(() => {});
      resumeActiveTime();
    };

    fetch("/api/public/metrics/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ board, id: item.id }),
      keepalive: true
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (payload?.token) token = payload.token;
      })
      .catch(() => {});

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        captureActiveTime();
        flush();
      } else {
        resumeActiveTime();
      }
    });
    window.addEventListener("pagehide", () => {
      captureActiveTime();
      flush();
    });
    window.setInterval(flush, 30000);
  }

  const loadContent = async () => {
    try {
      const live = await fetch("/api/public/content", { cache: "no-cache" });
      if (live.ok) return await live.json();
    } catch {
      // The static preview has no admin API; use the committed seed.
    }
    const fallback = await fetch("assets/data/content.json", { cache: "no-cache" });
    if (!fallback.ok) throw new Error(`HTTP ${fallback.status}`);
    return fallback.json();
  };

  loadContent()
    .then((payload) => {
      const boards = payload.boards || {};
      boardHosts.forEach((host) => {
        const board = host.dataset.contentBoard;
        renderBoard(host, board, Array.isArray(boards[board]) ? boards[board] : []);
      });
      if (detailHost) {
        const params = new URLSearchParams(window.location.search);
        const board = params.get("board") || "";
        renderDetail(board, Array.isArray(boards[board]) ? boards[board] : []);
      }
    })
    .catch(() => {
      boardHosts.forEach((host) => host.replaceChildren(construction()));
      detailHost?.replaceChildren(construction());
    });

  const dialog = document.querySelector("[data-content-dialog]");
  dialog?.querySelector("[data-content-dialog-close]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();

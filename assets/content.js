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

  const construction = (layout = "") => {
    const box = create("div", `construction${layout ? ` construction-${layout}` : ""}`);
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
    const list = create("div", "zhihu-feed");
    items.forEach((item) => {
      const row = create("article", "zhihu-card");
      const head = create("header", "zhihu-head");
      const heading = create("h2", "zhihu-title");
      const repoUrl = safeHref(item.repoUrl);
      if (repoUrl) {
        const link = create("a", "", item.title);
        link.href = repoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.addEventListener("click", () => trackViewOnly("opensource", item));
        heading.append(link);
      } else {
        heading.textContent = item.title;
      }
      head.append(heading);
      row.append(head);
      if (item.summary) row.append(create("p", "zhihu-summary", item.summary));
      appendTags(row, item);
      const foot = create("footer", "zhihu-foot");
      foot.append(metaLine(item));
      if (repoUrl) {
        const open = create("a", "zhihu-open", "查看项目");
        open.href = repoUrl;
        open.target = "_blank";
        open.rel = "noopener noreferrer";
        foot.append(open);
      }
      row.append(foot);
      list.append(row);
    });
    host.replaceChildren(list);
  }

  function renderZhihuFeed(items, host) {
    const list = create("div", "zhihu-feed");
    items.forEach((item) => {
      const card = create("article", "zhihu-card");
      const heading = create("h2", "zhihu-title");
      const link = create("a", "", item.title);
      link.href = detailHref("tech-guides", item);
      heading.append(link);
      card.append(heading);
      if (item.summary) card.append(create("p", "zhihu-summary", item.summary));
      appendTags(card, item);
      const foot = create("footer", "zhihu-foot");
      foot.append(metaLine(item));
      const read = create("a", "zhihu-open", "阅读全文");
      read.href = detailHref("tech-guides", item);
      foot.append(read);
      card.append(foot);
      list.append(card);
    });
    host.replaceChildren(list);
  }

  function renderJourneys(items, host) {
    const ordered = [...items].sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );
    const vines = create("div", "journey-vines");
    ordered.forEach((item) => {
      const section = create("section", "journey-vine-article");
      const head = create("header", "journey-article-head");
      const copy = create("div", "journey-article-copy");
      const kind = create("p", "item-kind", item.kind === "collection" ? "公开收藏" : "学习路线");
      const heading = create("h2", "journey-title", item.title);
      copy.append(kind);
      copy.append(heading);
      if (item.summary) copy.append(create("p", "journey-summary", item.summary));
      appendTags(copy, item);
      copy.append(metaLine(item));
      head.append(copy);
      section.append(head);

      const nodes = Array.isArray(item.nodes)
        ? item.nodes
        : Array.isArray(item.knowledgePoints)
          ? item.knowledgePoints
          : [];
      if (nodes.length) {
        const scroll = create("div", "journey-node-scroll");
        const track = create("ol", "journey-node-track");
        nodes.forEach((node, nodeIndex) => {
          const wrapper = create("li", "journey-node");
          const nodeCard = create("article", "journey-node-card");
          const sourceUrl = safeHref(node.bilibiliUrl);
          if (node.cover && safeHref(node.cover)) {
            const cover = create(sourceUrl ? "a" : "div", "journey-node-cover");
            if (sourceUrl) {
              cover.href = sourceUrl;
              cover.target = "_blank";
              cover.rel = "noopener noreferrer";
            }
            const image = document.createElement("img");
            image.src = safeHref(node.cover);
            image.alt = node.title;
            image.loading = "lazy";
            image.decoding = "async";
            cover.append(image);
            const play = create("span", "bili-play");
            play.setAttribute("aria-hidden", "true");
            cover.append(play);
            if (node.duration) {
              cover.append(create("span", "bili-duration", node.duration));
            }
            nodeCard.append(cover);
          }
          const copy = create("div", "journey-node-copy");
          copy.append(create("span", "journey-node-index", String(nodeIndex + 1)));
          const heading = create("h3");
          if (sourceUrl) {
            const anchor = create("a", "", node.title);
            anchor.href = sourceUrl;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            heading.append(anchor);
          } else {
            heading.textContent = node.title;
          }
          copy.append(heading);
          const details = [];
          if (node.upName) details.push(`UP ${node.upName}`);
          if (node.publishedAt) details.push(formatBeijingTime(node.publishedAt));
          if (details.length) copy.append(create("p", "journey-node-meta", details.join(" · ")));
          if (node.summary) copy.append(create("p", "", node.summary));
          if (Array.isArray(node.links) && node.links.length) {
            const links = create("div", "journey-node-links");
            node.links.forEach((entry) => {
              const href = safeHref(entry.url);
              if (!href) return;
              const anchor = create("a", "", entry.label || entry.url);
              anchor.href = href;
              anchor.target = "_blank";
              anchor.rel = "noopener noreferrer";
              links.append(anchor);
            });
            if (links.childElementCount) copy.append(links);
          }
          nodeCard.append(copy);
          wrapper.append(nodeCard);
          track.append(wrapper);
        });
        scroll.append(track);
        section.append(scroll);
      }
      vines.append(section);
    });
    host.replaceChildren(vines);
  }

  function renderConstitution(items, host) {
    const ordered = [...items].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const latest = ordered[0];
    const wrap = create("div", "constitution-layout");
    const current = create("article", "qq-message qq-message-current");
    const currentAvatar = create("span", "qq-avatar", "宪");
    currentAvatar.setAttribute("aria-hidden", "true");
    const currentBubble = create("div", "qq-bubble");
    currentBubble.append(create("h2", "constitution-title", latest.title));
    if (latest.explanation) currentBubble.append(create("p", "constitution-explanation", latest.explanation));
    appendTags(currentBubble, latest);
    currentBubble.append(metaLine(latest));
    current.append(currentAvatar, currentBubble);
    wrap.append(current);

    if (ordered.length > 1) {
      const archive = create("section", "constitution-archive");
      archive.append(create("h2", "qq-archive-title", "往期留言"));
      const list = create("ol", "constitution-list");
      ordered.slice(1).forEach((item) => {
        const row = create("li", "qq-message");
        const avatar = create("span", "qq-avatar", "宪");
        avatar.setAttribute("aria-hidden", "true");
        const bubble = create("div", "qq-bubble");
        const heading = create("h3");
        const link = create("a", "", item.title);
        link.href = detailHref("constitution", item);
        heading.append(link);
        bubble.append(heading);
        if (item.explanation) bubble.append(create("p", "", item.explanation));
        bubble.append(metaLine(item));
        row.append(avatar, bubble);
        list.append(row);
      });
      archive.append(list);
      wrap.append(archive);
    }
    host.replaceChildren(wrap);
  }

  function openAchievement(item) {
    trackViewOnly("achievements", item);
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
    renderBilibili(items, host, true);
  }

  function renderTimeline(items, host) {
    const ordered = [...items].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const vine = create("ol", "timeline-vine");
    ordered.forEach((item) => {
      const node = create("li", "timeline-node");
      node.append(create("h2", "timeline-title", item.title));
      if (item.summary) node.append(create("p", "", item.summary));
      appendBody(node, item);
      appendKnowledgePoints(node, item, "timeline");
      node.append(metaLine(item));
      vine.append(node);
    });
    host.replaceChildren(vine);
  }

  function mediaPreview(item) {
    if (item.cover && safeHref(item.cover)) {
      return { src: safeHref(item.cover), alt: item.title, type: "image" };
    }
    const media = Array.isArray(item.media) ? item.media : [];
    const image = media.find((entry) => entry.type === "image" && safeHref(entry.src));
    if (image) return { src: safeHref(image.src), alt: image.alt || item.title, type: "image" };
    const video = media.find((entry) => entry.type === "video");
    if (video?.poster && safeHref(video.poster)) {
      return { src: safeHref(video.poster), alt: item.title, type: "video" };
    }
    return null;
  }

  function renderBilibili(items, host, modal = false) {
    const grid = create("div", "bili-feed");
    items.forEach((item, index) => {
      const card = create("article", `bili-card${index === 0 ? " is-featured" : ""}`);
      const cover = create(modal ? "button" : "a", "bili-cover");
      if (modal) {
        cover.type = "button";
        cover.setAttribute("aria-label", `查看${item.title}`);
        cover.addEventListener("click", () => openAchievement(item));
      } else {
        cover.href = detailHref("research-daily", item);
      }
      const preview = mediaPreview(item);
      if (preview) {
        const image = document.createElement("img");
        image.src = preview.src;
        image.alt = preview.alt;
        image.loading = index === 0 ? "eager" : "lazy";
        image.decoding = "async";
        cover.append(image);
      } else {
        cover.append(create("span", "bili-cover-fallback", "HTH20"));
      }
      const play = create("span", "bili-play");
      play.setAttribute("aria-hidden", "true");
      cover.append(play);
      if (item.duration) {
        cover.append(create("span", "bili-duration", item.duration));
      }

      const body = create("div", "bili-copy");
      const heading = create("h2", "bili-title");
      if (modal) {
        heading.textContent = item.title;
      } else {
        const titleLink = create("a", "", item.title);
        titleLink.href = detailHref("research-daily", item);
        heading.append(titleLink);
      }
      body.append(heading);
      if (item.summary) body.append(create("p", "bili-summary", item.summary));
      const meta = create("div", "bili-meta");
      meta.append(
        create("span", "bili-author", "滹沱隐士"),
        create("span", "", formatBeijingTime(item.publishedAt))
      );
      body.append(meta);
      appendTags(body, item);
      card.append(cover, body);
      grid.append(card);
    });
    host.replaceChildren(grid);
  }

  function appendKnowledgePoints(host, item, variant) {
    if (!Array.isArray(item.knowledgePoints) || !item.knowledgePoints.length) return;
    const section = create("section", `${variant}-knowledge`);
    section.append(create("h3", `${variant}-knowledge-title`, "知识点"));
    const list = create("ol", `${variant}-knowledge-list`);
    item.knowledgePoints.forEach((point) => {
      const entry = create("li", `${variant}-knowledge-item`);
      entry.append(create("h4", "", point.title));
      if (point.summary) entry.append(create("p", "", point.summary));
      if (Array.isArray(point.links) && point.links.length) {
        const next = create("div", `${variant}-knowledge-next`);
        next.append(create("span", "knowledge-next-label", "后继"));
        point.links.forEach((link) => {
          const href = safeHref(link.url);
          if (!href) return;
          const anchor = create("a", "knowledge-next-link", link.label || link.url);
          anchor.href = href;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          next.append(anchor);
        });
        if (next.querySelector("a")) entry.append(next);
      }
      list.append(entry);
    });
    section.append(list);
    host.append(section);
  }

  function renderBoard(host, board, items) {
    const layouts = {
      "research-daily": "bilibili",
      achievements: "bilibili",
      opensource: "zhihu",
      "tech-guides": "zhihu",
      journeys: "vine-horizontal",
      constitution: "message-board",
      timeline: "vine-vertical",
      essays: "essay-feed"
    };
    const layout = layouts[board] || "essay-feed";
    host.dataset.layout = layout;
    const publicItems = items.filter((item) => item.visibility !== "private");
    if (!publicItems.length) {
      host.replaceChildren(construction(layout));
      return;
    }
    if (board === "opensource") return renderOpenSource(publicItems, host);
    if (board === "tech-guides") return renderZhihuFeed(publicItems, host);
    if (board === "research-daily") return renderBilibili(publicItems, host);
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

  function trackViewOnly(board, item) {
    fetch("/api/public/metrics/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ board, id: item.id }),
      keepalive: true
    }).catch(() => {});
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

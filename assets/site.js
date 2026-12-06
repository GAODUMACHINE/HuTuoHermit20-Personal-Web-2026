(() => {
  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  const closeMenu = () => {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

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

  const navMenus = [...document.querySelectorAll(".nav-more")];
  document.addEventListener("click", (event) => {
    if (navMenus.some((item) => item.contains(event.target))) return;
    navMenus.forEach((item) => item.removeAttribute("open"));
  });

  navMenus.forEach((item) => {
    item.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => item.removeAttribute("open"));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
    navMenus.forEach((item) => item.removeAttribute("open"));
  });

  const emailButton = document.querySelector("[data-copy-email]");
  const emailDialog = document.querySelector("[data-email-dialog]");
  const emailNote = emailDialog?.querySelector("[data-email-note]");

  const fallbackCopy = (value) => {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  };

  emailButton?.addEventListener("click", async () => {
    const address = emailButton.dataset.copyEmail;
    if (!address) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      copied = fallbackCopy(address);
    }
    if (emailNote) {
      emailNote.textContent = copied ? "邮箱地址已复制。" : "请手动选择并复制邮箱地址。";
    }
    emailDialog?.showModal();
  });

  emailDialog?.querySelector("[data-email-close]")?.addEventListener("click", () => {
    emailDialog.close();
  });
  emailDialog?.addEventListener("click", (event) => {
    if (event.target === emailDialog) emailDialog.close();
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

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(`.site-header a[href="${currentFile}"]`).forEach((link) => {
    link.setAttribute("aria-current", "page");
  });
})();

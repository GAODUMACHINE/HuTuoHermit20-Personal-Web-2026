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

  const contactButton = document.querySelector("[data-contact-open]");
  const contactDialog = document.querySelector("[data-contact-dialog]");
  contactButton?.addEventListener("click", () => contactDialog?.showModal());
  contactDialog?.querySelector("[data-contact-close]")?.addEventListener("click", () => {
    contactDialog.close();
  });
  contactDialog?.addEventListener("click", (event) => {
    if (event.target === contactDialog) contactDialog.close();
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

(() => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = connection?.saveData === true;
  const slowNetwork = /(^|-)2g$|(^|-)3g$/.test(connection?.effectiveType || "");
  const lowMemory = Number(navigator.deviceMemory || 8) < 4;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (saveData || slowNetwork || lowMemory || reducedMotion) {
    document.documentElement.dataset.sceneMode = "poster";
    return;
  }

  const sceneVersion = "20261205-2";
  const loadScene = () => {
    import(`./scene3d.bundle.js?v=${sceneVersion}`).catch(() => {
      document.documentElement.dataset.sceneMode = "poster";
    });
  };

  const schedule = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadScene, { timeout: 1800 });
    } else {
      window.setTimeout(loadScene, 600);
    }
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
})();

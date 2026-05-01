(() => {
  /*
    Cloud Page Transition v2

    Goals:
    - Closing: 2 đám mây khép vào nhau (left delay 200ms, right delay 300ms)
    - Opening: sau khi page load, 2 đám mây rút ra + scale(1.1) + fade-out 400ms cuối
    - Persistence: sessionStorage lưu animationId + timestamps + progress để resume nếu reload giữa chừng
    - Performance: chỉ dùng transform/opacity + will-change, debounce resize

    Integration:
    - Gắn data-transition-link vào <a> nội bộ để tự động chạy transition.
    - Gọi window.KoiTourPageTransition.reload() để test reload với transition.
    - Tuỳ biến timing qua data-* trên <html>:
      - data-kt-transition-close-ms="900"
      - data-kt-transition-open-ms="1000" (nếu không set thì tự tính 800..1200 theo viewport)
      - data-kt-transition-left-delay-ms="200"
      - data-kt-transition-right-delay-ms="300"
      - data-kt-transition-fade-ms="400"
  */

  const STORAGE_KEY_V2 = "kt:transition:cloud:v2";
  const STORAGE_KEY_V1 = "kt:transition:cloud";

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  const nowEpochMs = () => Date.now();

  const prefersReducedMotion = () => {
    if (!("matchMedia" in window)) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  const isEnabled = () => {
    if (prefersReducedMotion()) return false;
    const root = document.documentElement;
    if (root.dataset.ktTransition === "off") return false;
    try {
      if (window.localStorage.getItem("kt:transition") === "off") return false;
    } catch {
      return true;
    }
    return true;
  };

  const getMs = (datasetKey, fallback, { min = 0, max = 10_000 } = {}) => {
    const raw = document.documentElement.dataset[datasetKey];
    if (!raw) return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return fallback;
    return Math.round(clamp(n, min, max));
  };

  const computeOpenMs = () => {
    const w = Math.max(320, window.innerWidth || 1024);
    const h = Math.max(480, window.innerHeight || 768);
    const diag = Math.sqrt(w * w + h * h);
    const t = (diag - 700) / (2200 - 700);
    return Math.round(800 + clamp(t, 0, 1) * 400);
  };

  const getTimings = () => {
    const closeMs = getMs("ktTransitionCloseMs", 420, { min: 200, max: 1800 });
    const openMs = getMs("ktTransitionOpenMs", computeOpenMs(), { min: 800, max: 1200 });
    const leftDelayMs = getMs("ktTransitionLeftDelayMs", 0, { min: 0, max: 800 });
    const rightDelayMs = getMs("ktTransitionRightDelayMs", 35, { min: 0, max: 800 });
    const fadeMs = getMs("ktTransitionFadeMs", 400, { min: 200, max: 800 });
    return { closeMs, openMs, leftDelayMs, rightDelayMs, fadeMs };
  };

  const createOverlay = () => {
    const overlay = document.createElement("div");
    overlay.className = "kt-pageTransition";
    overlay.setAttribute("aria-hidden", "true");
    overlay.dataset.phase = "idle";

    const { closeMs, openMs, leftDelayMs, rightDelayMs, fadeMs } = getTimings();
    overlay.style.setProperty("--kt-close-ms", `${closeMs}ms`);
    overlay.style.setProperty("--kt-open-ms", `${openMs}ms`);
    overlay.style.setProperty("--kt-left-delay", `${leftDelayMs}ms`);
    overlay.style.setProperty("--kt-right-delay", `${rightDelayMs}ms`);
    overlay.style.setProperty("--kt-open-fade-ms", `${fadeMs}ms`);

    const scrim = document.createElement("div");
    scrim.className = "kt-pageTransition__scrim";

    const left = document.createElement("div");
    left.className = "kt-pageTransition__cloud kt-pageTransition__cloud--left";

    const right = document.createElement("div");
    right.className = "kt-pageTransition__cloud kt-pageTransition__cloud--right";

    overlay.append(scrim, left, right);
    return overlay;
  };

  const applyOverlayDefaults = (overlay) => {
    if (!(overlay instanceof HTMLElement)) return;
    overlay.classList.add("kt-pageTransition");
    overlay.setAttribute("aria-hidden", "true");
    if (!overlay.dataset.phase) overlay.dataset.phase = "idle";

    const { closeMs, openMs, leftDelayMs, rightDelayMs, fadeMs } = getTimings();
    overlay.style.setProperty("--kt-close-ms", `${closeMs}ms`);
    overlay.style.setProperty("--kt-open-ms", `${openMs}ms`);
    overlay.style.setProperty("--kt-left-delay", `${leftDelayMs}ms`);
    overlay.style.setProperty("--kt-right-delay", `${rightDelayMs}ms`);
    overlay.style.setProperty("--kt-open-fade-ms", `${fadeMs}ms`);

    const hasScrim = overlay.querySelector(".kt-pageTransition__scrim");
    const hasLeft = overlay.querySelector(".kt-pageTransition__cloud--left");
    const hasRight = overlay.querySelector(".kt-pageTransition__cloud--right");
    if (hasScrim && hasLeft && hasRight) return;

    overlay.replaceChildren();
    const scrim = document.createElement("div");
    scrim.className = "kt-pageTransition__scrim";
    const left = document.createElement("div");
    left.className = "kt-pageTransition__cloud kt-pageTransition__cloud--left";
    const right = document.createElement("div");
    right.className = "kt-pageTransition__cloud kt-pageTransition__cloud--right";
    overlay.append(scrim, left, right);
  };

  const mount = () => {
    const host = document.documentElement;
    if (!host) return null;
    const existing = host.querySelector(":scope > .kt-pageTransition");
    if (existing instanceof HTMLElement) {
      applyOverlayDefaults(existing);
      return existing;
    }
    const overlay = createOverlay();
    host.appendChild(overlay);
    return overlay;
  };

  const safeJSONParse = (raw) => {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  const makeAnimationId = () => {
    if ("crypto" in window && "randomUUID" in window.crypto) return window.crypto.randomUUID();
    return `kt-${nowEpochMs()}-${Math.random().toString(16).slice(2)}`;
  };

  const readState = () => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY_V2);
      if (!raw) return null;
      const parsed = safeJSONParse(raw);
      if (!parsed || parsed.v !== 2) return null;
      return parsed;
    } catch {
      return null;
    }
  };

  const writeState = (state) => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch {
      null;
    }
  };

  const clearState = () => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY_V2);
      window.sessionStorage.removeItem(STORAGE_KEY_V1);
    } catch {
      null;
    }
  };

  const computeCloseProgress = (state, atEpochMs) => {
    const elapsed = Math.max(0, atEpochMs - state.startedAt);
    const leftP = clamp((elapsed - state.leftDelayMs) / state.closeMs, 0, 1);
    const rightP = clamp((elapsed - state.rightDelayMs) / state.closeMs, 0, 1);
    const scrimP = clamp(elapsed / state.closeMs, 0, 1);
    return { elapsed, leftP, rightP, scrimP };
  };

  const getCloudXFromProgress = ({ leftP, rightP }) => {
    const leftX = `${(-100 + 100 * leftP).toFixed(3)}%`;
    const rightX = `${(100 - 100 * rightP).toFixed(3)}%`;
    return { leftX, rightX };
  };

  let activeOverlay = null;

  const setCloudVars = (overlay, { leftX, rightX }) => {
    overlay.style.setProperty("--kt-left-x", leftX);
    overlay.style.setProperty("--kt-right-x", rightX);
  };

  const getScrimEl = (overlay) => overlay.querySelector(".kt-pageTransition__scrim");

  const runOpening = (overlay, timings) => {
    const { openMs, fadeMs } = timings;
    activeOverlay = overlay;

    overlay.style.setProperty("--kt-open-ms", `${openMs}ms`);
    overlay.style.setProperty("--kt-open-fade-ms", `${fadeMs}ms`);
    overlay.style.setProperty("--kt-cloud-scale", "1");

    const scrim = getScrimEl(overlay);
    if (scrim) scrim.style.opacity = "var(--kt-scrim-opacity)";

    window.requestAnimationFrame(() => {
      document.documentElement.classList.remove("kt-transition-pending");
      overlay.dataset.phase = "opening";
      if (scrim) scrim.style.opacity = "";

      overlay.style.setProperty("--kt-cloud-scale", "var(--kt-cloud-scale-open)");
      setCloudVars(overlay, { leftX: "-100%", rightX: "100%" });
    });

    window.setTimeout(() => {
      overlay.dataset.fade = "1";
    }, Math.max(0, openMs - fadeMs));

    window.setTimeout(() => {
      overlay.remove();
      if (activeOverlay === overlay) activeOverlay = null;
      clearState();
    }, openMs + 120);
  };

  const runClose = (overlay, timings, { resume = null } = {}) => {
    const { closeMs, leftDelayMs, rightDelayMs } = timings;
    activeOverlay = overlay;

    delete overlay.dataset.resume;
    overlay.style.setProperty("--kt-close-ms", `${closeMs}ms`);
    overlay.style.setProperty("--kt-left-delay", `${leftDelayMs}ms`);
    overlay.style.setProperty("--kt-right-delay", `${rightDelayMs}ms`);
    overlay.style.setProperty("--kt-cloud-scale", "1");

    const scrim = getScrimEl(overlay);

    if (resume) {
      overlay.dataset.resume = "1";
      overlay.style.setProperty("--kt-close-ms", `${resume.closeRemainingMs}ms`);
      overlay.style.setProperty("--kt-left-delay", "0ms");
      overlay.style.setProperty("--kt-right-delay", "0ms");

      setCloudVars(overlay, resume.cloudX);
      if (scrim) scrim.style.opacity = String(resume.scrimOpacity);

      window.requestAnimationFrame(() => {
        overlay.dataset.phase = "closing";
        if (scrim) scrim.style.opacity = "";
        setCloudVars(overlay, { leftX: "0%", rightX: "0%" });
      });

      window.setTimeout(() => {
        runOpening(overlay, timings);
      }, resume.closeRemainingMs + 40);

      return;
    }

    setCloudVars(overlay, { leftX: "-100%", rightX: "100%" });
    overlay.dataset.phase = "closing-start";

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        overlay.dataset.phase = "closing";
        setCloudVars(overlay, { leftX: "0%", rightX: "0%" });
      });
    });
  };

  const disable = () => {
    try {
      window.localStorage.setItem("kt:transition", "off");
    } catch {
      null;
    }
  };

  const enable = () => {
    try {
      window.localStorage.removeItem("kt:transition");
    } catch {
      null;
    }
  };

  const closeTo = (href, { kind = "navigate", navEarlyMs = 0 } = {}) => {
    if (!isEnabled()) {
      if (kind === "reload") window.location.reload();
      else window.location.href = href;
      return;
    }

    const timings = getTimings();
    const animationId = makeAnimationId();
    const startedAt = nowEpochMs();

    const state = {
      v: 2,
      id: animationId,
      phase: "closing",
      kind,
      href,
      startedAt,
      closeMs: timings.closeMs,
      openMs: timings.openMs,
      leftDelayMs: timings.leftDelayMs,
      rightDelayMs: timings.rightDelayMs,
      fadeMs: timings.fadeMs,
      expiresAt: startedAt + 10_000,
    };

    writeState(state);

    const overlay = mount();
    if (!overlay) {
      if (kind === "reload") window.location.reload();
      else window.location.href = href;
      return;
    }

    document.body?.classList.add("is-leaving");
    runClose(overlay, timings);

    const safeNavEarlyMs = Number.isFinite(navEarlyMs) ? Math.max(0, Math.round(navEarlyMs)) : 0;
    const totalCloseMs = timings.closeMs + Math.max(timings.leftDelayMs, timings.rightDelayMs);
    const effectiveNavEarlyMs = Math.min(safeNavEarlyMs, Math.max(0, totalCloseMs - 120));
    const navAfterMs = Math.max(0, totalCloseMs - effectiveNavEarlyMs);
    window.setTimeout(() => {
      if (kind === "reload") window.location.reload();
      else window.location.href = href;
    }, navAfterMs);
  };

  const openIfNeeded = () => {
    let state = readState();
    let legacyShouldOpen = false;

    try {
      legacyShouldOpen = window.sessionStorage.getItem(STORAGE_KEY_V1) === "1";
      if (legacyShouldOpen) window.sessionStorage.removeItem(STORAGE_KEY_V1);
    } catch {
      legacyShouldOpen = false;
    }

    if (!state && !legacyShouldOpen) {
      document.documentElement.classList.remove("kt-transition-pending");
      return;
    }

    if (!isEnabled()) {
      document.documentElement.classList.remove("kt-transition-pending");
      clearState();
      return;
    }

    if (!state) {
      const timings = getTimings();
      const overlay = mount();
      if (!overlay) {
        document.documentElement.classList.remove("kt-transition-pending");
        return;
      }
      setCloudVars(overlay, { leftX: "0%", rightX: "0%" });
      runOpening(overlay, timings);
      return;
    }

    const nowMs = nowEpochMs();
    if (typeof state.expiresAt === "number" && nowMs > state.expiresAt) {
      document.documentElement.classList.remove("kt-transition-pending");
      clearState();
      return;
    }

    const timings = getTimings();

    const saved = state.progress && typeof state.progress === "object" ? state.progress : null;
    const atMsForProgress = saved && typeof saved.at === "number" ? saved.at : nowMs;

    const progress = computeCloseProgress(state, atMsForProgress);
    const cloudX = saved?.cloudX && typeof saved.cloudX === "object" ? saved.cloudX : getCloudXFromProgress(progress);
    const scrimOpacity =
      typeof saved?.scrimOpacity === "number"
        ? saved.scrimOpacity
        : Number((progress.scrimP * 0.28).toFixed(3));

    const fullyClosed = progress.leftP >= 1 && progress.rightP >= 1;
    const overlay = mount();
    if (!overlay) {
      document.documentElement.classList.remove("kt-transition-pending");
      clearState();
      return;
    }

    if (fullyClosed) {
      setCloudVars(overlay, { leftX: "0%", rightX: "0%" });
      runOpening(overlay, timings);
      return;
    }

    const leftRemaining = Math.max(0, Math.round(state.closeMs * (1 - progress.leftP)));
    const rightRemaining = Math.max(0, Math.round(state.closeMs * (1 - progress.rightP)));
    const closeRemainingMs = clamp(Math.max(leftRemaining, rightRemaining), 120, state.closeMs);

    runClose(overlay, timings, {
      resume: {
        closeRemainingMs,
        cloudX,
        scrimOpacity,
      },
    });
  };

  const attachCloudTransitionLinks = () => {
    const links = document.querySelectorAll("a[data-transition-link]");
    for (const link of links) {
      link.addEventListener("click", (e) => {
        if (!(link instanceof HTMLAnchorElement)) return;
        if (e.defaultPrevented) return;
        if (e.button !== 0) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (link.target && link.target !== "_self") return;
        if (link.hasAttribute("download")) return;
        const hrefAttr = link.getAttribute("href");
        if (!hrefAttr || hrefAttr.startsWith("#")) return;

        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin) return;

        e.preventDefault();
        const navEarlyMs = Number(link.dataset.transitionNavEarlyMs || 0);
        closeTo(link.href, { navEarlyMs });
      });
    }
  };

  const reload = () => {
    closeTo(window.location.href, { kind: "reload" });
  };

  const debounce = (fn, ms) => {
    let t = 0;
    return () => {
      window.clearTimeout(t);
      t = window.setTimeout(fn, ms);
    };
  };

  const syncViewportTimings = () => {
    if (!activeOverlay) return;
    const { openMs } = getTimings();
    activeOverlay.style.setProperty("--kt-open-ms", `${openMs}ms`);
  };

  window.addEventListener(
    "resize",
    debounce(() => {
      syncViewportTimings();
    }, 160),
    { passive: true }
  );

  window.addEventListener(
    "orientationchange",
    debounce(() => {
      syncViewportTimings();
    }, 160),
    { passive: true }
  );

  window.addEventListener("pagehide", () => {
    const state = readState();
    if (!state || state.phase !== "closing") return;
    const at = nowEpochMs();
    const p = computeCloseProgress(state, at);
    const cloudX = getCloudXFromProgress(p);

    const progress = {
      at,
      leftP: p.leftP,
      rightP: p.rightP,
      leftPct: Math.round(p.leftP * 100),
      rightPct: Math.round(p.rightP * 100),
      scrimOpacity: Number((p.scrimP * 0.28).toFixed(3)),
      cloudX,
    };

    writeState({ ...state, progress });
  });

  window.KoiTourPageTransition = {
    attachCloudTransitionLinks,
    openIfNeeded,
    closeTo,
    reload,
    disable,
    enable,
    __test: {
      clamp,
      computeOpenMs,
      getTimings,
      computeCloseProgress,
      getCloudXFromProgress,
      safeJSONParse,
      makeAnimationId,
    },
  };
})();

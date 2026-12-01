/**
 * Nav open/close + accordion sections + theme picker tray.
 * Ported from _layout.svelte + Motion One timings in animate.es-*.js
 *
 * Keep easings / durations / stagger values exact — the feel is sensitive.
 * Theme tray open/close is wired here; theme apply lives in src/lib/theme.ts.
 */

function cubic(bezier: number[]): string {
  return `cubic-bezier(${bezier.join(",")})`;
}

function easeIn(t: number): number {
  return t * t;
}

function stagger(
  interval: number,
  {
    start = 0,
    from = "first",
    easing,
  }: {
    start?: number;
    from?: "first" | "last";
    easing?: "ease-in";
  } = {},
): (i: number, total: number) => number {
  return (i, total) => {
    const fromIndex = from === "last" ? total - 1 : 0;
    const distance = Math.abs(fromIndex - i);

    let delaySec: number;
    if (easing && total > 1) {
      const progress = distance / (total - 1);
      const eased = easing === "ease-in" ? easeIn(progress) : progress;
      delaySec = start + eased * interval * (total - 1);
    } else {
      delaySec = start + distance * interval;
    }

    return delaySec * 1000;
  };
}

type AnimateTarget =
  | string
  | Element
  | Element[]
  | NodeListOf<Element>
  | HTMLElement[];

type MotionKeyframes = Record<string, unknown>;

type AnimateOptions = {
  duration?: number;
  delay?: number | ((index: number, total: number) => number);
  easing?: string | number[];
};

function toElements(target: AnimateTarget): Element[] {
  if (typeof target === "string") return [...document.querySelectorAll(target)];
  if (target instanceof Element) return [target];
  return [...target];
}

function cancelAnimations(target: AnimateTarget | null | undefined): void {
  if (target == null) return;
  toElements(target).forEach((el) => {
    el.getAnimations().forEach((animation) => {
      animation.cancel();
    });
  });
}

function normalizeKeyframes(kf: MotionKeyframes): Keyframe[] {
  const keys = Object.keys(kf);
  const first = kf[keys[0]];
  const len = Array.isArray(first) ? first.length : 1;

  return Array.from({ length: len }, (_, i) => {
    const frame: Keyframe = {};
    for (const key of keys) {
      const val = Array.isArray(kf[key]) ? (kf[key] as unknown[])[i] : kf[key];
      if (key === "scale") {
        frame.transform = `scale(${val})`;
      } else if (key === "height") {
        if (val == null) continue;
        frame.height = typeof val === "number" ? `${val}px` : String(val);
      } else if (val != null) {
        frame[key] = val as string | number;
      }
    }
    return frame;
  });
}

function animate(
  target: AnimateTarget,
  keyframes: MotionKeyframes,
  options: AnimateOptions = {},
): { finished: Promise<void>; animations: Animation[] } {
  const elements = toElements(target);
  const { duration = 0.3, delay = 0, easing = "ease" } = options;
  const durationMs = duration * 1000;
  const easingCss = Array.isArray(easing) ? cubic(easing) : easing;
  const frames = normalizeKeyframes(keyframes);

  cancelAnimations(elements);

  const animations = elements.map((el, i) => {
    const d =
      typeof delay === "function" ? delay(i, elements.length) : delay * 1000;

    return el.animate(frames, {
      duration: durationMs,
      delay: d,
      easing: easingCss,
      fill: "forwards",
    });
  });

  return {
    finished: Promise.all(
      animations.map((a) => a.finished.catch(() => undefined)),
    ).then(() => undefined),
    animations,
  };
}

function clearInline(el: HTMLElement): void {
  el.style.cssText = "";
}

function navPillTargets(nav: HTMLElement): HTMLElement[] {
  return [
    ...nav.querySelectorAll<HTMLElement>(".pill, .theme-picker .picker"),
  ];
}

async function pillsIn(els: HTMLElement[], interval = 0.01): Promise<void> {
  const list = [...els];
  if (!list.length) return;

  await animate(
    list,
    {
      opacity: [0, 1],
      filter: ["blur(5px)", "blur(0)"],
      scale: [1.1, 1],
    },
    {
      delay: stagger(interval, { start: 0.025, from: "first" }),
      duration: 0.5,
      easing: [0, 0.79, 0.27, 1],
    },
  ).finished;

  list.forEach((el) => {
    el.classList.add("ready");
    clearInline(el);
  });
}

async function pillsOut(els: HTMLElement[], interval = 0.008): Promise<void> {
  const list = [...els];
  if (!list.length) return;

  await animate(
    list,
    {
      opacity: [1, 0],
      filter: ["blur(0)", "blur(8px)"],
      scale: [1, 0.8],
    },
    {
      delay: stagger(interval, { from: "first", easing: "ease-in" }),
      duration: 0.35,
      easing: [0.57, 0, 0, 1],
    },
  ).finished;
}

async function sectionPillsIn(
  els: HTMLElement[],
  interval = 0.05,
): Promise<void> {
  await pillsIn(els, interval);
}

async function sectionPillsOut(
  els: HTMLElement[],
  interval = 0.05,
): Promise<void> {
  const list = [...els];
  if (!list.length) return;

  await animate(
    list,
    {
      opacity: [1, 0],
      filter: ["blur(0)", "blur(8px)"],
      scale: [1, 0.8],
    },
    {
      delay: stagger(interval ?? 0.012, { from: "first", easing: "ease-in" }),
      duration: 0.45,
      easing: [0.57, 0, 0, 1],
    },
  ).finished;
}

function resetSection(section: HTMLElement): void {
  const pills = section.querySelectorAll<HTMLElement>(".pill");
  cancelAnimations(section);
  cancelAnimations(pills);

  pills.forEach((pill) => {
    clearInline(pill);
    pill.classList.remove("ready");
  });

  section.classList.remove("visible");
  clearInline(section);
  section.style.height = "0px";
  section.style.visibility = "hidden";
  section.style.overflow = "hidden";
  section.style.opacity = "1";
}

type InitNavOptions = {
  nav: HTMLElement;
  header: HTMLElement;
  openButton?: HTMLButtonElement | null;
  onClosed?: () => void;
};

export type NavController = {
  open: () => Promise<void>;
  close: () => Promise<void>;
  toggle: () => void;
  syncActive: () => void;
  destroy: () => void;
};

export function initNav({
  nav,
  header,
  openButton,
  onClosed,
}: InitNavOptions): NavController {
  const closeBackdrop = nav.querySelector<HTMLElement>(".nav-close");
  const closeButton = nav.querySelector<HTMLButtonElement>("#btn-close");
  const homeButton = nav.querySelector<HTMLElement>("#btn-home");
  const projectsToggle = nav.querySelector<HTMLElement>(
    '[aria-label="Show projects"]',
  );
  const contactToggle = nav.querySelector<HTMLElement>(
    '[aria-label="Show contact info"]',
  );
  const themeToggle = nav.querySelector<HTMLElement>(
    '[aria-label="Show theme picker"]',
  );
  const themeRoot = nav.querySelector<HTMLElement>(".theme");
  const projectsSection = projectsToggle
    ?.closest("li")
    ?.querySelector<HTMLElement>(".section");
  const contactSection = contactToggle
    ?.closest("li")
    ?.querySelector<HTMLElement>(".section");

  let open = false;
  let animating = false;
  let projectsOpen = false;
  let contactOpen = false;
  let themeOpen = false;
  let projectsAnimating = false;
  let contactAnimating = false;
  let themeAnimating = false;
  let navEpoch = 0;

  function setNavAnimating(v: boolean): void {
    animating = v;
    nav.classList.toggle("nav--animating", v);
  }

  function syncLabelsAndActive(): void {
    const path = window.location.pathname;

    if (projectsToggle) {
      projectsToggle.setAttribute(
        "aria-label",
        projectsOpen ? "Hide projects" : "Show projects",
      );
      projectsToggle.classList.toggle(
        "active",
        projectsOpen || path.includes("project"),
      );
    }

    if (contactToggle) {
      contactToggle.setAttribute(
        "aria-label",
        contactOpen ? "Hide contact info" : "Show contact info",
      );
      contactToggle.classList.toggle("active", contactOpen);
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        themeOpen ? "Hide theme picker" : "Show theme picker",
      );
      themeToggle.classList.toggle("active", themeOpen);
    }

    function pathMatchesHref(href: string): boolean {
      if (href === "/" || href === "") return path === "/";
      if (href === "/about") {
        return path === "/about" || path.startsWith("/about/");
      }
      if (href === "/logbook") {
        return path === "/logbook" || path.startsWith("/logbook/");
      }
      const token = href.replace(/^\/project\//, "").replace(/^\//, "");
      return Boolean(token) && path.includes(token);
    }

    nav
      .querySelectorAll<HTMLAnchorElement>(":scope > ul > li > a.pill")
      .forEach((link) => {
        link.classList.toggle(
          "active",
          pathMatchesHref(link.getAttribute("href") || ""),
        );
      });

    nav.querySelectorAll<HTMLAnchorElement>(".section a.pill").forEach((link) => {
      link.classList.toggle(
        "active",
        pathMatchesHref(link.getAttribute("href") || ""),
      );
    });
  }

  function resetAllSections(): void {
    projectsOpen = false;
    contactOpen = false;
    projectsAnimating = false;
    contactAnimating = false;
    nav.querySelectorAll<HTMLElement>(".section").forEach(resetSection);
  }

  function resetThemeTray(): void {
    themeOpen = false;
    themeAnimating = false;
    if (!themeRoot) return;
    cancelAnimations(themeRoot);
    cancelAnimations(themeRoot.querySelectorAll(".theme-item"));
    themeRoot.style.display = "none";
    clearInline(themeRoot);
    themeRoot
      .querySelectorAll<HTMLElement>(".theme-item")
      .forEach((item) => clearInline(item));
  }

  async function openNav(): Promise<void> {
    if (open) return;
    const epoch = ++navEpoch;
    open = true;
    setNavAnimating(true);

    header.classList.add("header--nav-open");
    nav.classList.add("nav--open");
    nav.style.display = "flex";

    resetAllSections();
    resetThemeTray();

    const targets = navPillTargets(nav);
    cancelAnimations(targets);
    cancelAnimations(closeBackdrop);

    targets.forEach((el) => {
      el.style.opacity = "0";
    });
    if (closeBackdrop) closeBackdrop.style.opacity = "0";

    if (closeBackdrop) {
      animate(closeBackdrop, { opacity: [0, 1] }, { duration: 0.3 });
    }

    await pillsIn(targets);

    if (epoch !== navEpoch) return;

    setNavAnimating(false);
    homeButton?.focus({ preventScroll: true });
    syncLabelsAndActive();
  }

  async function closeNav(): Promise<void> {
    if (!open) return;
    const epoch = ++navEpoch;
    open = false;
    setNavAnimating(true);

    header.classList.remove("header--nav-open");

    const targets = navPillTargets(nav);
    if (closeBackdrop) {
      animate(closeBackdrop, { opacity: [1, 0] }, { duration: 0.4 });
    }
    await pillsOut(targets);

    if (epoch !== navEpoch) return;

    nav.style.display = "none";
    resetAllSections();
    resetThemeTray();

    nav.classList.remove("nav--open");
    if (closeBackdrop) clearInline(closeBackdrop);
    targets.forEach((el) => {
      clearInline(el);
      el.classList.remove("ready");
    });

    setNavAnimating(false);
    syncLabelsAndActive();
    openButton?.focus({ preventScroll: true });
    onClosed?.();
  }

  function toggleNav(): void {
    if (open) void closeNav();
    else void openNav();
  }

  async function openSection(
    section: HTMLElement | null | undefined,
    kind: "projects" | "contact",
  ): Promise<void> {
    if (!section) return;
    if (kind === "projects") {
      if (projectsAnimating) return;
      projectsAnimating = true;
    } else {
      if (contactAnimating) return;
      contactAnimating = true;
    }

    const pills = [...section.querySelectorAll<HTMLElement>(".pill")];
    cancelAnimations(section);
    cancelAnimations(pills);

    section.style.overflow = "hidden";
    section.style.visibility = "hidden";
    section.style.height = "auto";
    const height = section.scrollHeight;
    section.style.height = "0px";
    section.style.opacity = "1";
    section.style.visibility = "visible";
    section.classList.add("visible");

    pills.forEach((pill) => {
      clearInline(pill);
      pill.style.opacity = "0";
    });

    const heightAnim = animate(
      section,
      { opacity: [1, 1], height: [0, height] },
      { duration: 0.6, easing: [0, 0.79, 0.27, 1] },
    );

    void sectionPillsIn(pills, 0.05);
    await heightAnim.finished;

    if (
      (kind === "projects" && projectsOpen) ||
      (kind === "contact" && contactOpen)
    ) {
      cancelAnimations(section);
      section.style.height = "auto";
      section.style.overflow = "visible";
      section.style.opacity = "1";
    }

    if (kind === "projects") projectsAnimating = false;
    else contactAnimating = false;

    syncLabelsAndActive();
  }

  async function closeSection(
    section: HTMLElement | null | undefined,
    kind: "projects" | "contact",
  ): Promise<void> {
    if (!section) return;
    if (kind === "projects") {
      if (projectsAnimating) return;
      projectsAnimating = true;
    } else {
      if (contactAnimating) return;
      contactAnimating = true;
    }

    const pills = [...section.querySelectorAll<HTMLElement>(".pill")];
    section.style.overflow = "hidden";

    const fromHeight = section.getBoundingClientRect().height;
    section.style.height = `${fromHeight}px`;
    cancelAnimations(section);

    animate(section, { opacity: [1, 0] }, { duration: 0.3 });
    void sectionPillsOut(pills, 0.05);

    await animate(
      section,
      { height: [fromHeight, 0] },
      { duration: 0.6, easing: [0.79, 0.01, 0.13, 0.99] },
    ).finished;

    const stillClosed =
      (kind === "projects" && !projectsOpen) ||
      (kind === "contact" && !contactOpen);

    if (stillClosed) {
      resetSection(section);
    }

    if (kind === "projects") projectsAnimating = false;
    else contactAnimating = false;

    syncLabelsAndActive();
  }

  function toggleSection(kind: "projects" | "contact"): void {
    if (!open || animating) return;

    if (kind === "projects") {
      if (projectsAnimating) return;
      projectsOpen = !projectsOpen;
      if (projectsOpen) void openSection(projectsSection, "projects");
      else void closeSection(projectsSection, "projects");
    } else {
      if (contactAnimating) return;
      contactOpen = !contactOpen;
      if (contactOpen) void openSection(contactSection, "contact");
      else void closeSection(contactSection, "contact");
    }
  }

  async function openTheme(): Promise<void> {
    if (!themeRoot || themeAnimating) return;
    themeAnimating = true;

    const items = [
      ...themeRoot.querySelectorAll<HTMLElement>(".theme-item"),
    ];
    cancelAnimations(items);
    cancelAnimations(themeRoot);

    themeRoot.style.opacity = "0.5";
    themeRoot.style.filter = "blur(5px)";
    themeRoot.style.transform = "scale(1.075)";
    items.forEach((item) => {
      item.style.opacity = "0";
      item.style.filter = "blur(5px)";
      item.style.transform = "scale(1.075)";
    });

    themeRoot.style.display = "flex";
    void themeRoot.offsetWidth;

    animate(
      items,
      {
        opacity: [0, 1],
        scale: [1.075, 1],
        filter: ["blur(5px)", "blur(0)"],
      },
      { delay: stagger(0.01, { start: 0.05 }), duration: 0.3 },
    );

    await animate(
      themeRoot,
      {
        opacity: [0.5, 1],
        scale: [1.075, 1],
        filter: ["blur(5px)", "blur(0)"],
      },
      { duration: 0.2 },
    ).finished;

    themeAnimating = false;
    syncLabelsAndActive();
  }

  async function closeTheme(): Promise<void> {
    if (!themeRoot || themeAnimating) return;
    themeAnimating = true;

    const items = themeRoot.querySelectorAll(".theme-item");

    animate(
      items,
      {
        opacity: [1, 0],
        filter: ["blur(0)", "blur(5px)"],
      },
      { delay: stagger(0.01, { from: "last" }), duration: 0.3 },
    );

    await animate(
      themeRoot,
      {
        opacity: [1, 0],
        filter: ["blur(0)", "blur(5px)"],
      },
      { duration: 0.4 },
    ).finished;

    themeRoot.style.display = "none";
    clearInline(themeRoot);
    items.forEach((item) => {
      if (item instanceof HTMLElement) clearInline(item);
    });
    themeAnimating = false;
    syncLabelsAndActive();
  }

  function toggleThemePicker(e?: Event): void {
    if (!open || animating || themeAnimating) return;

    if (e?.type === "keydown") {
      const ke = e as KeyboardEvent;
      const isSpaceOrEnter = ke.code === "Space" || ke.code === "Enter";
      if (!isSpaceOrEnter) return;
      e.preventDefault();
    }

    themeOpen = !themeOpen;
    if (themeOpen) {
      void openTheme();
      nav.querySelector<HTMLElement>(".theme-button")?.focus();
    } else {
      void closeTheme();
    }
  }

  function onWindowKeydown(e: KeyboardEvent): void {
    if (e.key === "Escape") {
      if (!open) return;
      e.preventDefault();
      void closeNav();
      return;
    }

    if (e.key === "Tab" && open) {
      const first = homeButton;
      const last = closeButton;
      if (!first || !last) return;
      if (document.activeElement === first && e.shiftKey) {
        e.preventDefault();
        last.focus();
      } else if (document.activeElement === last && !e.shiftKey) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function onCloseClick(): void {
    if (open) void closeNav();
  }

  function onProjectsClick(): void {
    toggleSection("projects");
  }

  function onContactClick(): void {
    toggleSection("contact");
  }

  function onNavLinkClick(e: Event): void {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a.pill");
    if (!link || !nav.contains(link)) return;
    if (open) void closeNav();
  }

  window.addEventListener("keydown", onWindowKeydown);
  closeBackdrop?.addEventListener("click", onCloseClick);
  closeButton?.addEventListener("click", onCloseClick);
  homeButton?.addEventListener("click", onCloseClick);
  projectsToggle?.addEventListener("click", onProjectsClick);
  contactToggle?.addEventListener("click", onContactClick);
  themeToggle?.addEventListener("click", toggleThemePicker);
  themeToggle?.addEventListener("keydown", toggleThemePicker);
  nav.addEventListener("click", onNavLinkClick);

  resetAllSections();
  resetThemeTray();
  syncLabelsAndActive();

  return {
    open: openNav,
    close: closeNav,
    toggle: toggleNav,
    syncActive: syncLabelsAndActive,
    destroy() {
      window.removeEventListener("keydown", onWindowKeydown);
      closeBackdrop?.removeEventListener("click", onCloseClick);
      closeButton?.removeEventListener("click", onCloseClick);
      homeButton?.removeEventListener("click", onCloseClick);
      projectsToggle?.removeEventListener("click", onProjectsClick);
      contactToggle?.removeEventListener("click", onContactClick);
      themeToggle?.removeEventListener("click", toggleThemePicker);
      themeToggle?.removeEventListener("keydown", toggleThemePicker);
      nav.removeEventListener("click", onNavLinkClick);
    },
  };
}

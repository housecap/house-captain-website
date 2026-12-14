const EASING_RISE = [0, 0.79, 0.27, 1] as const;
const EASING_TITLE = [0, 0.79, 0.67, 1] as const;

export type EntrancePresetName =
  | "content"
  | "rise"
  | "fade"
  | "hero"
  | "studioTitle"
  | "words";

type EntranceOptions = {
  preset?: EntrancePresetName;
  keyframes?: Keyframe[] | PropertyIndexedKeyframes;
  duration?: number;
  delay?: number;
  stagger?: number;
  staggerStart?: number;
  staggerEasing?: "ease-in";
  easing?: number[] | string;
  maxItems?: number;
};

export const PRESETS: Record<EntrancePresetName, EntranceOptions> = {
  content: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
      transform: ["translateY(1.5rem)", "translateY(0)"],
    },
    duration: 0.9,
    stagger: 0.045,
    staggerStart: 0.15,
    easing: [...EASING_RISE],
    maxItems: 10,
  },
  rise: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
      transform: ["translateY(20px)", "translateY(0)"],
    },
    duration: 0.8,
    stagger: 0.1,
    staggerStart: 0.3,
    easing: [...EASING_RISE],
  },
  fade: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
    },
    duration: 0.5,
    stagger: 0.05,
    staggerStart: 0.1,
    staggerEasing: "ease-in",
    easing: "ease",
  },
  hero: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
      transform: ["translateY(20px)", "translateY(0)"],
    },
    duration: 0.8,
    delay: 0.2,
    easing: [...EASING_RISE],
  },
  studioTitle: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
      transform: ["translateY(16px)", "translateY(0)"],
    },
    duration: 1.25,
    stagger: 0.1,
    staggerStart: 0.2,
    easing: [...EASING_TITLE],
  },
  words: {
    keyframes: {
      opacity: [0, 1],
      filter: ["blur(8px)", "blur(0)"],
    },
    duration: 0.45,
    stagger: 0.005,
    staggerStart: 0.2,
    easing: "ease",
  },
};

function cubic(bezier: number[]): string {
  return `cubic-bezier(${bezier.join(",")})`;
}

function easeInQuad(t: number): number {
  return t * t;
}

function staggerDelay(
  interval: number,
  { start = 0, easing }: { start?: number; easing?: "ease-in" } = {},
): (i: number, total: number) => number {
  return (i, total) => {
    let delaySec: number;
    if (easing === "ease-in" && total > 1) {
      const progress = i / (total - 1);
      delaySec = start + easeInQuad(progress) * interval * (total - 1);
    } else {
      delaySec = start + i * interval;
    }
    return delaySec * 1000;
  };
}

function toElements(
  target:
    | string
    | Element
    | Element[]
    | NodeListOf<Element>
    | null
    | undefined,
): Element[] {
  if (!target) return [];
  if (typeof target === "string") return [...document.querySelectorAll(target)];
  if (target instanceof Element) return [target];
  return [...target];
}

export function runEntrance(
  target:
    | string
    | Element
    | Element[]
    | NodeListOf<Element>
    | null
    | undefined,
  options: EntranceOptions = {},
): () => void {
  const base = options.preset ? PRESETS[options.preset] : null;
  const cfg: EntranceOptions = { ...base, ...options };
  delete cfg.preset;

  let elements = toElements(target);
  if (cfg.maxItems != null) elements = elements.slice(0, cfg.maxItems);
  if (elements.length === 0) return () => {};

  const durationMs = (cfg.duration ?? 0.3) * 1000;
  const easingCss = Array.isArray(cfg.easing)
    ? cubic(cfg.easing)
    : (cfg.easing ?? "ease");

  const delayFn =
    cfg.stagger != null
      ? staggerDelay(cfg.stagger, {
          start: cfg.staggerStart ?? 0,
          easing: cfg.staggerEasing,
        })
      : null;

  const fixedDelayMs = (cfg.delay ?? 0) * 1000;
  const keyframes = cfg.keyframes;
  if (!keyframes) return () => {};

  let active = true;
  const animations: Animation[] = [];
  const promoteTimers: number[] = [];

  for (let i = 0; i < elements.length; i += 1) {
    const el = elements[i];
    if (!(el instanceof HTMLElement)) continue;

    el.getAnimations().forEach((a) => a.cancel());
    el.style.opacity = "0";

    const delay =
      delayFn != null ? delayFn(i, elements.length) : fixedDelayMs;

    const promote = (): void => {
      if (!active) return;
      el.style.willChange = "opacity, transform";
    };

    if (delay > 0) {
      promoteTimers.push(window.setTimeout(promote, delay));
    } else {
      promote();
    }

    const animation = el.animate(keyframes, {
      duration: durationMs,
      delay,
      easing: easingCss,
      fill: "forwards",
    });

    void animation.finished
      .then(() => {
        if (!active) return;
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
        el.style.willChange = "auto";
        animation.cancel();
      })
      .catch(() => {
        if (!active) return;
        el.style.willChange = "auto";
      });

    animations.push(animation);
  }

  return () => {
    active = false;
    promoteTimers.forEach((id) => window.clearTimeout(id));
    animations.forEach((a) => a.cancel());
    elements.forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      el.style.opacity = "";
      el.style.transform = "";
      el.style.filter = "";
      el.style.willChange = "";
    });
  };
}

export function initContentAnimate(root: ParentNode = document): () => void {
  if (typeof root.querySelectorAll !== "function") return () => {};

  let nodes = [
    ...root.querySelectorAll(".content .content-animate, .content .entrance"),
  ];

  if (
    nodes.length === 0 &&
    root instanceof Element &&
    root.classList.contains("content")
  ) {
    nodes = [...root.querySelectorAll(".content-animate, .entrance")];
  }

  return runEntrance(nodes, { preset: "content" });
}

export function initLogbookEntryEntrance(root: ParentNode = document): () => void {
  const cleanups: Array<() => void> = [];

  const firstImage = root.querySelector(
    ".logbook-cards__item .image, .logbook-cards__item .entrance",
  );
  if (firstImage) {
    cleanups.push(runEntrance(firstImage, { preset: "rise" }));
  }

  const firstEntry = root.querySelector(".logbook-cards__item");
  if (firstEntry) {
    const text = firstEntry.querySelectorAll(
      ".logbook-card__title, .logbook-card__meta",
    );
    cleanups.push(runEntrance(text, { preset: "fade" }));
  }

  return () => cleanups.forEach((fn) => fn());
}

export function initHomeProjectsEntrance(root: ParentNode = document): () => void {
  const items = root.querySelectorAll("ul.project-cards > li");
  return runEntrance(items, { preset: "rise" });
}

export function initLogHeroEntrance(root: ParentNode = document): () => void {
  const hero =
    root.querySelector("main > .image.entrance, main > .image") ??
    root.querySelector("main > .image");
  if (!hero) return () => {};
  return runEntrance(hero, { preset: "hero" });
}

export function initStudioTitleEntrance(root: ParentNode = document): () => void {
  const spans = root.querySelectorAll(".title__brand > span");
  return runEntrance(spans, { preset: "studioTitle" });
}

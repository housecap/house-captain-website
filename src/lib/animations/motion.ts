function cubic(bezier: number[]): string {
  return `cubic-bezier(${bezier.join(",")})`;
}

function cubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): (t: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t: number): number => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number): number => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t: number): number => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const xEst = sampleX(t) - x;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= xEst / d;
    }
    return sampleY(t);
  };
}

const EASE_IN = cubicBezier(0.42, 0, 1, 1);

function resolveFromIndex(
  from: number | "first" | "last" | "center",
  total: number,
): number {
  if (typeof from === "number") return from;
  if (from === "last") return Math.max(total - 1, 0);
  if (from === "center") return (total - 1) / 2;
  return 0;
}

function resolveStaggerEasing(
  easing: "ease-in" | ((t: number) => number),
): (t: number) => number {
  if (typeof easing === "function") return easing;
  return EASE_IN;
}

export function stagger(
  interval: number,
  {
    start = 0,
    from = "first",
    easing,
  }: {
    start?: number;
    from?: number | "first" | "last" | "center";
    easing?: "ease-in" | ((t: number) => number);
  } = {},
): (i: number, total: number) => number {
  return (i, total) => {
    const fromIndex = resolveFromIndex(from, total);
    const distance = Math.abs(fromIndex - i);
    let delay = interval * distance;

    if (easing && total > 0) {
      const max = total * interval;
      if (max > 0) {
        delay = resolveStaggerEasing(easing)(delay / max) * max;
      }
    }

    return (start + delay) * 1000;
  };
}

export type AnimateTarget =
  | string
  | Element
  | Element[]
  | NodeListOf<Element>
  | HTMLElement[];

export type MotionKeyframes = Record<string, unknown>;

export type AnimateOptions = {
  duration?: number;
  delay?: number | ((index: number, total: number) => number);
  easing?: string | number[];
};

function toElements(target: AnimateTarget): Element[] {
  if (typeof target === "string") return [...document.querySelectorAll(target)];
  if (target instanceof Element) return [target];
  return [...target];
}

export function cancelAnimations(
  target: AnimateTarget | null | undefined,
): void {
  if (target == null) return;
  toElements(target).forEach((el) => {
    el.getAnimations().forEach((animation) => {
      try {
        animation.commitStyles();
      } catch {
        /* element may not support commitStyles mid-state */
      }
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

export function animate(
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

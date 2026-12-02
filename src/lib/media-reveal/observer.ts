const THRESHOLD = 0.15;

let observer: IntersectionObserver | null = null;
const callbacks = new Map<Element, () => void>();

function getObserver(): IntersectionObserver | null {
  if (typeof window === "undefined") return null;
  if (observer) return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio <= THRESHOLD) continue;
        if (!callbacks.has(entry.target)) continue;
        const cb = callbacks.get(entry.target);
        observer?.unobserve(entry.target);
        callbacks.delete(entry.target);
        cb?.();
      }
    },
    { threshold: THRESHOLD },
  );

  return observer;
}

export function observe(el: Element, onInView: () => void): void {
  const obs = getObserver();
  if (!obs) {
    onInView();
    return;
  }
  callbacks.set(el, onInView);
  obs.observe(el);
}

export function unobserve(el: Element): void {
  if (!callbacks.has(el)) return;
  observer?.unobserve(el);
  callbacks.delete(el);
}

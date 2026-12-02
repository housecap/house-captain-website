import {
  getCursorMode,
  hideCursor,
  subscribeCursor,
  type CursorMode,
} from "./controller";

const LERP = 0.1;
const SETTLE = 0.5;

function lerp(a: number, b: number, t = LERP): number {
  return Number(((1 - t) * a + t * b).toFixed(2));
}

export function canUseCursor(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
    return false;
  }
  return !(
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0
  );
}

export function mountCursor(node: HTMLElement): () => void {
  if (!canUseCursor()) return () => {};

  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let hasPoint = false;
  let raf = 0;
  let active = false;

  const applyTransform = (): void => {
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const stopLoop = (): void => {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const tick = (): void => {
    x = lerp(x, targetX);
    y = lerp(y, targetY);
    applyTransform();

    const settled =
      Math.abs(x - targetX) < SETTLE && Math.abs(y - targetY) < SETTLE;

    if (!active && settled) {
      raf = 0;
      return;
    }

    raf = requestAnimationFrame(tick);
  };

  const startLoop = (): void => {
    if (raf) return;
    raf = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent): void => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!hasPoint) {
      x = targetX;
      y = targetY;
      applyTransform();
      hasPoint = true;
    }
    if (active) startLoop();
  };

  const onUp = (): void => {
    hideCursor();
  };

  const syncLabel = (next: CursorMode): void => {
    if (next) {
      active = true;
      node.className = `cursor ${next}`;
      requestAnimationFrame(() => {
        if (getCursorMode()) {
          node.classList.add("cursor--visible");
        }
      });
      startLoop();
      return;
    }

    active = false;
    node.classList.remove("cursor--visible");
    if (hasPoint) startLoop();
  };

  const unsubscribe = subscribeCursor(syncLabel);

  document.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);

  return () => {
    unsubscribe();
    document.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    stopLoop();
    hideCursor();
    node.className = "cursor";
    node.style.transform = "";
  };
}

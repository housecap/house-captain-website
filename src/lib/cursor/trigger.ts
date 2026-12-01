import { hideCursor, showCursor } from "./controller";

export type BindCursorTriggerOptions = {
  mode: "open" | "read";
  activeClass: string;
  activeTarget?: HTMLElement;
};

export function bindCursorTrigger(
  el: HTMLElement,
  opts: BindCursorTriggerOptions,
): () => void {
  const activeTarget = opts.activeTarget ?? el;

  const onEnter = (): void => {
    activeTarget.classList.add(opts.activeClass);
    showCursor(opts.mode);
  };

  const onLeave = (): void => {
    activeTarget.classList.remove(opts.activeClass);
    hideCursor();
  };

  el.addEventListener("mouseenter", onEnter);
  el.addEventListener("mouseleave", onLeave);

  return () => {
    onLeave();
    el.removeEventListener("mouseenter", onEnter);
    el.removeEventListener("mouseleave", onLeave);
  };
}

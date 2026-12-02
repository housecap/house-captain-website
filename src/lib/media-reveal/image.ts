import { observe, unobserve } from "./observer";

export type InitImageOptions = {
  src?: string;
  observe?: boolean;
  isInView?: boolean;
};

export function initImage(
  root: HTMLElement,
  opts: InitImageOptions = {},
): () => void {
  const img =
    root.querySelector<HTMLImageElement>("img.image-src") ||
    root.querySelector<HTMLImageElement>("img");
  if (!img) return () => {};

  const url =
    opts.src || img.getAttribute("data-src") || img.getAttribute("src");
  if (!url) return () => {};

  const shouldObserve = opts.observe !== false;
  let assigned = false;

  const markReady = (): void => {
    requestAnimationFrame(() => {
      root.classList.add("image--ready");
    });
  };

  const onLoad = (): void => {
    img.removeEventListener("load", onLoad);
    markReady();
  };

  const assignSrc = (): void => {
    if (assigned) return;
    assigned = true;

    root.classList.add("image--observed");
    img.addEventListener("load", onLoad);

    if (img.getAttribute("src") !== url) {
      img.src = url;
    }

    if (img.complete) onLoad();
  };

  if (!shouldObserve || opts.isInView) {
    assignSrc();
  } else {
    observe(root, assignSrc);
  }

  return () => {
    unobserve(root);
    img.removeEventListener("load", onLoad);
  };
}

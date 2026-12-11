import { animate, stagger } from "./motion";

const MOBILE_MQ = "(max-width: 899px)";
const TITLE_EASE = [0, 0.79, 0.67, 1] as const;

function animateInTitle(spans: Element[]): void {
  if (!spans.length) return;
  animate(
    spans,
    {
      opacity: [0, 1],
      transform: ["translateY(10%)", "translateY(0)"],
      filter: ["blur(8px)", "blur(0)"],
    },
    {
      duration: 0.7,
      delay: stagger(0.05, { start: 0.1, easing: "ease-in" }),
      easing: [...TITLE_EASE],
    },
  );
}

export function initLogbookTitle(root: ParentNode = document): () => void {
  const stickyTitle = root.querySelector<HTMLElement>(".content-title-src");
  const bigSpans = [...root.querySelectorAll(".anim-title .title__glyphs > span")];
  const stickySpans = [...root.querySelectorAll(".content-title-src > span")];
  const mobileQuery = window.matchMedia(MOBILE_MQ);
  let stickyShown = false;
  let nearTop = true;

  const isMobile = (): boolean => mobileQuery.matches;

  const showSticky = (): void => {
    if (!stickyTitle || stickyShown) return;
    stickyShown = true;
    stickySpans.forEach((span) => {
      if (span instanceof HTMLElement) span.style.opacity = "0";
    });
    stickyTitle.style.visibility = "visible";
    animateInTitle(stickySpans);
    animate(bigSpans, { opacity: [1, 0] }, { duration: 0.3 });
  };

  const hideSticky = (): void => {
    if (!stickyTitle || !stickyShown) return;
    stickyShown = false;
    animate(
      stickySpans,
      {
        opacity: [1, 0],
        transform: ["translateY(0%)", "translateY(10%)"],
        filter: ["blur(0)", "blur(8px)"],
      },
      {
        duration: 0.5,
        delay: stagger(0.035, { start: 0.1, easing: "ease-in" }),
        easing: [...TITLE_EASE],
      },
    );
    animateInTitle(bigSpans);
  };

  const onScrollNearTop = (isNearTop: boolean): void => {
    if (isMobile()) return;
    if (isNearTop) {
      if (stickyShown) hideSticky();
      return;
    }
    showSticky();
  };

  const syncScroll = (): void => {
    const threshold = window.innerHeight * 0.3;
    const next = window.scrollY <= threshold;
    if (next === nearTop) return;
    nearTop = next;
    onScrollNearTop(nearTop);
  };

  animateInTitle(bigSpans);

  window.addEventListener("scroll", syncScroll, { passive: true });
  syncScroll();

  return () => {
    window.removeEventListener("scroll", syncScroll);
  };
}

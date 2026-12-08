const BOTTOM_VIEWPORT_FACTOR = 1.33;
const ENTER_DELAY_MS = 250;

export function initProjectTitle(root: ParentNode = document): () => void {
  const metaNode = root.querySelector<HTMLElement>(".entry-info__meta");
  if (!metaNode) return () => {};
  const meta: HTMLElement = metaNode;

  const nextProject = document.querySelector<HTMLElement>(".next");
  let ready = false;
  let nearBottom = false;
  let bottomThreshold = 0;
  let observer: IntersectionObserver | null = null;

  function apply(): void {
    meta.classList.toggle("bottom", nearBottom || !ready);
  }

  function setNearBottom(next: boolean): void {
    if (next === nearBottom) return;
    nearBottom = next;
    apply();
  }

  function refreshThreshold(): void {
    if (nextProject) {
      bottomThreshold =
        nextProject.getBoundingClientRect().top +
        window.scrollY -
        window.innerHeight;
      return;
    }

    bottomThreshold =
      document.documentElement.scrollHeight -
      window.innerHeight * BOTTOM_VIEWPORT_FACTOR;
  }

  function onScroll(): void {
    setNearBottom(window.scrollY > bottomThreshold);
  }

  meta.classList.add("bottom");
  apply();

  const enterTimer = window.setTimeout(() => {
    ready = true;
    apply();
  }, ENTER_DELAY_MS);

  if (nextProject && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setNearBottom(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(nextProject);
  } else {
    refreshThreshold();
    window.addEventListener("resize", refreshThreshold, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  return () => {
    window.clearTimeout(enterTimer);
    observer?.disconnect();
    window.removeEventListener("resize", refreshThreshold);
    window.removeEventListener("scroll", onScroll);
  };
}

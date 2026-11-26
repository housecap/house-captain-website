"use client";

import { useEffect, useState } from "react";

const SCROLL_TOP_THRESHOLD = 10;

type UseHeaderScrollOptions = {
  scrollTargetSelector?: string;
  threshold?: number;
};

export function useHeaderScroll({
  scrollTargetSelector = "#scroll-target",
  threshold = SCROLL_TOP_THRESHOLD,
}: UseHeaderScrollOptions = {}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  function onArrowClick() {
    if (!scrolled) {
      const el = document.querySelector(scrollTargetSelector);
      if (!(el instanceof HTMLElement)) return;

      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY,
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  const arrowLabel = scrolled ? "Scroll to top" : "Scroll to content";

  return { scrolled, arrowLabel, onArrowClick };
}

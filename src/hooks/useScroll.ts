import { useEffect, useState } from "react";



export default function useScroll() {
  const [isScrolled, setIsScrolled] = useState(false);
  const SCROLL_TOP_THRESHOLD = 10;
  const SCROLL_TARGET_SELECTOR = "#scroll-target";
  
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_TOP_THRESHOLD);
    }
    onScroll();

    const startListening = () => {
      window.addEventListener("scroll", onScroll);
    }

    startListening();

    const stopListening = () => {
      console.log("Removing scroll listener");

      window.removeEventListener("scroll", onScroll);
    }
    return stopListening;

  }, []);


  function onArrowClick() {
    if(!isScrolled) {
      const scrollTargetEl = document.querySelector(SCROLL_TARGET_SELECTOR);
      if (!(scrollTargetEl instanceof HTMLElement)) return;

      window.scrollTo({
        top: scrollTargetEl.getBoundingClientRect().top + window.scrollY,
        behavior: "smooth"
      });
      return;
    }

    window.scrollTo( {
      top: 0,
      behavior: "smooth"
    });
  }

  const arrowLabel = isScrolled ? "Scroll to top" : "Scroll to content";

  return { isScrolled, arrowLabel, onArrowClick }
}
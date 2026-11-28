"use client";

import useScroll from "@/hooks/useScroll";
import { createContext, ReactElement, ReactNode } from "react";

type ScrollContextValue = {
  isScrolled: boolean;
  arrowLabel: string;
  onArrowClick: () => void;
};

type ScrollProviderProps = {
  children: ReactNode;
}

export const ScrollContext = createContext<ScrollContextValue | null>(null);

export function ScrollProvider({
  children,
}: ScrollProviderProps): ReactElement {
  const scroll: ScrollContextValue = useScroll();

  return (
    <ScrollContext.Provider value={scroll}>
      {children}
    </ScrollContext.Provider>
  )
}

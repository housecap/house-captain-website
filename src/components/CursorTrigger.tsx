"use client";

import { bindCursorTrigger } from "@/lib/cursor";
import { useEffect, useRef, type ReactElement, type ReactNode } from "react";

type CursorTriggerProps = {
  mode: "open" | "read";
  activeClass: string;
  listenSelector?: string;
  activeOnRoot?: boolean;
  className?: string;
  children: ReactNode;
};

export default function CursorTrigger({
  mode,
  activeClass,
  listenSelector,
  activeOnRoot = false,
  className,
  children,
}: CursorTriggerProps): ReactElement {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const listen = listenSelector
      ? root.querySelector(listenSelector)
      : root;
    if (!(listen instanceof HTMLElement)) return;

    return bindCursorTrigger(listen, {
      mode,
      activeClass,
      activeTarget: activeOnRoot ? root : listen,
    });
  }, [mode, activeClass, listenSelector, activeOnRoot]);

  return (
    <div
      ref={rootRef}
      className={className}
      style={className ? undefined : { display: "contents" }}
    >
      {children}
    </div>
  );
}

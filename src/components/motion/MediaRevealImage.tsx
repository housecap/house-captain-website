"use client";

import { initImage } from "@/lib/media-reveal";
import { useEffect, useRef, type CSSProperties, type ReactElement } from "react";

type MediaRevealImageProps = {
  src: string;
  alt?: string;
  ratio?: number;
  className?: string;
  observe?: boolean;
};

export default function MediaRevealImage({
  src,
  alt = "",
  ratio,
  className,
  observe = true,
}: MediaRevealImageProps): ReactElement {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return initImage(root, { src, observe });
  }, [src, observe]);

  const classes = ["image", ratio != null ? "image--hasAspect" : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={rootRef}
      className={classes}
      style={
        ratio != null ? ({ "--ratio": ratio } as CSSProperties) : undefined
      }
    >
      <img className="image-src" data-src={src} alt={alt} />
    </div>
  );
}

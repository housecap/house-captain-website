"use client";

import { initProjectCard } from "@/lib/media-reveal";
import Link from "next/link";
import { useEffect, useRef, type ReactElement } from "react";

type ProjectCardRevealProps = {
  href: string;
  title: string;
  src: string;
};

export default function ProjectCardReveal({
  href,
  title,
  src,
}: ProjectCardRevealProps): ReactElement {
  const rootRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return initProjectCard(root);
  }, []);

  return (
    <Link ref={rootRef} href={href} className="project-card">
      <h2 className="project-card__title txt-display">
        <span>{title}</span>
      </h2>
      <div className="project-card__image">
        <div className="image">
          <img className="image-src" data-src={src} alt="" />
        </div>
      </div>
    </Link>
  );
}

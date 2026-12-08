"use client";

import { initProjectTitle } from "@/lib/animations/project-title";
import { useEffect, type ReactElement } from "react";

export default function ProjectTitleMotion(): ReactElement | null {
  useEffect(() => {
    const root = document.querySelector(".project-single");
    return initProjectTitle(root ?? document);
  }, []);
  return null;
}

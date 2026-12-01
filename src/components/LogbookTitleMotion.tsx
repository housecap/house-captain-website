"use client";

import { initLogbookTitle } from "@/lib/animations/logbook-title";
import { useEffect, type ReactElement } from "react";

export default function LogbookTitleMotion(): ReactElement | null {
  useEffect(() => {
    const root = document.querySelector(".logbook");
    return initLogbookTitle(root ?? document);
  }, []);
  return null;
}

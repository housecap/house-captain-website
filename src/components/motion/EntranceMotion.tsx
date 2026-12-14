"use client";

import {
  initHomeIntroAnimText,
  initProjectIntroAnimText,
} from "@/lib/animations/anim-text";
import {
  initContentAnimate,
  initHomeProjectsEntrance,
  initLogbookEntryEntrance,
  initLogHeroEntrance,
  initStudioTitleEntrance,
} from "@/lib/animations/content-animate";
import { useEffect, type ReactElement } from "react";

type EntranceMotionProps = {
  content?: boolean;
  studioTitle?: boolean;
  homeProjects?: boolean;
  logbookEntry?: boolean;
  logHero?: boolean;
  homeIntro?: boolean;
  projectIntro?: boolean;
};

export default function EntranceMotion({
  content = false,
  studioTitle = false,
  homeProjects = false,
  logbookEntry = false,
  logHero = false,
  homeIntro = false,
  projectIntro = false,
}: EntranceMotionProps): ReactElement | null {
  useEffect(() => {
    const stops: Array<() => void> = [];

    if (content) stops.push(initContentAnimate());
    if (studioTitle) stops.push(initStudioTitleEntrance());
    if (homeProjects) stops.push(initHomeProjectsEntrance());
    if (logbookEntry) stops.push(initLogbookEntryEntrance());
    if (logHero) stops.push(initLogHeroEntrance());
    if (homeIntro) stops.push(initHomeIntroAnimText());
    if (projectIntro) stops.push(initProjectIntroAnimText());

    return () => stops.forEach((stop) => stop());
  }, [
    content,
    studioTitle,
    homeProjects,
    logbookEntry,
    logHero,
    homeIntro,
    projectIntro,
  ]);

  return null;
}

"use client";
import { ScrollContext } from "@/context/ScrollContext";
import Link from "next/link";
import { useContext, type ReactElement } from "react";

type IntroLogoProps = {
  logoMarkup?: string | null;
};

export default function IntroLogo({
  logoMarkup,
}: IntroLogoProps): ReactElement | null {
  const scroll = useContext(ScrollContext);

  if (scroll === null) {
    throw new Error("Header must be rendered inside ScrollProvider");
  }

  if (!logoMarkup) return null;

  const { isScrolled } = scroll;

  return (
    <Link
      href="/"
      className={isScrolled ? "intro-logo intro-logo--scrolled" : "intro-logo"}
      aria-label="House Captain"
    >
      <span
        className="logo"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: logoMarkup }}
      />
    </Link>
  );
}

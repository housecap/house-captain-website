"use client";

import { useState, type ReactElement } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Nav from "@/components/Nav";

function getHeaderTitle(pathname: string): string {
  if (pathname === "/") return "Home";
  if (pathname === "/about" || pathname.startsWith("/about/")) return "About";
  if (pathname === "/logbook" || pathname.startsWith("/logbook/")) {
    return "Logbook";
  }
  if (pathname.startsWith("/project/")) return "Project";
  return "";
}

export default function SiteNavigation(): ReactElement {
  const pathname = usePathname();
  const title = getHeaderTitle(pathname);
  const [isNavOpen, setIsNavOpen] = useState(false);

  function openNav(): void {
    setIsNavOpen(true);
  }

  function closeNav(): void {
    setIsNavOpen(false);
  }

  return (
    <>
      <Header
        title={title}
        isNavOpen={isNavOpen}
        onNavOpen={openNav}
      />
      <Nav
        pathname={pathname}
        isNavOpen={isNavOpen}
        onNavClose={closeNav}
      />
    </>
  );
}

"use client";

import { useState, type ReactElement } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Nav from "@/components/Nav";

type NavProject = {
  name?: string | null;
  navTitle?: string | null;
  slug?: string | null;
};

type NavSocial = {
  _key?: string | null;
  text?: string | null;
  href?: string | null;
};

type SiteNavigationProps = {
  navProjects?: NavProject[];
  email?: string | null;
  socials?: NavSocial[];
};

function getHeaderTitle(pathname: string): string {
  if (pathname === "/") return "Home";
  if (pathname === "/studio" || pathname.startsWith("/studio/")) return "Studio";
  if (pathname === "/logbook" || pathname.startsWith("/logbook/")) {
    return "Logbook";
  }
  if (pathname.startsWith("/project/")) return "Project";
  return "";
}

export default function SiteNavigation({
  navProjects = [],
  email,
  socials = [],
}: SiteNavigationProps): ReactElement {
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
        navProjects={navProjects}
        email={email}
        socials={socials}
      />
    </>
  );
}

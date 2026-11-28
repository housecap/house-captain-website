"use client";

import { useState, type ReactElement } from "react";
import Header from "@/components/Header";
import Nav from "@/components/Nav";

export default function SiteNavigation(): ReactElement {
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
        title="Home" 
        isNavOpen={isNavOpen}
        onNavOpen={openNav}
      />
      <Nav
        isNavOpen={isNavOpen}
        onNavClose={closeNav}
      />
    </>
  );
}
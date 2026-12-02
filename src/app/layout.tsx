import "@/styles/main.scss";
import Footer from "@/components/Footer";
import SiteCursor from "@/components/SiteCursor";
import { ScrollProvider } from "@/context/ScrollContext";
import SiteNavigation from "@/components/SiteNavigation";
import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#BC3731",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="theme-none" suppressHydrationWarning>
        <ScrollProvider>
          <SiteNavigation />
          {children}
          <Footer />
          <SiteCursor />
        </ScrollProvider>
      </body>
    </html>
  );
}

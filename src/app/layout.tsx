import "@/styles/main.scss";
import Footer from "@/components/Footer";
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
      <body className="theme-none">
        <ScrollProvider>
          <SiteNavigation />
          <main>
            {children}
          </main>
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}

import "@/styles/main.scss";
import Footer from "@/components/Footer";
import SiteCursor from "@/components/SiteCursor";
import { ScrollProvider } from "@/context/ScrollContext";
import SiteNavigation from "@/components/SiteNavigation";
import { assetUrl, fetchSvgMarkup } from "@/lib/helpers";
import { rootMetadata } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { LAYOUT_QUERY } from "@/sanity/queries/settings";
import type { Viewport } from "next";

export const metadata = rootMetadata();

export const viewport: Viewport = {
  themeColor: "#7A0A0A",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const layout = await client.fetch(LAYOUT_QUERY);
  const settings = layout?.settings;
  const navProjects = layout?.navProjects ?? [];
  const socials = settings?.socials ?? [];
  const logoFooterMarkup = await fetchSvgMarkup(
    assetUrl(settings?.logoFooter?.asset),
  );

  return (
    <html lang="en">
      <body className="theme-none" suppressHydrationWarning>
        <ScrollProvider>
          <SiteNavigation
            navProjects={navProjects}
            email={settings?.email}
            socials={socials}
          />
          {children}
          <Footer
            copyright={settings?.copyright}
            email={settings?.email}
            socials={socials}
            logoMarkup={logoFooterMarkup}
          />
          <SiteCursor />
        </ScrollProvider>
      </body>
    </html>
  );
}

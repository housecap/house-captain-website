import "@/styles/main.scss";
import { ScrollProvider } from "@/context/ScrollContext";
import SiteNavigation from "@/components/SiteNavigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <body className="theme-red">
        <ScrollProvider>
          <SiteNavigation />
          <main>
            {children}
          </main>
        </ScrollProvider>
      </body>
    </html>
  );
}

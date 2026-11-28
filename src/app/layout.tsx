import Link from "next/link";
import Header from "@/components/Header";
import "@/styles/main.scss";
import { ScrollProvider } from "@/context/ScrollContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // const { isScrolled, arrowLabel, onArrowClick } = useScroll();

  return (
    <html lang="en">
      <body className="theme-red">
        <ScrollProvider>

          <Header title="Home" />
          <main>
            {children}
          </main>
        </ScrollProvider>

      </body>
    </html>
  );
}

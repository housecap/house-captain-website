import Link from "next/link";
import Header from "@/components/Header";
import "@/styles/main.scss";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="theme-red">
        <Header title="Home" />
        <main>
          {children}
          <ul id="scroll-target" className="projects">
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </main>
      </body>
    </html>
  );
}

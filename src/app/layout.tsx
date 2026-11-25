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
        <main>{children}
          <div className="intro"></div>
          <ul className="projects">
          </ul>
        </main>
      </body>
    </html>
  );
}

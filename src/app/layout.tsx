import Link from "next/link";
import "@/styles/main.scss";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" >
      <body>
        <nav>
          <Link href="/about">About</Link>
          <Link href="/">Projects</Link>
          <Link href="/logbook">Logbook</Link>
        </nav>

        <main>

          {children}
        </main>
      </body>
    </html>
  );
}
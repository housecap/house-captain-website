import EntranceMotion from "@/components/motion/EntranceMotion";
import { contentBlock } from "@/lib/entries-content";
import { client } from "@/sanity/lib/client";
import { PAGE_ABOUT_QUERY } from "@/sanity/queries/pages";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
};

export default async function About() {
  const page = await client.fetch(PAGE_ABOUT_QUERY);
  if (!page) notFound();

  return (
    <main className="about o-main o-grid">
      <EntranceMotion aboutTitle content />
      <section className="o-grid__rt o-grid__rt--sticky">
        <div className="title">
          <h1>
            We are
            <span className="title__brand">
              <span>House</span>
              <br />
              <span>Captain</span>
            </span>
          </h1>
        </div>
      </section>

      <section className="o-grid__lt">
        <div className="content entry-content" id="scroll-target">
          {(page.content ?? []).map(contentBlock)}
        </div>
      </section>
    </main>
  );
}

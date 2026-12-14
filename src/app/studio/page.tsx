import EntranceMotion from "@/components/motion/EntranceMotion";
import { contentBlock } from "@/lib/entries-content";
import { pageMetadata } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { PAGE_STUDIO_QUERY } from "@/sanity/queries/pages";
import { notFound } from "next/navigation";

export const metadata = pageMetadata({
  path: "/studio",
  title: "Studio",
});

export default async function Studio() {
  const page = await client.fetch(PAGE_STUDIO_QUERY);
  if (!page) notFound();

  return (
    <main className="studio o-main o-grid">
      <EntranceMotion studioTitle content />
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

import { contentBlock } from "@/lib/entries-content";
import { getLogbookEntry, logbookSlugs } from "@/lib/logbook";
import { assetUrl } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return logbookSlugs().map((slug) => ({ slug }));
}

export default async function LogbookEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getLogbookEntry(slug);
  if (!entry) notFound();

  const hero = assetUrl(entry.image?.asset) ?? entry.image?.url;
  const heroRatio = entry.image?.aspectRatio;

  return (
    <main className="logbook-single">
      {hero ? (
        <div className="image">
          <div
            className={
              heroRatio
                ? "image image--ready image--hasAspect"
                : "image image--ready"
            }
            style={heroRatio ? { "--ratio": heroRatio } : undefined}
          >
            <img
              className="image-src"
              src={hero}
              alt={entry.image?.alt ?? ""}
            />
          </div>
        </div>
      ) : null}

      <div className="info" id="scroll-target">
        <div className="info-content">
          <h1 className="info-title">{entry.title}</h1>
          <div className="info-meta">
            {entry.date ? <p>{entry.date}</p> : null}
            {entry.author ? <p>{entry.author}</p> : null}
          </div>
        </div>
      </div>

      <div className="content">
        {(entry.content ?? []).map(contentBlock)}
        <Link href="/logbook" className="btn-lg btn-lg--arrow">
          <span className="arrow" aria-hidden="true">
            ←
          </span>
          <span className="text">Read another post</span>
        </Link>
      </div>
    </main>
  );
}

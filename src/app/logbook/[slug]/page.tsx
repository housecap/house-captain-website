import { contentBlock } from "@/lib/entries-content";
import { assetUrl, contentSlugs, getContent } from "@/lib/helpers";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return contentSlugs("logbook").map((slug) => ({ slug }));
}

export default async function LogbookEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getContent("logbook", slug);
  if (!entry) notFound();

  const hero = assetUrl(entry.image?.asset) ?? entry.image?.url;
  const heroRatio = entry.image?.aspectRatio;

  return (
    <main className="logbook-single">
      {hero ? (
        <div className="image entry-hero">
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

      <div className="info entry-info" id="scroll-target">
        <div className="info-content entry-info__content">
          <h1 className="info-title entry-info__title txt-display">
            {entry.title}
          </h1>
          <div className="info-meta entry-info__meta txt-meta">
            {entry.date ? <p>{entry.date}</p> : null}
            {entry.author ? <p>{entry.author}</p> : null}
          </div>
        </div>
      </div>

      <div className="content entry-content">
        {(entry.content ?? []).map(contentBlock)}
        <Link
          href="/logbook"
          className="btn btn--lg btn-arrow btn-arrow--back"
        >
          <span className="arrow" aria-hidden="true">
            ←
          </span>
          <span className="text">Read another post</span>
        </Link>
      </div>
    </main>
  );
}

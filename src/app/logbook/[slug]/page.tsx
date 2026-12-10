import EntranceMotion from "@/components/motion/EntranceMotion";
import MediaRevealImage from "@/components/motion/MediaRevealImage";
import { contentBlock } from "@/lib/entries-content";
import { assetUrl } from "@/lib/helpers";
import { pageMetadata } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { LOG_QUERY, LOG_SLUGS_QUERY } from "@/sanity/queries/single-logbook";
import type { LogDetail, SlugRow } from "@/sanity/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export async function generateStaticParams() {
  const logs = await client.fetch<SlugRow[]>(LOG_SLUGS_QUERY);

  return (logs ?? []).map((log) => ({
    slug: log.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await client.fetch<LogDetail>(LOG_QUERY, { slug });
  const title = entry?.title?.trim();
  const publishedTime = entry?.date?.trim();
  const author = entry?.author?.trim();

  return pageMetadata({
    path: `/logbook/${slug}`,
    ...(title ? { title } : {}),
    openGraph: {
      type: "article",
      ...(title ? { title } : {}),
      ...(publishedTime ? { publishedTime } : {}),
      ...(author ? { authors: [author] } : {}),
    },
  });
}

export default async function LogbookEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await client.fetch<LogDetail>(LOG_QUERY, { slug });
  const title = entry?.title?.trim();
  if (!entry || !title) notFound();

  const hero = assetUrl(entry.image?.asset);
  const heroRatio = entry.image?.aspectRatio ?? undefined;

  return (
    <main className="logbook-single">
      <EntranceMotion logHero content />
      {hero ? (
        <div className="image entry-hero">
          <MediaRevealImage
            src={hero}
            alt={entry.image?.alt ?? ""}
            ratio={heroRatio}
          />
        </div>
      ) : null}

      <div className="info entry-info" id="scroll-target">
        <div className="info-content entry-info__content">
          <h1 className="info-title entry-info__title txt-display">
            {title}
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

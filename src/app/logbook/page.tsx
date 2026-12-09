import CursorTrigger from "@/components/CursorTrigger";
import EntranceMotion from "@/components/motion/EntranceMotion";
import LogbookTitleMotion from "@/components/motion/LogbookTitleMotion";
import MediaRevealImage from "@/components/motion/MediaRevealImage";
import { assetUrl } from "@/lib/helpers";
import { client } from "@/sanity/lib/client";
import { PAGE_LOGBOOK_QUERY } from "@/sanity/queries/pages";
import type { LogListItem } from "@/sanity/types";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Logbook",
  alternates: {
    canonical: "/logbook",
  },
};

export default async function Logbook() {
  const logs = await client.fetch<LogListItem[]>(PAGE_LOGBOOK_QUERY);

  return (
    <main className="logbook o-main">
      <LogbookTitleMotion />
      <EntranceMotion logbookEntry />
      <header className="logbook__hdr">
        <h1 className="title anim-title">
          <span className="visually-hidden">Logbook</span>
          <span className="title__glyphs" aria-hidden="true">
            <span>L</span>
            <span>o</span>
            <span>g</span>
            <span>b</span>
            <span>o</span>
            <span>o</span>
            <span>k</span>
          </span>
        </h1>
      </header>

      <div className="content o-grid" id="scroll-target">
        <div className="content-title o-grid__rt" aria-hidden="true">
          <div className="content-title-src title">
            <span>L</span>
            <span>o</span>
            <span>g</span>
            <span>b</span>
            <span>o</span>
            <span>o</span>
            <span>k</span>
          </div>
        </div>
        <ul className="logbook-cards o-grid__lt">
          {logs.map((log) => {
            const src = assetUrl(log.image?.asset);
            if (!log.slug || !src) return null;

            return (
              <li key={log._id} className="logbook-cards__item">
                <CursorTrigger
                  className="logbook-card"
                  mode="read"
                  activeClass="logbook-card--active"
                  listenSelector="a"
                  activeOnRoot
                >
                  <div className="logbook-card__content">
                    <h2 className="logbook-card__title">{log.title}</h2>
                    {log.date ? (
                      <p className="logbook-card__meta txt-meta">{log.date}</p>
                    ) : null}
                    {log.author ? (
                      <p className="logbook-card__meta txt-meta">{log.author}</p>
                    ) : null}
                  </div>
                  <Link href={`/logbook/${log.slug}`} aria-label="Read article">
                    <div className="logbook-card__image">
                      <MediaRevealImage
                        src={src}
                        alt={log.image?.alt ?? ""}
                        ratio={log.image?.aspectRatio ?? undefined}
                      />
                    </div>
                    <div className="btn btn--lg btn-arrow">
                      <span className="text">Read</span>
                      <span className="arrow" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </Link>
                </CursorTrigger>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}

import ProjectVideo from "@/components/ProjectVideo";
import { getLogbookEntry, logbookSlugs } from "@/lib/logbook";
import { assetUrl } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return logbookSlugs().map((slug) => ({ slug }));
}

function spans(children: any[] = [], markDefs: any[] = []) {
  return children.map((child) => {
    let node: React.ReactNode = child.text;

    for (const mark of child.marks ?? []) {
      if (mark === "strong") node = <strong>{node}</strong>;
      else if (mark === "em") node = <em>{node}</em>;
      else if (mark === "strike-through") node = <s>{node}</s>;
      else {
        const def = markDefs.find((item) => item._key === mark);
        if (def?._type === "link" && def.href) {
          node = (
            <a href={def.href} target="_blank" rel="noreferrer">
              {node}
            </a>
          );
        }
      }
    }

    return <span key={child._key}>{node}</span>;
  });
}

function block(item: any) {
  if (item._type === "block") {
    const text = (item.children ?? []).map((c: any) => c.text).join("").trim();
    if (!text) return null;
    const className =
      item.style === "blockquote" ? "intro hasPadding" : "hasPadding";
    return (
      <p key={item._key} className={className}>
        {spans(item.children, item.markDefs)}
      </p>
    );
  }

  if (item._type === "blockVideo" && item.srcMp4) {
    const poster = assetUrl(item.cover?.asset);
    if (!poster) return null;
    return (
      <ProjectVideo
        key={item._key}
        src={item.srcMp4}
        poster={poster}
        ratio={item.aspectRatio ?? 16 / 9}
      />
    );
  }

  if (item._type === "image") {
    const src = assetUrl(item.asset);
    if (!src) return null;
    return (
      <div key={item._key} className="image image--ready">
        <img className="image-src" src={src} alt="" />
      </div>
    );
  }

  if (item._type === "blockDuoImage") {
    return (
      <div key={item._key} className="duo">
        {(item.source ?? []).map((entry: any) => {
          const src = assetUrl(entry.source?.asset);
          if (!src) return null;
          return (
            <div key={entry._key} className="image image--ready">
              <img className="image-src" src={src} alt="" />
            </div>
          );
        })}
      </div>
    );
  }

  return null;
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
        {(entry.content ?? []).map(block)}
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

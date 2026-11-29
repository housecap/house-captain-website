import ProjectVideo from "@/components/ProjectVideo";
import { assetUrl, getProject, projectSlugs } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs().map((slug) => ({ slug }));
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

  if (item._type === "blockVideoEmbed" && item.url) {
    const match = /vimeo\.com\/(?:video\/)?(\d+)/i.exec(item.url);
    const ratio = item.aspectRatio ?? 16 / 9;
    if (!match) return null;
    return (
      <div
        key={item._key}
        className="video video--ready video--embed"
        style={{ "--ratio": ratio }}
      >
        <div
          className="image image--ready image--hasAspect"
          style={{ "--ratio": ratio }}
        >
          <iframe
            className="image-src"
            src={`https://player.vimeo.com/video/${match[1]}`}
            title={item.alt ?? "Project video"}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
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

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextImage = assetUrl(project.next?.image?.asset);

  return (
    <>
      <main className="project-single">
        <div className="info">
          <div className="info-content">
            <div className="info-meta">
              <h1 className="info-title">{project.name}</h1>
              <h2 className="info-client">{project.client}</h2>
            </div>
            {project.intro ? (
              <div className="info-intro">
                <p className="intro">{project.intro}</p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="content" id="scroll-target">
          {(project.content ?? []).map(block)}

          <dl className="content-footer">
            <dt>Client</dt>
            <dd>
              <span aria-hidden="true">→</span> {project.client}
            </dd>
            {project.date ? (
              <>
                <dt>Date</dt>
                <dd>
                  <span aria-hidden="true">→</span> {project.date}
                </dd>
              </>
            ) : null}
            {project.services?.length ? (
              <>
                <dt>Creative</dt>
                <dd>
                  <ul>
                    {project.services.map((service: string) => (
                      <li key={service}>
                        <span aria-hidden="true">→</span> {service}
                      </li>
                    ))}
                  </ul>
                </dd>
              </>
            ) : null}
          </dl>
        </div>
      </main>

      {project.next?.slug && nextImage ? (
        <Link
          className="next"
          href={`/project/${project.next.slug}`}
          aria-label={`View project ${project.next.name}`}
        >
          <div className="next-image">
            <img className="next-image-src" src={nextImage} alt="" />
          </div>
          <div className="next-content">
            <h4 className="next-content-label">
              <span>Next project</span>
              <svg
                aria-hidden="true"
                width="26"
                height="19"
                viewBox="0 0 26 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.2222 4.07143C20.2222 4.47857 20.3546 4.80655 20.6194 5.05536C20.8843 5.30417 21.2333 5.42857 21.6667 5.42857L23.1111 5.42857L23.1111 6.78571C23.1111 7.19286 23.2435 7.52083 23.5083 7.76964C23.7731 8.01845 24.1222 8.14286 24.5556 8.14286L26 8.14286L26 10.8571L24.5556 10.8571C24.1222 10.8571 23.7731 10.9815 23.5083 11.2304C23.2435 11.4792 23.1111 11.8071 23.1111 12.2143L23.1111 13.5714L21.6667 13.5714C21.2333 13.5714 20.8843 13.6958 20.6194 13.9446C20.3546 14.1935 20.2222 14.5214 20.2222 14.9286L20.2222 16.2857L18.7778 16.2857C18.3444 16.2857 17.9954 16.4101 17.7306 16.6589C17.4657 16.9077 17.3333 17.2357 17.3333 17.6429L17.3333 19L14.4444 19L14.4444 16.2857L15.8889 16.2857C16.3222 16.2857 16.6713 16.1613 16.9361 15.9125C17.2009 15.6637 17.3333 15.3357 17.3333 14.9286L17.3333 13.5714L18.7778 13.5714C19.2111 13.5714 19.5602 13.447 19.825 13.1982C20.0898 12.9494 20.2222 12.6214 20.2222 12.2143C20.2222 11.8071 20.0898 11.4792 19.825 11.2304C19.5602 10.9815 19.2111 10.8571 18.7778 10.8571L0 10.8571L0 8.14286L18.7778 8.14286C19.2111 8.14286 19.5602 8.01845 19.825 7.76964C20.0898 7.52083 20.2222 7.19286 20.2222 6.78571C20.2222 6.37857 20.0898 6.05059 19.825 5.80178C19.5602 5.55298 19.2111 5.42857 18.7778 5.42857L17.3333 5.42857L17.3333 4.07143C17.3333 3.66428 17.2009 3.33631 16.9361 3.0875C16.6713 2.83869 16.3222 2.71429 15.8889 2.71429L14.4444 2.71429L14.4444 0L17.3333 0L17.3333 1.35714C17.3333 1.76428 17.4657 2.09226 17.7306 2.34107C17.9954 2.58988 18.3444 2.71429 18.7778 2.71429L20.2222 2.71429L20.2222 4.07143Z"
                  fill="currentColor"
                />
              </svg>
            </h4>
            <h3 className="next-content-title">{project.next.name}</h3>
          </div>
        </Link>
      ) : null}
    </>
  );
}

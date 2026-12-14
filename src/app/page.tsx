import CursorTrigger from "@/components/CursorTrigger";
import IntroLogo from "@/components/IntroLogo";
import EntranceMotion from "@/components/motion/EntranceMotion";
import ProjectCardReveal from "@/components/motion/ProjectCardReveal";
import { assetUrl } from "@/lib/helpers";
import { fetchSvgMarkup } from "@/lib/svg";
import { pageMetadata } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { PAGE_FRONT_QUERY } from "@/sanity/queries/pages";
import { SETTINGS_LOGO_QUERY } from "@/sanity/queries/settings";
import type { PageFront, SiteSettings } from "@/sanity/types";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata = pageMetadata({ path: "/" });

export default async function Home() {
  const [page, settings] = await Promise.all([
    client.fetch<PageFront>(PAGE_FRONT_QUERY),
    client.fetch<SiteSettings>(SETTINGS_LOGO_QUERY),
  ]);
  if (!page) notFound();

  const intro = page.intro?.trim() ?? "";
  const logoMarkup = await fetchSvgMarkup(assetUrl(settings?.logo?.asset));

  const projectCards = (page.selection ?? []).flatMap((project) => {
    if (!project?.slug || !project.name) return [];
    const src = assetUrl(project.image?.asset);
    if (!src) return [];
    return [
      {
        href: `/project/${project.slug}`,
        title: project.name,
        src,
      },
    ];
  });

  const studioSrc = assetUrl(page.about?.image?.asset);
  const studioTitle = page.about?.title?.trim();
  if (studioSrc && studioTitle) {
    projectCards.push({
      href: "/studio",
      title: studioTitle,
      src: studioSrc,
    });
  }

  return (
    <>
      <main className="home o-main o-grid">
        <EntranceMotion homeProjects homeIntro />
        <section className="o-grid__rt o-grid__rt--sticky">
          <div className="intro">
            <h1 className="intro-text" aria-label={intro}>
              <span className="text" aria-hidden="true">
                {intro}
              </span>
            </h1>
          </div>
        </section>
        <section className="o-grid__lt">
          <IntroLogo logoMarkup={logoMarkup} />
          <ul className="project-cards" id="scroll-target" aria-label="Projects">
            {projectCards.map((project) => (
              <li key={project.href}>
                <CursorTrigger
                  mode="open"
                  activeClass="project-card--active"
                  listenSelector=".project-card"
                >
                  <ProjectCardReveal
                    href={project.href}
                    title={project.title}
                    src={project.src}
                  />
                </CursorTrigger>
              </li>
            ))}
            <li>
              <span className="project-card__dummy">
                <h3>Coming soon</h3>
              </span>
            </li>
          </ul>
        </section>
      </main>
      <aside>
        <Link className="btn btn--xxl btn-arrow" href="/logbook">
          <span className="text">Logbook</span>
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </aside>
    </>
  );
}

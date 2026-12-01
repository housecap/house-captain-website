import IntroLogo from "@/components/IntroLogo";
import Link from "next/link";

const projects = [
  {
    href: "/project/RTE25",
    title: "The Business of Distance",
    src: "https://cdn.sanity.io/images/r11w86qm/production/2603b61e59a249aa1526c0eeb9bdde98e9f13417-1116x1446.png?w=1200&auto=format",
  },
  {
    href: "/project/oatly-openair",
    title: "Open::Air",
    src: "https://cdn.sanity.io/images/r11w86qm/production/aaf2ca9fef4f57efd33711118b3827ab5f0984cb-1040x1836.png?w=1200&auto=format",
  },
  {
    href: "/project/the-strat-tape-vol-2",
    title: "The Strat Tape Vol.2",
    src: "https://cdn.sanity.io/images/r11w86qm/production/92599f5c5c3c86a34d67c43940d8c05e44627465-1500x1900.png?w=1200&auto=format",
  },
  {
    href: "/project/5aside5k",
    title: "5ASIDE5K",
    src: "https://cdn.sanity.io/images/r11w86qm/production/d4ed8d40c8fbf1477d0a43c494faf07b14c12ee3-3988x4984.jpg?w=1200&auto=format",
  },
  {
    href: "/project/the-hoxton",
    title: "The Hoxton: Record Store Day",
    src: "https://cdn.sanity.io/images/r11w86qm/production/e39e3406301f9ea6ef1ab7777576b898cd3bb180-1500x844.png?w=1200&auto=format",
  },
  {
    href: "/project/meta-day-festival-23",
    title: "Meta Day Festival '23",
    src: "https://cdn.sanity.io/images/r11w86qm/production/d8b8d570e55d1fb4038d949751d9ae53fc9dc533-2054x1624.png?w=1200&auto=format",
  },
  {
    href: "/project/born-in-london",
    title: "Born In London",
    src: "https://cdn.sanity.io/images/r11w86qm/production/5b3298c42b53de29588aa59fe1c00efca30faabe-1500x1900.jpg?w=1200&auto=format",
  },
  {
    href: "/project/home-sweet-home",
    title: "Home Sweet Home",
    src: "https://cdn.sanity.io/images/r11w86qm/production/8288642ad6483f8a5cf463b5c42ace15901baaef-1943x2085.jpg?w=1200&auto=format",
  },
  {
    href: "/about",
    title: "Our Birth Certificate",
    src: "https://cdn.sanity.io/images/r11w86qm/production/2a8093a1a337559ac49fb00355ce4bc54134266b-1500x1900.png?w=1200&auto=format",
  },
] as const;

export default function Home() {
  return (
    <>
      <main className="home o-main o-grid">
        <section className="o-grid__rt o-grid__rt--sticky">
          <div className="intro">
            <h1
              className="intro-text"
              aria-label="Welcome to House Captain. A London-based strategy studio. We fuse cultural insight, research and storytelling to help unlock your brand brain's missing pieces."
            >
              <span className="text" aria-hidden="true">
                Welcome to House Captain. A London-based strategy studio. We fuse
                cultural insight, research and storytelling to help unlock your brand
                brain&apos;s missing pieces.
              </span>
            </h1>
          </div>
        </section>
        <section className="o-grid__lt">
          <IntroLogo />
          <ul className="project-cards" id="scroll-target" aria-label="Projects">
            {projects.map((project) => (
              <li key={project.href}>
                <Link
                  href={project.href}
                  className="project-card project-card--ready"
                >
                  <h2 className="project-card__title txt-display">
                    <span>{project.title}</span>
                  </h2>
                  <div className="project-card__image">
                    <div className="image">
                      <img className="image-src" src={project.src} alt="" />
                    </div>
                  </div>
                </Link>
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

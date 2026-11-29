import IntroLogo from "@/components/IntroLogo";

export default function Home() {
  return (
    <main className="home">
      <span className="intro">
        <IntroLogo />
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
      </span>
      <ul id="scroll-target" className="projects">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </main>
  );
}

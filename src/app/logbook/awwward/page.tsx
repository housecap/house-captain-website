import Link from "next/link";

export default function LogbookAwwward() {
  return (
    <main className="logbook-single">
      <div className="image">
        <div className="image image--ready">
          <img
            className="image-src"
            src="https://cdn.sanity.io/images/r11w86qm/production/e223c73c5b795629ce97eebd8d8f6018386149ec-1179x1749.jpg?w=1200&q=80"
            alt=""
          />
        </div>
      </div>

      <div className="info" id="scroll-target">
        <div className="info-content">
          <h1 className="info-title">House Captain won an Awwward!</h1>
          <div className="info-meta">
            <p>2023-08-30</p>
            <p>HC!</p>
          </div>
        </div>
      </div>

      <div className="content">
        <p className="intro hasPadding">
          To the first of many.{" "}
          <a
            href="https://www.awwwards.com/sites/house-captain"
            target="_blank"
            rel="noreferrer"
          >
            Our superb site, built by the talented folk over at noko, got
            featured on the Awwwards homepage
          </a>{" "}
          across Instagram (200k+ followers), LinkedIn (200k+ followers) and, of
          course, the gazillions of design enthusiasts who frequent Awwwards.com.
          Then, on 23 August, they gave us an Honorable Mention for our site&apos;s
          epic build.
        </p>

        <div className="image image--ready">
          <img
            className="image-src"
            src="https://cdn.sanity.io/images/r11w86qm/production/e223c73c5b795629ce97eebd8d8f6018386149ec-1179x1749.jpg?w=1200&q=80"
            alt="a magazine"
          />
        </div>

        <p className="intro hasPadding">
          An honor to be honoured, your honor. - Hank Logan
        </p>

        <p className="hasPadding">
          Our site was built to be minimal and ultra-lightweight in form, but
          heavy on interactivity and playfulness in function, from the dynamic
          theming and blur-based transitions to the &lsquo;choose your
          house&rsquo; theme button, which lets users choose the colours they
          experience our site in. It&apos;s also a very green website, by design.
          Things only load when needed, and in those instances the content
          automatically preloads. Sustainability is very important to us, and we
          look to honour that with every touchpoint of our brand, even the
          unexpected ones.
        </p>
        <p className="hasPadding">
          At the heart of House Captain is purposeful play. &lsquo;Cause it makes
          us all better. And it&apos;s good for us, too. German philosopher
          Friedrich Schiller knew this way back in 1795, explaining that
          &ldquo;
          <a
            href="https://futurice.com/blog/playful-design"
            target="_blank"
            rel="noreferrer"
          >
            we only fulfil our potential as human beings when we play
          </a>
          &rdquo;. Knowing that playful products and experiences are better at
          engaging users/clients/customers/everybody, our defining principle
          throughout the site build was a playful design approach.
        </p>
        <p className="hasPadding">
          Because play is built into the strategic approach to our work. It
          isn&apos;t an option, or a last-minute solution to an incoming client
          meeting for a brief that &lsquo;logic&rsquo; (oxymoron, much?) is
          failing to crack. Play is part of the logic. It&apos;s a
          problem-solving tool. We believe that when you balance play with
          rigour, you land at conclusions that are based on insight with unique
          and expansive storytelling potential.
        </p>
        <p className="hasPadding">
          Our website is a reflection of our why and our how. Big shout to the
          team at{" "}
          <a
            href="https://www.awwwards.com/sites/house-captain"
            target="_blank"
            rel="noreferrer"
          >
            Awwwards
          </a>{" "}
          for the love. We&apos;re only getting started.
        </p>

        <Link href="/logbook" className="entry-link">
          <span className="arrow" aria-hidden="true">
            ←
          </span>
          <span className="text">Read another post</span>
        </Link>
      </div>
    </main>
  );
}

import CursorTrigger from "@/components/CursorTrigger";
import LogbookTitleMotion from "@/components/LogbookTitleMotion";
import MediaRevealImage from "@/components/MediaRevealImage";
import Link from "next/link";

export default function Logbook() {
  return (
    <main className="logbook o-main">
      <LogbookTitleMotion />
      <header className="logbook__hdr">
        <h1 className="title anim-title" aria-label="Logbook">
          <span aria-hidden="true">L</span><span aria-hidden="true">o</span><span aria-hidden="true">g</span><span aria-hidden="true">b</span><span aria-hidden="true">o</span><span aria-hidden="true">o</span><span aria-hidden="true">k</span>
        </h1>
      </header>

      <div className="content o-grid" id="scroll-target">
        <div className="content-title o-grid__rt" aria-hidden="true">
          <h3 className="content-title-src title"><span>L</span><span>o</span><span>g</span><span>b</span><span>o</span><span>o</span><span>k</span></h3>
        </div>
        <ul className="logbook-cards o-grid__lt">
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">The View From Row Z: Brand Intelligence for World Cup 2026</h2>
                <h3 className="logbook-card__meta txt-meta">2026-05-05</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/row-z" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/366929fbdb330f57eb4372fafafca5a601cbb0ca-1080x1440.jpg?w=1200&auto=format" ratio={0.75} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">Introducing: Civic Discourse</h2>
                <h3 className="logbook-card__meta txt-meta">2025-02-18</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/civicdiscourse" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/956e660d8166b47dd7eb3e821150282ede862606-2400x2400.png?w=1200&auto=format" ratio={1} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">Modern Running: Performance Art?</h2>
                <h3 className="logbook-card__meta txt-meta">2024-01-26</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/modern-running" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/f66c1b15f2108209af74d7b4345d2c18b3824284-1179x1463.jpg?w=1200&auto=format" ratio={0.8058783321941216} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">A Few Cheeky Bets on 2024's Biggest Trends</h2>
                <h3 className="logbook-card__meta txt-meta">2024-01-12</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/a-few-cheeky-bets-on-2024" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/76210074c8c87b1310458676abcbe1b736df5ff6-1500x1900.jpg?w=1200&auto=format" ratio={0.7894736842105263} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">The Strat Tape Vol.1 by House Captain</h2>
                <h3 className="logbook-card__meta txt-meta">2023-11-06</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/strattape" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/1236873626ac9d70524787a352b14e5333178d49-1326x1800.jpg?w=1200&auto=format" ratio={0.7366666666666667} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">House Captain won an Awwward!</h2>
                <h3 className="logbook-card__meta txt-meta">2023-08-30</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/awwward" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/8f7684e86a2f6f08fbb72e821919c21c7086b945-400x400.png?w=1200&auto=format" ratio={1} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
          <li className="logbook-cards__item">
            <CursorTrigger
              className="logbook-card"
              mode="read"
              activeClass="logbook-card--active"
              listenSelector="a"
              activeOnRoot
            >
              <div className="logbook-card__content">
                <h2 className="logbook-card__title">The Word ‘Captain’ in Every Language (and Counting)</h2>
                <h3 className="logbook-card__meta txt-meta">2023-08-11</h3>
                <h3 className="logbook-card__meta txt-meta">HC!</h3>
              </div>
              <Link href="/logbook/the-word-captain-in-every-language-and-counting" aria-label="Read article">
                <div className="logbook-card__image">
                  <MediaRevealImage src="https://cdn.sanity.io/images/r11w86qm/production/1305db8de2d754dc765bc7079fd9baeabee03da1-2052x1410.png?w=1200&auto=format" ratio={1.4553191489361703} />
                </div>
                <div className="btn btn--lg btn-arrow">
                  <span className="text">Read</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            </CursorTrigger>
          </li>
        </ul>
      </div>
    </main>
  )
}

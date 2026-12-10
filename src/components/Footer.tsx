import Link from "next/link";
import type { ReactElement } from "react";

type FooterSocial = {
  _key?: string | null;
  text?: string | null;
  href?: string | null;
};

type FooterProps = {
  copyright?: string | null;
  email?: string | null;
  socials?: FooterSocial[] | null;
  logoMarkup?: string | null;
};

export default function Footer({
  copyright,
  email,
  socials = [],
  logoMarkup,
}: FooterProps): ReactElement {
  return (
    <footer className="footer">
      <ul className="footer-links" aria-label="Contact information">
        {email ? (
          <li>
            <a className="btn btn--lg" href={`mailto:${email}`}>
              <span className="short">Email</span>
              <span className="full">{email}</span>
            </a>
          </li>
        ) : null}
        {(socials ?? []).map((social) => {
          if (!social.href || !social.text) return null;

          return (
            <li key={social._key ?? social.href}>
              <a
                href={social.href}
                className="btn btn--lg"
                target="_blank"
                rel="noreferrer"
              >
                {social.text}
              </a>
            </li>
          );
        })}
      </ul>

      <aside className="footer-meta">
        {logoMarkup ? (
          <Link href="/" aria-label="House Captain home">
            <div
              className="logo"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: logoMarkup }}
            />
          </Link>
        ) : null}
        {copyright ? <p>{copyright}</p> : null}
      </aside>
    </footer>
  );
}

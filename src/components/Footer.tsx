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
};

export default function Footer({
  copyright,
  email,
  socials = [],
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
        <Link href="/" aria-label="House Captain home">
          <div className="logo">
            <svg
              aria-hidden="true"
              width="424"
              height="418"
              viewBox="0 0 424 418"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M343.646 132.214V105.452C343.646 91.259 355.151 79.753 369.345 79.753H370.405C384.598 79.753 396.108 68.244 396.108 54.051V52.703C396.107 38.509 384.598 27 370.405 27H238.432V27.288V54.05C238.432 68.243 249.937 79.752 264.131 79.752H265.191C279.384 79.752 290.893 91.257 290.893 105.451V132.213V159.263C290.893 173.456 279.384 184.962 265.191 184.962H264.131C249.938 184.962 238.432 173.457 238.432 159.263V157.915C238.432 143.718 226.923 132.213 212.73 132.213H211.67C197.477 132.213 185.971 143.718 185.971 157.915V259.77C185.971 273.963 197.476 285.469 211.67 285.469H212.73C226.923 285.469 238.432 273.964 238.432 259.77C238.432 245.576 249.937 234.068 264.131 234.068H265.191C279.384 234.068 290.893 245.577 290.893 259.77V285.469V312.519C290.893 326.712 279.384 338.221 265.191 338.221H264.131C249.938 338.221 238.432 349.726 238.432 363.92V365.272C238.432 379.465 249.937 390.971 264.131 390.971H291.181H370.404C384.597 390.971 396.107 379.466 396.107 365.272V363.92C396.107 349.727 384.598 338.221 370.404 338.221H369.344C355.151 338.221 343.645 326.712 343.645 312.519V285.469V132.214H343.646Z" />
              <path d="M159.976 338.22H158.916C144.723 338.22 133.217 326.715 133.217 312.521V285.471V132.212V105.45C133.217 91.257 144.722 79.751 158.916 79.751H159.976C174.169 79.751 185.675 68.246 185.675 54.049V52.701C185.675 38.508 174.17 27.002 159.976 27.002H133.217H53.702C39.509 27.002 28 38.508 28 52.701V54.049C28 68.246 39.509 79.751 53.702 79.751H54.762C68.955 79.751 80.461 91.256 80.461 105.45V312.521C80.461 326.714 68.956 338.22 54.762 338.22H53.702C39.509 338.22 28 349.725 28 363.923V365.271C28 379.464 39.509 390.97 53.702 390.97H185.674V363.923C185.675 349.725 174.17 338.22 159.976 338.22Z" />
            </svg>
          </div>
        </Link>
        {copyright ? <p>{copyright}</p> : null}
      </aside>
    </footer>
  );
}

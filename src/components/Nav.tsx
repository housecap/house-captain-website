"use client";

import { initNav, type NavController } from "@/lib/animations/nav";
import Link from "next/link";
import { useEffect, useRef, type ReactElement } from "react";

type NavProps = {
  isNavOpen: boolean;
  onNavClose: () => void;
};

export default function Nav({
  isNavOpen,
  onNavClose,
}: NavProps): ReactElement {
  const navRef = useRef<HTMLElement | null>(null);
  const controllerRef = useRef<NavController | null>(null);
  const onNavCloseRef = useRef(onNavClose);

  useEffect(() => {
    onNavCloseRef.current = onNavClose;
  }, [onNavClose]);

  useEffect(() => {
    const nav = navRef.current;
    const header = document.querySelector("header");
    const openButton = document.querySelector("#nav-button");

    if (!nav || !(header instanceof HTMLElement)) return;

    const controller = initNav({
      nav,
      header,
      openButton:
        openButton instanceof HTMLButtonElement ? openButton : null,
      onClosed: () => {
        onNavCloseRef.current();
      },
    });

    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isNavOpen) {
      void controllerRef.current?.close();
      return;
    }
    void controllerRef.current?.open();
  }, [isNavOpen]);

  return (
    <nav
      id="site-navigation"
      ref={navRef}
      className="nav"
      aria-label="Main navigation"
    >
      <button
        className="nav-close"
        type="button"
        aria-label="Close navigation"
        tabIndex={-1}
      />

      <ul aria-label="Pages">
        <li>
          <Link href="/" className="pill top active" id="btn-home">
            <span>Home</span>
          </Link>
        </li>
        <li>
          <button
            className="pill top"
            type="button"
            aria-label="Show projects"
          >
            <span aria-hidden="true">Projects</span>
          </button>
          <div className="section">
            <ul aria-label="Projects">
              <li>
                <Link href="/" className="pill active">
                  <span>All</span>
                </Link>
              </li>
              <li>
                <Link href="/project/RTE25" className="pill">
                  <span>RTE25</span>
                </Link>
              </li>
              <li>
                <Link href="/project/oatly-openair" className="pill">
                  <span>Open::Air</span>
                </Link>
              </li>
              <li>
                <Link href="/project/the-strat-tape-vol-2" className="pill">
                  <span>Strat Tape v2</span>
                </Link>
              </li>
              <li>
                <Link href="/project/trap" className="pill">
                  <span>Nothing</span>
                </Link>
              </li>
              <li>
                <Link href="/project/5aside5k" className="pill">
                  <span>Brooks Running</span>
                </Link>
              </li>
              <li>
                <Link href="/project/the-hoxton" className="pill">
                  <span>The Hoxton</span>
                </Link>
              </li>
              <li>
                <Link href="/project/meta-day-festival-23" className="pill">
                  <span>Meta</span>
                </Link>
              </li>
              <li>
                <Link href="/project/born-in-london" className="pill">
                  <span>Born In London</span>
                </Link>
              </li>
              <li>
                <Link href="/project/captains-log" className="pill">
                  <span>Captain&apos;s Log</span>
                </Link>
              </li>
              <li>
                <Link href="/project/home-sweet-home" className="pill">
                  <span>Kickers</span>
                </Link>
              </li>
            </ul>
          </div>
        </li>

        <li>
          <Link href="/about" className="pill top">
            <span>About</span>
          </Link>
        </li>

        <li>
          <Link href="/logbook" className="pill top">
            <span>Logbook</span>
          </Link>
        </li>

        <li>
          <button
            className="pill top"
            type="button"
            aria-label="Show contact info"
          >
            <span aria-hidden="true">Contact</span>
          </button>
          <div className="section">
            <ul aria-label="Contact information">
              <li>
                <a
                  href="mailto:info@housecaptain.co"
                  className="pill"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/house-captain"
                  className="pill"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/houseccaptain"
                  className="pill"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </li>

        <li className="theme-picker">
          <button
            className="pill top"
            type="button"
            aria-label="Show theme picker"
          >
            <span aria-hidden="true">Change theme</span>
          </button>
          <span className="picker">
            <div className="theme">
              <ul className="theme-list">
                <li className="theme-item">
                  <button
                    className="theme-button blue"
                    type="button"
                    title="Enable blue theme"
                  >
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="30"
                      viewBox="0 0 25 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.4349 0.765625C8.30207 4.72922 2.60698 3.94629 0.213689 3.05937C-0.136548 9.9712 1.71756 25.0243 12.4348 29.9421C23.1521 25.0243 24.956 9.9712 24.6058 3.05937C22.2125 3.94629 16.5677 4.72922 12.4349 0.765625Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </li>
                <li className="theme-item">
                  <button
                    className="theme-button yellow"
                    type="button"
                    title="Enable yellow theme"
                  >
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="30"
                      viewBox="0 0 25 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.4349 0.765625C8.30207 4.72922 2.60698 3.94629 0.213689 3.05937C-0.136548 9.9712 1.71756 25.0243 12.4348 29.9421C23.1521 25.0243 24.956 9.9712 24.6058 3.05937C22.2125 3.94629 16.5677 4.72922 12.4349 0.765625Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </li>
                <li className="theme-item">
                  <button
                    className="theme-button green"
                    type="button"
                    title="Enable green theme"
                  >
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="30"
                      viewBox="0 0 25 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.4349 0.765625C8.30207 4.72922 2.60698 3.94629 0.213689 3.05937C-0.136548 9.9712 1.71756 25.0243 12.4348 29.9421C23.1521 25.0243 24.956 9.9712 24.6058 3.05937C22.2125 3.94629 16.5677 4.72922 12.4349 0.765625Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </li>
                <li className="theme-item">
                  <button
                    className="theme-button red"
                    type="button"
                    title="Enable red theme"
                    disabled
                  >
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="30"
                      viewBox="0 0 25 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.4349 0.765625C8.30207 4.72922 2.60698 3.94629 0.213689 3.05937C-0.136548 9.9712 1.71756 25.0243 12.4348 29.9421C23.1521 25.0243 24.956 9.9712 24.6058 3.05937C22.2125 3.94629 16.5677 4.72922 12.4349 0.765625Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </li>
              </ul>
            </div>
          </span>
        </li>
      </ul>

      <button
        className="pill top btn-close"
        type="button"
        aria-label="Close navigation"
        id="btn-close"
      >
        <svg
          aria-hidden="true"
          width="23"
          height="25"
          viewBox="0 0 23 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17.8782 0.351562L22.3477 0.351562L22.3477 5.93987L20.1129 5.93987C19.4425 5.93987 18.9025 6.14472 18.4928 6.55442C18.0831 6.96412 17.8782 7.50418 17.8782 8.17459L17.8782 10.4093L15.6435 10.4093C14.9731 10.4093 14.433 10.6142 14.0233 11.0239C13.6136 11.4336 13.4088 11.9736 13.4088 12.644C13.4088 13.3145 13.6136 13.8545 14.0233 14.2642C14.433 14.6739 14.9731 14.8788 15.6435 14.8788L17.8782 14.8788L17.8782 17.1135C17.8782 17.7839 18.0831 18.324 18.4928 18.7337C18.9025 19.1434 19.4425 19.3482 20.1129 19.3482L22.3477 19.3482L22.3477 24.9335L17.8782 24.9335L17.8782 21.5829C17.8782 20.9125 17.6734 20.3725 17.2637 19.9628C16.854 19.5531 16.3139 19.3482 15.6435 19.3482L13.4088 19.3482L13.4088 17.1135C13.4088 16.4431 13.2039 15.903 12.7942 15.4933C12.3845 15.0836 11.8445 14.8788 11.174 14.8788C10.5036 14.8788 9.96356 15.0836 9.55386 15.4933C9.14416 15.903 8.93931 16.4431 8.93931 17.1135L8.93931 19.3482L6.70459 19.3482C6.03417 19.3482 5.49411 19.5531 5.08441 19.9628C4.67471 20.3725 4.46986 20.9125 4.46986 21.5829L4.46986 24.9335L0.000416635 24.9335L0.000416879 19.3482L2.23514 19.3482C2.90556 19.3482 3.44562 19.1434 3.85532 18.7337C4.26502 18.324 4.46987 17.7839 4.46987 17.1135L4.46987 14.8788L6.70459 14.8788C7.37501 14.8788 7.91506 14.6739 8.32476 14.2642C8.73446 13.8545 8.93931 13.3145 8.93931 12.644C8.93931 11.9736 8.73446 11.4336 8.32476 11.0239C7.91506 10.6142 7.37501 10.4093 6.70459 10.4093L4.46987 10.4093L4.46987 8.17459C4.46987 7.50417 4.26502 6.96412 3.85532 6.55442C3.44562 6.14472 2.90556 5.93987 2.23514 5.93987L0.000417465 5.93987L0.000417709 0.351562L4.46987 0.351562L4.46987 3.70515C4.46987 4.37556 4.67472 4.91562 5.08442 5.32532C5.49412 5.73502 6.03417 5.93987 6.70459 5.93987L8.93931 5.93987L8.93931 8.17459C8.93931 8.84501 9.14416 9.38507 9.55386 9.79477C9.96356 10.2045 10.5036 10.4093 11.174 10.4093C11.8445 10.4093 12.3845 10.2045 12.7942 9.79477C13.2039 9.38507 13.4088 8.84501 13.4088 8.17459L13.4088 5.93987L15.6435 5.93987C16.3139 5.93987 16.854 5.73502 17.2637 5.32532C17.6734 4.91562 17.8782 4.37557 17.8782 3.70515L17.8782 0.351562Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </nav>
  );
}

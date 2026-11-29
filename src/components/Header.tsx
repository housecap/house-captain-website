"use client";

import { ScrollContext } from "@/context/ScrollContext";
import { useContext } from "react";

type HeaderProps = {
  title?: string;
  isNavOpen?: boolean;
  onNavOpen?: () => void;

};

export default function Header({ 
  title = "Home",
  isNavOpen,
  onNavOpen
}: HeaderProps) {
  const scroll = useContext(ScrollContext);

  if (scroll === null) {
    throw new Error("Header must be rendered inside ScrollProvider");
  }

  const { isScrolled, arrowLabel, onArrowClick } = scroll;
  const isInactive = !isScrolled || title.trim() === "";

  return (
    <header
      className={[
        "header",
        isScrolled && "header--scrolled",
        isInactive && "header--inactive",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        className="header__button header__plus"
        type="button"
        id="nav-button"
        title="Open navigation"
        aria-label="Open navigation"
        aria-expanded={isNavOpen}
        aria-controls="site-navigation"
        onClick={onNavOpen}
      >
        <svg
          aria-hidden="true"
          width="25"
          height="25"
          viewBox="0 0 25 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.9277 15.5952C10.9277 15.131 10.7858 14.7569 10.502 14.4732C10.2182 14.1895 9.84417 14.0476 9.37981 14.0476H0V10.9524H9.37981C9.84417 10.9524 10.2182 10.8105 10.502 10.5268C10.7858 10.2431 10.9277 9.86905 10.9277 9.40476V0H14.0234V9.40476C14.0234 9.86905 14.1653 10.2431 14.4491 10.5268C14.7329 10.8105 15.107 10.9524 15.5713 10.9524H25V14.0476H15.5713C15.107 14.0476 14.7329 14.1895 14.4491 14.4732C14.1653 14.7569 14.0234 15.131 14.0234 15.5952V25H10.9277V15.5952Z"
            fill="currentColor"
          />
        </svg>
      </button>

      <div className="header__title">
        <h2 className="heading">{title}</h2>
        <button
          className="header__button header__arrow button"
          type="button"
          aria-label={arrowLabel}
          title={arrowLabel}
          onClick={onArrowClick}
        >
          <svg
            aria-hidden="true"
            width="23"
            height="31"
            viewBox="0 0 23 31"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.92857 6.88889C5.42143 6.88889 5.81845 6.73102 6.11964 6.41528C6.42083 6.09954 6.57143 5.68333 6.57143 5.16667L6.57143 3.44444L8.21428 3.44444C8.70714 3.44444 9.10417 3.28657 9.40536 2.97083C9.70655 2.65509 9.85714 2.23889 9.85714 1.72222L9.85714 1.56727e-07L13.1429 1.17545e-07L13.1429 1.72222C13.1429 2.23889 13.2935 2.65509 13.5946 2.97083C13.8958 3.28657 14.2929 3.44444 14.7857 3.44444L16.4286 3.44444L16.4286 5.16667C16.4286 5.68333 16.5792 6.09954 16.8804 6.41528C17.1815 6.73102 17.5786 6.88889 18.0714 6.88889L19.7143 6.88889L19.7143 8.61111C19.7143 9.12778 19.8649 9.54398 20.1661 9.85972C20.4673 10.1755 20.8643 10.3333 21.3571 10.3333L23 10.3333L23 13.7778L19.7143 13.7778L19.7143 12.0556C19.7143 11.5389 19.5637 11.1227 19.2625 10.8069C18.9613 10.4912 18.5643 10.3333 18.0714 10.3333L16.4286 10.3333L16.4286 8.61111C16.4286 8.09444 16.278 7.67824 15.9768 7.3625C15.6756 7.04676 15.2786 6.88889 14.7857 6.88889C14.2929 6.88889 13.8958 7.04676 13.5946 7.3625C13.2935 7.67824 13.1429 8.09444 13.1429 8.61111L13.1429 31L9.85714 31L9.85714 8.61111C9.85714 8.09444 9.70655 7.67824 9.40536 7.3625C9.10417 7.04676 8.70714 6.88889 8.21428 6.88889C7.72143 6.88889 7.3244 7.04676 7.02321 7.3625C6.72202 7.67824 6.57143 8.09444 6.57143 8.61111L6.57143 10.3333L4.92857 10.3333C4.43571 10.3333 4.03869 10.4912 3.7375 10.8069C3.43631 11.1227 3.28572 11.5389 3.28572 12.0556L3.28572 13.7778L1.64298e-07 13.7778L1.23224e-07 10.3333L1.64286 10.3333C2.13572 10.3333 2.53274 10.1755 2.83393 9.85972C3.13512 9.54398 3.28572 9.12778 3.28572 8.61111L3.28572 6.88889L4.92857 6.88889Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      <svg
        aria-hidden="true"
        className="header__corner header__corner--left"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M30 32H32V0H0V2C16.5685 2 30 15.4315 30 32Z"
          fill="currentColor"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="header__corner header__corner--right"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M30 32H32V0H0V2C16.5685 2 30 15.4315 30 32Z"
          fill="currentColor"
        />
      </svg>
    </header>
  );
}

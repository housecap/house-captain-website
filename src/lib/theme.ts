import { recolorSvg } from "@/lib/favicon";

export const THEMES = ["blue", "yellow", "green", "red"] as const;

export type Theme = (typeof THEMES)[number];

const STORAGE_KEY = "theme";

export const THEME_COLORS: Record<Theme, string> = {
  yellow: "#FFC400",
  green: "#053D24",
  blue: "#0E1A6B",
  red: "#7A0A0A",
};

export const THEME_FG_COLORS: Record<Theme, string> = {
  red: "#A6FF00",
  yellow: "#1A28F0",
  green: "#FFE600",
  blue: "#FF4A3D",
};

export const DEFAULT_THEME: Theme = "red";

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && THEMES.includes(value as Theme);
}

export function readStoredTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw == null) return null;
    const value: unknown = JSON.parse(raw);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch {
    return;
  }
}

export function randomTheme(exclude?: Theme | null): Theme {
  const pool = exclude ? THEMES.filter((t) => t !== exclude) : [...THEMES];
  return pool[Math.floor(Math.random() * pool.length)]!;
}

let faviconMarkup: string | null | undefined;
let faviconObjectUrl: string | null = null;
let faviconTheme: Theme | null = null;

function readFaviconMarkup(): string | null {
  if (faviconMarkup !== undefined) return faviconMarkup;

  const node = document.getElementById("favicon-source");
  const markup =
    node instanceof HTMLTemplateElement ? node.innerHTML.trim() : "";
  faviconMarkup = markup || null;
  return faviconMarkup;
}

function applyFavicon(theme: Theme): void {
  if (faviconTheme === theme) return;

  const source = readFaviconMarkup();
  const icon = document.querySelector("link[data-theme-icon]");
  if (!source || !(icon instanceof HTMLLinkElement)) return;

  const blob = new Blob([recolorSvg(source, THEME_FG_COLORS[theme])], {
    type: "image/svg+xml",
  });
  const href = URL.createObjectURL(blob);
  const next = icon.cloneNode(true) as HTMLLinkElement;
  next.href = href;
  icon.replaceWith(next);

  if (faviconObjectUrl) URL.revokeObjectURL(faviconObjectUrl);
  faviconObjectUrl = href;
  faviconTheme = theme;
}

export function applyTheme(theme: Theme): void {
  const { classList } = document.body;

  classList.remove("theme-none");
  for (const name of THEMES) {
    classList.remove(`theme-${name}`);
  }
  classList.add(`theme-${theme}`);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLORS[theme]);

  applyFavicon(theme);
}

let activeTheme: Theme | null = null;
let didInit = false;

export function getActiveTheme(): Theme | null {
  return activeTheme;
}

export function setTheme(
  theme?: Theme | null,
  keepExact = false,
): Theme {
  let next: Theme = theme ?? randomTheme();
  if (!keepExact && theme) next = randomTheme(theme);
  writeStoredTheme(next);
  applyTheme(next);
  activeTheme = next;
  return next;
}

export function ensureTheme(): Theme | null {
  if (!activeTheme) return null;
  applyTheme(activeTheme);
  return activeTheme;
}

export function initTheme(): Theme {
  if (didInit && activeTheme) {
    applyTheme(activeTheme);
    return activeTheme;
  }

  didInit = true;
  const stored = readStoredTheme();
  return stored ? setTheme(stored, false) : setTheme(undefined, false);
}

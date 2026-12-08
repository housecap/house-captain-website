export const THEMES = ["blue", "yellow", "green", "red"] as const;

export type Theme = (typeof THEMES)[number];

const STORAGE_KEY = "theme";

const THEME_COLORS: Record<Theme, string> = {
  // yellow: "#E0AB43",
  yellow: "#FFC400",
  // green: "#33764C",
  green: "#053D24",
  // blue: "#2B2E49",
  blue: "#0E1A6B",
  // red: "#BC3731",
  red: "#7A0A0A",
};

function isTheme(value: unknown): value is Theme {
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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
}

export function randomTheme(exclude?: Theme | null): Theme {
  const pool = exclude ? THEMES.filter((t) => t !== exclude) : [...THEMES];
  return pool[Math.floor(Math.random() * pool.length)]!;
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

  const icon = document.querySelector("link[data-theme-icon]");
  if (icon) {
    icon.setAttribute("href", `/favicon/favicon-${theme}.svg`);
  }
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

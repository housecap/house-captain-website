import "server-only";

import DOMPurify, { type Config } from "isomorphic-dompurify";
import { unstable_cache } from "next/cache";

export type SvgFetchFailure = "not_found" | "unavailable";

export class SvgFetchError extends Error {
  readonly kind: SvgFetchFailure;

  constructor(message: string, kind: SvgFetchFailure) {
    super(message);
    this.name = "SvgFetchError";
    this.kind = kind;
  }
}

const SVG_FETCH_TIMEOUT_MS = 8_000;
const SVG_MAX_BYTES = 500_000;

const SVG_SANITIZE_CONFIG: Config = {
  USE_PROFILES: { svg: true, svgFilters: true },
  FORBID_TAGS: [
    "script",
    "foreignObject",
    "iframe",
    "object",
    "embed",
    "link",
    "meta",
    "style",
    "image",
    "a",
  ],
  FORBID_ATTR: ["href", "xlink:href"],
  ADD_ATTR: ["class"],
};

export function sanitizeSvgMarkup(markup: string): string | null {
  const purified = DOMPurify.sanitize(markup, SVG_SANITIZE_CONFIG);
  const start = purified.search(/<svg\b/i);
  const end = purified.toLowerCase().lastIndexOf("</svg>");

  if (start === -1 || end === -1 || end < start) return null;

  const next = purified.slice(start, end + "</svg>".length).trim();
  return next || null;
}

export async function fetchSvgText(url: string): Promise<string> {
  let response: Response;

  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout(SVG_FETCH_TIMEOUT_MS),
    });
  } catch {
    throw new SvgFetchError(`Failed to fetch SVG: ${url}`, "unavailable");
  }

  if (response.status === 404) {
    throw new SvgFetchError(`SVG not found: ${url}`, "not_found");
  }

  if (!response.ok) {
    throw new SvgFetchError(
      `SVG fetch failed (${response.status}): ${url}`,
      "unavailable",
    );
  }

  const buffer = await response.arrayBuffer();
  if (buffer.byteLength > SVG_MAX_BYTES) {
    throw new SvgFetchError(`SVG exceeds size limit: ${url}`, "not_found");
  }

  return new TextDecoder("utf-8").decode(buffer);
}

const getCachedSanitizedSvg = unstable_cache(
  async (url: string): Promise<string> => {
    const markup = await fetchSvgText(url);
    const sanitized = sanitizeSvgMarkup(markup);

    if (!sanitized) {
      throw new SvgFetchError(`Invalid SVG markup: ${url}`, "not_found");
    }

    return sanitized;
  },
  ["sanitized-svg-markup"],
  { revalidate: false },
);

export async function loadSanitizedSvg(url: string): Promise<string> {
  return getCachedSanitizedSvg(url);
}

export async function fetchSvgMarkup(
  url: string | null,
): Promise<string | null> {
  if (!url) return null;

  try {
    return await loadSanitizedSvg(url);
  } catch {
    return null;
  }
}

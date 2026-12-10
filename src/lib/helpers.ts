export function assetUrl(
  asset?: { url?: string | null } | null,
): string | null {
  return asset?.url ?? null;
}

export async function fetchSvgMarkup(
  url: string | null,
): Promise<string | null> {
  if (!url) return null;

  const response = await fetch(url);
  if (!response.ok) return null;

  const markup = await response.text();
  const cleaned = markup.replace(/^\uFEFF?\s*<\?xml[^?]*\?>\s*/i, "").trim();
  return cleaned || null;
}

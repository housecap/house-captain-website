const EXTERNAL_PROTOCOL = /^[a-z][a-z\d+\-.]*:/i;

export function isExternalPath(value: string): boolean {
  return EXTERNAL_PROTOCOL.test(value);
}

export function normalizeInternalPath(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || isExternalPath(trimmed)) return null;
  if (/[?#\\]/.test(trimmed) || trimmed.includes("..")) return null;

  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const collapsed = withSlash.replace(/\/{2,}/g, "/");
  if (collapsed !== "/" && collapsed.endsWith("/")) {
    return collapsed.slice(0, -1);
  }
  return collapsed;
}

export function normalizeDestination(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes("\\") || trimmed.includes("..")) return null;
  if (!isExternalPath(trimmed)) return normalizeInternalPath(trimmed);

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.href;
  } catch {
    return null;
  }
}

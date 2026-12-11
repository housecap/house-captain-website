export function assetUrl(
  asset?: { url?: string | null } | null,
): string | null {
  return asset?.url ?? null;
}

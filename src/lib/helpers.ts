import fs from "node:fs";
import path from "node:path";

type ContentCollection = "logbook" | "projects";

function contentDir(collection: ContentCollection) {
  return path.join(process.cwd(), "src/content", collection);
}

export function contentSlugs(collection: ContentCollection): string[] {
  return fs
    .readdirSync(contentDir(collection))
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replace(/\.json$/, ""));
}

export function getContent(collection: ContentCollection, slug: string) {
  const file = path.join(contentDir(collection), `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function assetUrl(
  asset?: { url?: string | null; _ref?: string } | null,
): string | null {
  if (!asset) return null;
  if (asset.url) return asset.url;

  if (!asset._ref) return null;

  const image = /^image-([a-f0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/i.exec(asset._ref);
  if (image) {
    return `https://cdn.sanity.io/images/r11w86qm/production/${image[1]}-${image[2]}x${image[3]}.${image[4]}`;
  }

  const file = /^file-([a-f0-9]+)-([a-z0-9]+)$/i.exec(asset._ref);
  if (file) {
    return `https://cdn.sanity.io/files/r11w86qm/production/${file[1]}.${file[2]}`;
  }

  return null;
}

import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "src/content/logbook");

export function logbookSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replace(/\.json$/, ""));
}

export function getLogbookEntry(slug: string) {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

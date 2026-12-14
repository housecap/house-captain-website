import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { isExternalPath } from "../paths.ts";
import { getRedirectRules } from "../source.ts";
import type { RedirectRule } from "../types.ts";
import type { StaticHost } from "./host.ts";

export type StaticRedirectResult = {
  written: string[];
  skipped: string[];
};

function staticDestination(to: string, host: StaticHost): string {
  if (isExternalPath(to)) return to;

  const origin = host.origin.replace(/\/$/, "");
  const basePath = host.basePath.replace(/\/$/, "");
  const pathname = to === "/" ? "/" : `${to}/`;
  return `${origin}${basePath}${pathname}`;
}

function escapeAttr(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function pageFile(outDir: string, from: string): string {
  const relative =
    from === "/" ? "index.html" : path.join(from.slice(1), "index.html");
  const file = path.resolve(outDir, relative);
  const root = path.resolve(outDir);
  if (file !== root && !file.startsWith(`${root}${path.sep}`)) {
    throw new Error(`Redirect path escapes the output directory: ${from}`);
  }
  return file;
}

function redirectHtml(destination: string): string {
  const href = escapeAttr(destination);
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${href}" />
    <link rel="canonical" href="${href}" />
    <title>Redirect</title>
  </head>
  <body>
    <p><a href="${href}">Continue</a></p>
  </body>
</html>
`;
}

function isFileExists(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "EEXIST";
}

export async function writeStaticRedirects(options: {
  outDir: string;
  host: StaticHost;
  rules?: RedirectRule[];
}): Promise<StaticRedirectResult> {
  const rules = options.rules ?? (await getRedirectRules());
  const written: string[] = [];
  const skipped: string[] = [];

  for (const rule of rules) {
    const file = pageFile(options.outDir, rule.from);
    await mkdir(path.dirname(file), { recursive: true });
    try {
      await writeFile(file, redirectHtml(staticDestination(rule.to, options.host)), {
        encoding: "utf8",
        flag: "wx",
      });
      written.push(rule.from);
    } catch (error) {
      if (isFileExists(error)) {
        skipped.push(rule.from);
        continue;
      }
      throw error;
    }
  }

  return { written, skipped };
}

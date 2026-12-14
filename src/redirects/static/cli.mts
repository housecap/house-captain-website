import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { githubPagesHost } from "./host.ts";
import { writeStaticRedirects } from "./write.ts";

function loadEnvFile(file: string): void {
  if (!existsSync(file)) return;

  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile(path.resolve(".env.local"));
loadEnvFile(path.resolve(".env.production"));
loadEnvFile(path.resolve(".env"));

const outDir = path.resolve(process.env.OUT_DIR || "out");
if (!existsSync(outDir)) {
  throw new Error(`Static export directory does not exist: ${outDir}`);
}

const result = await writeStaticRedirects({
  outDir,
  host: githubPagesHost,
});

console.log(`Redirect pages written: ${result.written.join(", ") || "none"}`);
if (result.skipped.length) {
  console.log(
    `Redirect pages skipped because a file already exists: ${result.skipped.join(", ")}`,
  );
}

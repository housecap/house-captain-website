import { createClient } from "next-sanity";
import { normalizeDestination, normalizeInternalPath } from "./paths.ts";
import type { RedirectRule } from "./types.ts";

const REDIRECTS_QUERY = /* groq */ `
  *[_type == "settings"][0].redirects[defined(from) && defined(to) && enabled != false]{
    from,
    to
  }
`;

type RedirectRow = {
  from?: string | null;
  to?: string | null;
};

export async function getRedirectRules(): Promise<RedirectRule[]> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!projectId || !dataset) {
    throw new Error(
      "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET",
    );
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-03-01",
    useCdn: false,
  });

  const rows = await client.fetch<RedirectRow[] | null>(REDIRECTS_QUERY);
  const rules: RedirectRule[] = [];
  const seen = new Set<string>();

  for (const row of rows ?? []) {
    const from = normalizeInternalPath(row.from ?? "");
    const to = normalizeDestination(row.to ?? "");
    if (!from || !to || from === to || seen.has(from)) continue;
    seen.add(from);
    rules.push({ from, to, permanent: true });
  }

  return rules;
}

import { getSiteUrl } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { LOG_SLUGS_QUERY } from "@/sanity/queries/single-logbook";
import { PROJECT_SLUGS_QUERY } from "@/sanity/queries/single-project";
import type { SlugRow } from "@/sanity/types";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [projects, logs] = await Promise.all([
    client.fetch<SlugRow[]>(PROJECT_SLUGS_QUERY),
    client.fetch<SlugRow[]>(LOG_SLUGS_QUERY),
  ]);

  return [
    { url: siteUrl },
    { url: new URL("/studio", siteUrl).href },
    { url: new URL("/logbook", siteUrl).href },
    ...(projects ?? []).map((project) => ({
      url: new URL(`/project/${project.slug}`, siteUrl).href,
    })),
    ...(logs ?? []).map((log) => ({
      url: new URL(`/logbook/${log.slug}`, siteUrl).href,
    })),
  ];
}

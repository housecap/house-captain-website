import type { Metadata } from "next";

export const SITE_NAME = "House Captain";

export function getSiteUrl(): string {
  const siteUrl = process.env.SITE_URL;

  if (!siteUrl) {
    throw new Error("Missing environment variable: SITE_URL");
  }

  return siteUrl;
}

type PageOpenGraph = {
  type?: "website" | "article";
  title?: string;
  publishedTime?: string;
  authors?: string[];
};

type PageMetadataInput = {
  path: string;
  title?: string;
  openGraph?: PageOpenGraph;
};

export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
    },
  };
}

export function pageMetadata({
  path,
  title,
  openGraph,
}: PageMetadataInput): Metadata {
  const metadata: Metadata = {
    ...(title ? { title } : {}),
    alternates: {
      canonical: path,
    },
  };

  if (!openGraph) {
    return metadata;
  }

  const openGraphTitle = openGraph.title ?? title;

  metadata.openGraph = {
    type: openGraph.type ?? "website",
    siteName: SITE_NAME,
    ...(openGraphTitle ? { title: openGraphTitle } : {}),
    ...(openGraph.publishedTime
      ? { publishedTime: openGraph.publishedTime }
      : {}),
    ...(openGraph.authors?.length ? { authors: openGraph.authors } : {}),
  };

  return metadata;
}

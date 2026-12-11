import type { ContentBlock } from "@/lib/entries-content";

export type SanityAsset = {
  _id?: string | null;
  url?: string | null;
} | null;

export type SanityFile = {
  asset?: SanityAsset;
} | null;

export type SanityImage = {
  alt?: string | null;
  asset?: SanityAsset;
  aspectRatio?: number | null;
} | null;

export type SettingsSocial = {
  _key?: string | null;
  text?: string | null;
  href?: string | null;
};

export type SettingsRedirect = {
  _key?: string | null;
  from: string;
  to: string;
  enabled?: boolean | null;
};

export type SiteSettings = {
  copyright?: string | null;
  email?: string | null;
  socials?: SettingsSocial[] | null;
  logo?: SanityFile;
  logoMark?: SanityFile;
  logoReversed?: SanityFile;
  logoFooter?: SanityFile;
  favicon?: SanityFile;
  redirects?: SettingsRedirect[] | null;
  title?: string | null;
  metaTitle?: string | null;
  description?: string | null;
  seoImage?: SanityImage;
  hideFromSearch?: boolean | null;
} | null;

export type ProjectCard = {
  _id?: string | null;
  name?: string | null;
  slug?: string | null;
  image?: SanityImage;
} | null;

export type PageFront = {
  intro?: string | null;
  selection?: ProjectCard[] | null;
  about?: {
    title?: string | null;
    image?: SanityImage;
  } | null;
} | null;

export type LogFormat =
  | "newsletter"
  | "signal"
  | "structure"
  | "news"
  | "press";

export type LogListItem = {
  _id: string;
  title?: string | null;
  slug?: string | null;
  date?: string | null;
  author?: string | null;
  format?: LogFormat | null;
  image?: SanityImage;
};

export type SlugRow = {
  slug: string;
};

export type ProjectDetail = {
  name?: string | null;
  client?: string | null;
  slug?: string | null;
  intro?: string | null;
  date?: string | null;
  serviceTags?: Array<{
    _id: string;
    name: string;
  }> | null;
  outcomes?: Array<{
    _key: string;
    figure: string;
    label: string;
    source?: string | null;
  }> | null;
  content?: ContentBlock[] | null;
  next?: {
    name?: string | null;
    slug?: string | null;
    image?: SanityImage;
  } | null;
} | null;

export type LogDetail = {
  title?: string | null;
  slug?: string | null;
  date?: string | null;
  author?: string | null;
  format?: LogFormat | null;
  image?: SanityImage;
  content?: ContentBlock[] | null;
} | null;

import { defineQuery } from "next-sanity";

const settingsFileFields = /* groq */ `
  asset->{
    _id,
    url
  }
`;

const settingsSeoImageFields = /* groq */ `
  alt,
  asset->{
    _id,
    url,
    metadata {
      dimensions {
        aspectRatio
      }
    }
  },
  "aspectRatio": asset->metadata.dimensions.aspectRatio
`;

export const SETTINGS_LOGO_QUERY = defineQuery(`*[_type == "settings"][0]{
  logo{
    ${settingsFileFields}
  }
}`);

export const LAYOUT_QUERY = defineQuery(`{
  "settings": *[_type == "settings"][0]{
    copyright,
    email,
    socials[]{
      _key,
      text,
      href
    },
    logo{
      ${settingsFileFields}
    },
    logoMark{
      ${settingsFileFields}
    },
    logoReversed{
      ${settingsFileFields}
    },
    logoFooter{
      ${settingsFileFields}
    },
    favicon{
      ${settingsFileFields}
    },
    "redirects": redirects[defined(from) && defined(to)]{
      _key,
      from,
      to,
      enabled
    },
    title,
    metaTitle,
    description,
    seoImage{
      ${settingsSeoImageFields}
    },
    hideFromSearch
  },
  "navProjects": *[_type == "project" && displayInNav == true && defined(slug.current)] | order(date desc) {
    name,
    navTitle,
    "slug": slug.current
  }
}`);

import { defineQuery } from "next-sanity";

export const LAYOUT_QUERY = defineQuery(`{
  "settings": *[_type == "settings"][0]{
    copyright,
    email,
    socials[]{
      _key,
      text,
      href
    }
  },
  "navProjects": *[_type == "project" && displayInNav == true && defined(slug.current)] | order(date desc) {
    name,
    navTitle,
    "slug": slug.current
  }
}`);

import { defineQuery } from "next-sanity";

export const LOGS_QUERY = defineQuery(`
  *[_type == "log" && defined(slug.current)] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    date,
    "author": author->name,
    image{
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
    }
  }
`);

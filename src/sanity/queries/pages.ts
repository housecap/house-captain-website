import { defineQuery } from "next-sanity";

export const PAGE_FRONT_QUERY = defineQuery(`
  *[_type == "pageFront"][0]{
    intro,
    selection[]->{
      _id,
      name,
      "slug": slug.current,
      image{
        asset->{
          _id,
          url
        },
        alt
      }
    },
    about{
      title,
      image{
        asset->{
          _id,
          url
        },
        alt
      }
    }
  }
`);

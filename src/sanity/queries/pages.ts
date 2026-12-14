import { defineQuery } from "next-sanity";

const contentFields = /* groq */ `
  content[]{
    _key,
    _type,
    ...,
    _type == "block" => {
      style,
      children[]{
        _key,
        _type,
        text,
        marks
      },
      markDefs[]{
        _key,
        _type,
        href
      }
    },
    _type == "image" => {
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
    },
    _type == "blockDuoImage" => {
      source[]{
        _key,
        _type,
        alt,
        source{
          asset->{
            _id,
            url,
            metadata {
              dimensions {
                aspectRatio
              }
            }
          }
        }
      }
    },
    _type == "blockVideo" => {
      alt,
      "srcMp4": srcMp4.asset->url,
      "srcWebm": srcWebm.asset->url,
      cover{
        asset->{
          _id,
          url,
          metadata {
            dimensions {
              aspectRatio
            }
          }
        }
      },
      "aspectRatio": cover.asset->metadata.dimensions.aspectRatio
    },
    _type == "blockVideoEmbed" => {
      url,
      alt,
      playInNewTab,
      cover{
        asset->{
          _id,
          url,
          metadata {
            dimensions {
              aspectRatio
            }
          }
        }
      },
      "aspectRatio": cover.asset->metadata.dimensions.aspectRatio
    }
  }
`;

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

export const PAGE_STUDIO_QUERY = defineQuery(`
  *[_id == "pageAbout"][0]{
    ${contentFields}
  }
`);

export const PAGE_LOGBOOK_QUERY = defineQuery(`
  *[_type == "log" && defined(slug.current)] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    date,
    "author": author->name,
    format,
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

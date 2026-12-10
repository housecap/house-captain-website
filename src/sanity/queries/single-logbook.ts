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

export const LOG_SLUGS_QUERY = defineQuery(`
  *[_type == "log" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const LOG_QUERY = defineQuery(`
  *[_type == "log" && slug.current == $slug][0]{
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
    },
    ${contentFields}
  }
`);

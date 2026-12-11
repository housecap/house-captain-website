import { defineQuery } from "next-sanity";

const imageFields = /* groq */ `
  asset->{
    _id,
    url,
    metadata {
      dimensions {
        aspectRatio
      }
    }
  },
  alt
`;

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

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{
    "slug": slug.current
  }
`);

const nextProjectFields = /* groq */ `
  name,
  "slug": slug.current,
  image{
    ${imageFields}
  }
`;

export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    name,
    client,
    "slug": slug.current,
    intro,
    date,
    "serviceTags": serviceTags[defined(@->name)]->{
      _id,
      name
    },
    "outcomes": outcomes[defined(figure) && defined(label)]{
      _key,
      figure,
      label,
      source
    },
    ${contentFields},
    "next": coalesce(
      nextProject->{
        ${nextProjectFields}
      },
      *[_type == "project" && slug.current != $slug && defined(slug.current)] | order(date desc)[0]{
        ${nextProjectFields}
      }
    )
  }
`);

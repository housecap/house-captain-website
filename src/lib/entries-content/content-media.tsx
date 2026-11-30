import ProjectVideo from "@/components/ProjectVideo";
import { assetUrl } from "@/lib/projects";
import type { ReactNode } from "react";

type MediaAsset = { url?: string | null; _ref?: string } | null;

type MediaBlock = {
  _key?: string;
  _type?: string;
  srcMp4?: string;
  url?: string;
  alt?: string;
  aspectRatio?: number;
  asset?: MediaAsset;
  cover?: { asset?: MediaAsset } | null;
  source?: Array<{
    _key?: string;
    source?: { asset?: MediaAsset } | null;
  }>;
};

export function contentMedia(item: MediaBlock): ReactNode {
  if (item._type === "blockVideo" && item.srcMp4) {
    const poster = assetUrl(item.cover?.asset);
    if (!poster) return null;
    return (
      <ProjectVideo
        key={item._key}
        src={item.srcMp4}
        poster={poster}
        ratio={item.aspectRatio ?? 16 / 9}
      />
    );
  }

  if (item._type === "blockVideoEmbed" && item.url) {
    const match = /vimeo\.com\/(?:video\/)?(\d+)/i.exec(item.url);
    const ratio = item.aspectRatio ?? 16 / 9;
    if (!match) return null;
    return (
      <div
        key={item._key}
        className="video video--ready video--embed"
        style={{ "--ratio": ratio }}
      >
        <div
          className="image image--ready image--hasAspect"
          style={{ "--ratio": ratio }}
        >
          <iframe
            className="image-src"
            src={`https://player.vimeo.com/video/${match[1]}`}
            title={item.alt ?? "Project video"}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  if (item._type === "image") {
    const src = assetUrl(item.asset);
    if (!src) return null;
    return (
      <div key={item._key} className="image image--ready">
        <img className="image-src" src={src} alt="" />
      </div>
    );
  }

  if (item._type === "blockDuoImage") {
    return (
      <div key={item._key} className="duo">
        {(item.source ?? []).map((entry) => {
          const src = assetUrl(entry.source?.asset);
          if (!src) return null;
          return (
            <div key={entry._key} className="image image--ready">
              <img className="image-src" src={src} alt="" />
            </div>
          );
        })}
      </div>
    );
  }

  return null;
}

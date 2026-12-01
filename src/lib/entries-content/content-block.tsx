import { contentMedia } from "@/lib/entries-content/content-media";
import type { ReactNode } from "react";

type MarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type SpanChild = {
  _key?: string;
  text?: string;
  marks?: string[];
};

type ContentBlock = {
  _key?: string;
  _type?: string;
  style?: string;
  children?: SpanChild[];
  markDefs?: MarkDef[];
  [key: string]: unknown;
};

function spans(children: SpanChild[] = [], markDefs: MarkDef[] = []) {
  return children.map((child) => {
    let node: ReactNode = child.text;

    for (const mark of child.marks ?? []) {
      if (mark === "strong") node = <strong>{node}</strong>;
      else if (mark === "em") node = <em>{node}</em>;
      else if (mark === "strike-through") node = <s>{node}</s>;
      else {
        const def = markDefs.find((item) => item._key === mark);
        if (def?._type === "link" && def.href) {
          node = (
            <a href={def.href} target="_blank" rel="noreferrer">
              {node}
            </a>
          );
        }
      }
    }

    return <span key={child._key}>{node}</span>;
  });
}

export function contentBlock(item: ContentBlock): ReactNode {
  if (item._type === "block") {
    const text = (item.children ?? []).map((c) => c.text).join("").trim();
    if (!text) return null;
    const className =
      item.style === "blockquote"
        ? "intro hasPadding entry-content__lead"
        : "hasPadding";
    return (
      <p key={item._key} className={className}>
        {spans(item.children, item.markDefs)}
      </p>
    );
  }

  return contentMedia(item);
}

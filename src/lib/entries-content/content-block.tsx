import { contentMedia } from "@/lib/entries-content/content-media";
import { Fragment, type ReactNode } from "react";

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

export type ContentBlock = {
  _key?: string;
  _type?: string;
  style?: string;
  children?: SpanChild[];
  markDefs?: MarkDef[];
  [key: string]: unknown;
};

function spans(children: SpanChild[] = [], markDefs: MarkDef[] = []) {
  return children.map((child, childIndex) => {
    const key = child._key ?? `child-${childIndex}`;
    let node: ReactNode = child.text ?? "";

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

    return <Fragment key={key}>{node}</Fragment>;
  });
}

export function contentBlock(item: ContentBlock): ReactNode {
  if (item._type === "block") {
    const text = (item.children ?? []).map((c) => c.text ?? "").join("");
    if (!text.trim()) return null;

    const isLead = item.style === "blockquote";
    const className = isLead
      ? "content-animate intro hasPadding entry-content__lead"
      : "content-animate hasPadding";

    return (
      <p key={item._key} className={className}>
        {spans(item.children, item.markDefs)}
      </p>
    );
  }

  return contentMedia(item);
}

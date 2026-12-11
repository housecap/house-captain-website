function isNonePaint(value: string): boolean {
  return value.trim().toLowerCase() === "none";
}

function isUrlPaint(value: string): boolean {
  return value.trim().toLowerCase().startsWith("url(");
}

function shouldRecolorPaint(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || isNonePaint(trimmed) || isUrlPaint(trimmed)) return false;
  return true;
}

function shouldRecolorStroke(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  if (!shouldRecolorPaint(value)) return false;
  return (
    normalized === "currentcolor" ||
    normalized === "black" ||
    normalized === "#000" ||
    normalized === "#000000"
  );
}

function recolorCssDeclarations(css: string, color: string): string {
  return css.replace(
    /\b(fill|stroke)\s*:\s*([^;}{]+)/gi,
    (match, property: string, value: string) => {
      const name = property.toLowerCase() as "fill" | "stroke";
      const trimmed = value.trim();

      if (name === "fill" && shouldRecolorPaint(trimmed)) {
        return `fill: ${color}`;
      }

      if (name === "stroke" && shouldRecolorStroke(trimmed)) {
        return `stroke: ${color}`;
      }

      return match;
    },
  );
}

function recolorPresentationAttribute(
  name: "fill" | "stroke",
  value: string,
  color: string,
): string {
  if (name === "fill") {
    return shouldRecolorPaint(value) ? color : value;
  }

  return shouldRecolorStroke(value) ? color : value;
}

export function recolorSvg(markup: string, color: string): string {
  let next = markup;

  next = next.replace(
    /\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi,
    (_match, quote: string, style: string) =>
      ` style=${quote}${recolorCssDeclarations(style, color)}${quote}`,
  );

  next = next.replace(
    /\s(fill|stroke)\s*=\s*(["'])([\s\S]*?)\2/gi,
    (_match, name: "fill" | "stroke", quote: string, value: string) => {
      const nextValue = recolorPresentationAttribute(name, value, color);
      return ` ${name}=${quote}${nextValue}${quote}`;
    },
  );

  return next;
}

import { runEntrance } from "./content-animate";

const MAX_WORDS = 80;

export function splitWords(content: string): string[] {
  return String(content ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function buildWordSpans(
  host: Element,
  content: string,
): HTMLSpanElement[] {
  const words = splitWords(content).slice(0, MAX_WORDS);

  host.setAttribute("aria-label", content.trim());

  let wrapper = host.querySelector(":scope > .text");
  if (!wrapper) {
    wrapper = document.createElement("span");
    wrapper.className = "text";
    wrapper.setAttribute("aria-hidden", "true");
    host.replaceChildren(wrapper);
  } else {
    wrapper.setAttribute("aria-hidden", "true");
    wrapper.replaceChildren();
  }

  const spans: HTMLSpanElement[] = [];
  for (const word of words) {
    const span = document.createElement("span");
    span.textContent = word;
    wrapper.appendChild(span);
    spans.push(span);
  }
  return spans;
}

export function mountAnimText(
  host: Element,
  options: {
    content?: string;
    delay?: number;
    stagger?: number;
    maxWords?: number;
  } = {},
): () => void {
  const content =
    options.content ??
    host.getAttribute("aria-label") ??
    host.textContent ??
    "";

  const spans = buildWordSpans(host, content);
  if (spans.length === 0) return () => {};

  return runEntrance(spans, {
    preset: "words",
    staggerStart: options.delay ?? 0.2,
    stagger: options.stagger ?? 0.005,
    maxItems: options.maxWords ?? MAX_WORDS,
  });
}

export function initHomeIntroAnimText(root: ParentNode = document): () => void {
  const host = root.querySelector(".intro-text");
  if (!host) return () => {};
  return mountAnimText(host, { delay: 0.05, stagger: 0.005 });
}

export function initProjectIntroAnimText(
  root: ParentNode = document,
): () => void {
  const host =
    root.querySelector(".info-intro .intro.anim-text, .info-intro .anim-text") ??
    root.querySelector(".info-intro .intro") ??
    root.querySelector(".entry-info__lead .intro");
  if (!host) return () => {};
  return mountAnimText(host, { delay: 0.025, stagger: 0.005 });
}

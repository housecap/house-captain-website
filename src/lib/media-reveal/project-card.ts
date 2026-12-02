import { initImage } from "./image";
import { observe, unobserve } from "./observer";

export function initProjectCard(root: HTMLElement): () => void {
  const image = root.querySelector<HTMLElement>(".image");

  const start = (): void => {
    root.classList.add("project-card--ready");
    if (image) initImage(image, { observe: false, isInView: true });
  };

  observe(root, start);
  return () => unobserve(root);
}

import { initImage } from "./image";
import { observe, unobserve } from "./observer";

export type InitVideoOptions = {
  srcMp4?: string;
  srcWebm?: string;
  managePlayback?: boolean;
};

export function initVideo(
  root: HTMLElement,
  opts: InitVideoOptions = {},
): () => void {
  const video = root.querySelector("video");
  if (!video) return () => {};

  const srcMp4 =
    opts.srcMp4 || root.dataset.srcMp4 || root.getAttribute("data-src-mp4");
  const srcWebm =
    opts.srcWebm || root.dataset.srcWebm || root.getAttribute("data-src-webm");
  const cover = root.querySelector<HTMLElement>(".video-cover .image");
  let started = false;

  const markReady = (): void => {
    requestAnimationFrame(() => {
      root.classList.add("video--ready");
    });
  };

  const onCanPlay = (): void => {
    video.removeEventListener("canplay", onCanPlay);
    markReady();
  };

  const start = (): void => {
    if (started) return;
    started = true;

    if (srcWebm) {
      const source = document.createElement("source");
      source.src = srcWebm;
      source.type = "video/webm";
      video.appendChild(source);
    }
    if (srcMp4) {
      const source = document.createElement("source");
      source.src = srcMp4;
      source.type = "video/mp4";
      video.appendChild(source);
    }

    video.load();
    video.addEventListener("canplay", onCanPlay);

    if (cover) {
      initImage(cover, { observe: false, isInView: true });
    }
  };

  observe(root, start);

  const managePlayback = opts.managePlayback !== false;
  const playBtn = root.querySelector<HTMLElement>(".video-play");
  const onPlayClick = (): void => {
    root.classList.add("video--playing");
    void video.play();
  };
  if (managePlayback) {
    playBtn?.addEventListener("click", onPlayClick);
  }

  return () => {
    unobserve(root);
    video.removeEventListener("canplay", onCanPlay);
    if (managePlayback) {
      playBtn?.removeEventListener("click", onPlayClick);
    }
  };
}

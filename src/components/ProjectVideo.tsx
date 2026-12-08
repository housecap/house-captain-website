"use client";

import { initVideo } from "@/lib/media-reveal";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
} from "react";

type ProjectVideoProps = {
  src: string;
  poster: string;
  ratio: number;
  className?: string;
};

export default function ProjectVideo({
  src,
  poster,
  ratio,
  className,
}: ProjectVideoProps): ReactElement {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return initVideo(root, {
      srcMp4: src,
      managePlayback: false,
    });
  }, [src]);

  function togglePlayback(): void {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.pause();
      setPlaying(false);
      return;
    }

    void video.play();
    setStarted(true);
    setPlaying(true);
  }

  function handleButtonClick(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation();
    togglePlayback();
  }

  function handleEnded(): void {
    setPlaying(false);
    setStarted(false);
  }

  const rootClassName = [
    "video",
    className,
    started ? "video--started" : "",
    playing ? "video--playing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={rootRef}
      className={rootClassName}
      data-src-mp4={src}
      style={{ "--ratio": ratio } as CSSProperties}
      onClick={togglePlayback}
    >
      <div className="video-src">
        <video
          ref={videoRef}
          className="video-src"
          disableRemotePlayback
          playsInline
          onEnded={handleEnded}
        >
          <track kind="captions" />
        </video>
      </div>
      <div className="video-cover">
        <div
          className="image image--hasAspect"
          style={{ "--ratio": ratio } as CSSProperties}
        >
          <img className="image-src" data-src={poster} alt="" />
        </div>
      </div>
      <button
        className="video-play"
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={handleButtonClick}
      >
        <svg
          width="68"
          height="78"
          viewBox="0 0 68 78"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M68 39L0.5 77.9712L0.500003 0.0288696L68 39Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}

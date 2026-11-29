"use client";

import { useRef, useState, type MouseEvent, type ReactElement } from "react";

type ProjectVideoProps = {
  src: string;
  poster: string;
  ratio: number;
};

export default function ProjectVideo({
  src,
  poster,
  ratio,
}: ProjectVideoProps): ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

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

  const className = [
    "video",
    "video--ready",
    started ? "video--started" : "",
    playing ? "video--playing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={className}
      style={{ "--ratio": ratio }}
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
          <source src={src} type="video/mp4" />
          <track kind="captions" />
        </video>
      </div>
      <div className="video-cover">
        <div
          className="image image--ready image--hasAspect"
          style={{ "--ratio": ratio }}
        >
          <img className="image-src" src={poster} alt="" />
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

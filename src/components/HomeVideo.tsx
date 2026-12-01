"use client";

import { useRef, useState } from "react";

/**
 * The homepage video at rest shows only its poster (with the frame's play triangle), as in the Figma frames;
 * the browser's control bar appears once the visitor starts it (click, Enter or Space).
 */
export function HomeVideo({ poster, src }: { poster: string; src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    if (started) return;
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <video
      aria-label={started ? undefined : "Play video"}
      className={started ? "home-video-card" : "home-video-card home-video-card--idle"}
      controls={started}
      onClick={start}
      onKeyDown={(event) => {
        if (!started && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          start();
        }
      }}
      playsInline
      poster={poster}
      preload="metadata"
      ref={ref}
      role={started ? undefined : "button"}
      tabIndex={started ? undefined : 0}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

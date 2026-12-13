"use client";

import { useEffect, useRef } from "react";

import { useSceneActive } from "./useSceneActive";

export function AmbientVideo({
  src,
  poster,
  className,
  media,
}: {
  src: string;
  poster: string;
  className: string;
  media: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const active = useSceneActive(ref, media);

  useEffect(() => {
    const video = ref.current;
    if (!video || !active) return;

    if (video.getAttribute("src") !== src) video.src = src;
    // The poster stays visible if the browser blocks muted playback.
    void video.play().catch(() => {});
    return () => video.pause();
  }, [active, src]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
    />
  );
}

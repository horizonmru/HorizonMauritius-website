import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type LazyVideoProps = {
  src: string;
  "aria-label": string;
  style?: CSSProperties;
  poster?: string;
};

export function LazyVideo({
  src,
  "aria-label": ariaLabel,
  style,
  poster,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const playVideo = () => {
      if (!video.getAttribute("src")) {
        video.src = src;
      }

      video.play().catch(() => {});
    };

    if (!("IntersectionObserver" in window)) {
      playVideo();
      return () => video.pause();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playVideo();
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      aria-label={ariaLabel}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      style={style}
    />
  );
}
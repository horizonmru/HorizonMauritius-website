import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type LazyVideoProps = {
  src: string;
  "aria-label": string;
  style?: CSSProperties;
  poster?: string;
  hovered?: boolean;
};

export function LazyVideo({
  src,
  "aria-label": ariaLabel,
  style,
  poster,
  hovered,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const desktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let visible = !("IntersectionObserver" in window);
    let active = true;

    const stopVideo = () => {
      video.pause();

      if (hovered !== undefined && desktop.matches) {
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
      }
    };

    const updatePlayback = () => {
      const shouldPlay =
        visible &&
        (hovered === undefined || !desktop.matches || hovered);

      if (!shouldPlay) {
        stopVideo();
        return;
      }

      video.muted = true;

      if (!video.getAttribute("src")) {
        video.src = src;
      }

      video.play().catch(() => {
        if (active && poster) {
          video.removeAttribute("src");
          video.load();
        }
      });
    };

    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          updatePlayback();
        },
        { threshold: 0.15 }
      );

      observer.observe(video);
    } else {
      updatePlayback();
    }

    desktop.addEventListener("change", updatePlayback);

    return () => {
      active = false;
      observer?.disconnect();
      desktop.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, [src, hovered, poster]);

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
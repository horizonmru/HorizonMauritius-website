import { useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { galleryTranslations } from "../i18n/gallery";


import { useEffect, useRef, useState } from "react";
import galleryWaterfallCamp from "../../assets/gallery-01.webp";
import galleryPieterBothSummit from "../../assets/gallery-02.webp";
import galleryFamilyWaterfall from "../../assets/gallery-03.webp";
import galleryTamarinFalls from "../../assets/gallery-04.webp";
import galleryMountainPanorama from "../../assets/gallery-05.webp";
import galleryCoupleWaterfall from "../../assets/gallery-06.webp";
import secondWaterfallVideo from "../../assets/500-feet-waterfall-second-720p.mp4";
import secondWaterfallPoster from "../../assets/500-feet-waterfall-second-poster.jpg";
const photos = [
  {
    url: galleryWaterfallCamp,
    alt: "Adventurers with the Mauritian flag beneath a tall waterfall",
    span: "tall",
  },
  {
    url: galleryPieterBothSummit,
    alt: "Climbers celebrating on the rocky summit of Pieter Both",
    span: "wide",
  },
  {
    url: galleryFamilyWaterfall,
    alt: "Family hikers posing beside a waterfall in Mauritius",
    span: "wide",
  },
  {
    url: galleryTamarinFalls,
    alt: "Hikers overlooking the rocky pools and waterfalls of Tamarin Falls",
    span: "tall",
  },
  {
    url: galleryMountainPanorama,
    alt: "Climbers on a mountain summit above the green landscape of Mauritius",
    span: "wide",
  },
  {
    url: galleryCoupleWaterfall,
    alt: "Couple embracing beside a secluded rocky waterfall pool",
    span: "wide",
  },
];

export function Gallery() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = galleryTranslations[language];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterReady, setPosterReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!("IntersectionObserver" in window)) {
      setPosterReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPosterReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      style={{ background: "#F5F3EB", padding: "8rem 6vw" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "3.5rem" }}>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#096B85",
              marginBottom: "1rem",
            }}
          >
            {t.eyebrow}
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              lineHeight: "1",
              textTransform: "uppercase",
              color: "#174B35",
            }}
          >
            {t.headingFirst}<br />
            <span style={{ color: "#A95110" }}>{t.headingSecond}</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "300px 300px",
            gap: "6px",
          }}
          className="gallery-grid"
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              style={{
                overflow: "hidden",
                background: "#263238",
                gridRow: photo.span === "tall" ? "span 2" : "span 1",
              }}
            >
              <img
                src={photo.url}
                loading="lazy"
                decoding="async"
                alt={t.photoAlts[i]}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.5s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")
                }
              />
            </div>
          ))}
        </div>

        {/* Second 500 Feet Waterfall adventure video */}
        <div
          style={{
            marginTop: "3rem",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <h3
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              textTransform: "uppercase",
              color: "#174B35",
              marginBottom: "0.75rem",
            }}
          >
            {t.videoTitle}
          </h3>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.95rem",
              lineHeight: "1.7",
              color: "#455A50",
              marginBottom: "1.5rem",
            }}
          >
            {t.videoDescription}
          </p>

                 <video
            ref={videoRef}
            src={secondWaterfallVideo}
            poster={posterReady ? secondWaterfallPoster : undefined}
            controls
            playsInline
            preload="none"
            aria-label={t.videoAriaLabel}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "contain",
              display: "block",
              background: "#263238",
            }}
          >
            {t.videoFallback}
          </video>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto !important;
          }
          .gallery-grid > div {
            grid-row: span 1 !important;
            height: 200px;
          }
        }
      `}</style>
    </section>
  );
}


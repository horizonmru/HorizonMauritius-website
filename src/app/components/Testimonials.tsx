import { useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { testimonialsTranslations } from "../i18n/testimonials";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "KC",
    location: "Google Review",
    tour: "Pieter Both & Sept Cascades",
    rating: 5,
    quote:
      "I had such an incredible day with our guide! We explored Pieter Both and went canyoning at Sept Cascades, and the whole experience was absolutely amazing. Our guides were professional, friendly, patient, and most importantly, made us feel safe throughout the entire adventure. They guided us every step of the way and made the experience so much fun and memorable. I truly enjoyed every moment and would definitely recommend them to anyone looking for an exciting and safe adventure in Mauritius! Thank you for such an unforgettable day!",
    initials: "KC",
  },
  {
    name: "Azral Moideen",
    location: "Google Review",
    tour: "Pieter Both",
    rating: 5,
    quote:
      "Pieter Both was my dream hike but at the same time, I was a bit afraid since the hike came unexpectedly, I was a bit out of shape and the weather was not that good. But hiking with HorizonMRU was one of the best experiences I had.",
    initials: "AM",
  },
  {
    name: "Peter Janssen",
    location: "Google Review",
    tour: "Pieter Both",
    rating: 5,
    quote:
      "For many years on my bucket list and without Christophe I wouldn’t have made it. His experience, knowledge and pleasant personality really convinced me to go for the summit. An unforgettable lifetime memory has been made.",
    initials: "PJ",
  },
  {
    name: "Nicolas Blanchet",
    location: "Google Review",
    tour: "Pieter Both",
    rating: 5,
    quote:
      "Christophe is a great mountain guide, very professional and super friendly to be with. He took us up to Pieter Both in Mauritius. Was a fantastic experience!",
    initials: "NB",
  },
];

export function Testimonials() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const tr = testimonialsTranslations[language];
  return (
    <section
      id="testimonials"
      style={{ background: "#263238", padding: "8rem 6vw", borderTop: "1px solid rgba(245,243,235,0.06)" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem" }}>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#E58A32",
              marginBottom: "1rem",
            }}
          >
            {tr.eyebrow}
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              lineHeight: "1",
              textTransform: "uppercase",
              color: "#F5F3EB",
            }}
          >
            {tr.headingFirst}<br />
            <span style={{ color: "#E58A32" }}>{tr.headingSecond}</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              style={{
                background: "#174B35",
                border: "1px solid rgba(245,243,235,0.08)",
                padding: "2.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "rgba(229,138,50,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "rgba(245,243,235,0.08)")
              }
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: "3px" }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4" style={{ fill: "#E58A32", color: "#E58A32" }} />
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 300,
                  color: "rgba(245,243,235,0.8)",
                  lineHeight: "1.85",
                  flex: 1,
                  textAlign: "justify",
                }}
              >
                "{language === "en" ? t.quote : tr.quotes[i] ?? t.quote}"
              </p>

              {/* Attribution */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "#E58A32",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "#263238",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "#F5F3EB",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "#B0BEC5",
                    }}
                  >
                    {tr.reviewSource} · {i === 0 ? tr.combinedTour : t.tour}
                    {language !== "en" && tr.quotes[i] && (
                      <div style={{ fontSize: "0.7rem", fontStyle: "italic", marginTop: "4px" }}>
                        {tr.translatedReview}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}



import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { pieterBothTranslations } from "../i18n/pieterBoth";
import pieterBothVideo from "../../assets/pieter-both-peak-720p-enhanced.mp4";

export default function PieterBothPage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  const t = pieterBothTranslations[language];
  const homePath = localizedRoutes.home[language];

  const bookingUrl = `https://wa.me/23057041742?text=${encodeURIComponent(t.bookingMessage)}`;

  useEffect(() => {
    document.title = t.seoTitle;

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", t.seoDescription);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `https://www.horizonmru.com${localizedRoutes.pieterBoth[language]}`
    );
  }, [language, t]);

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#F5F3EB",
        color: "#263238",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <main>
        <section
          style={{
            padding: "140px 24px 70px",
            background: "#174B35",
            color: "#F5F3EB",
          }}
        >
          <div style={{ maxWidth: "1100px", margin: "auto" }}>
            <p
              style={{
                color: "#E58A32",
                letterSpacing: "3px",
                fontWeight: 600,
              }}
            >
              {t.eyebrow}
            </p>

            <h1
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                lineHeight: 1.1,
                margin: "20px 0",
              }}
            >
              {t.headingFirst}
              <br />
              {t.headingSecond}
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              {t.introduction}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "30px",
                marginTop: "35px",
              }}
            >
              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.durationLabel}
                </strong>
                <p>{t.duration}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.difficultyLabel}
                </strong>
                <p>{t.difficulty}</p>
              </div>
            </div>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "25px",
                padding: "14px 28px",
                background: "#174B35",
                color: "#FFFFFF",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {t.bookMain}
            </a>
          </div>
        </section>

        <section
          style={{
            maxWidth: "1100px",
            margin: "auto",
            padding: "65px 24px",
          }}
        >
          <video
            src={pieterBothVideo}
            controls
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "550px",
              objectFit: "cover",
              display: "block",
              borderRadius: "8px",
            }}
          >
            {t.videoFallback}
          </video>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            {t.discoverHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.discoverDescription}
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            {t.safetyHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.safetyDescription}
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            {t.finalHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.finalDescription}
          </p>

          {/* PRICING SECTION */}
          <section
            style={{
              marginTop: "55px",
              padding: "35px 25px",
              background: "#FFFFFF",
              color: "#174B35",
              textAlign: "center",
              borderRadius: "12px",
            }}
          >
            <p
              style={{
                color: "#E58A32",
                letterSpacing: "3px",
                fontWeight: 700,
              }}
            >
              {t.pricingEyebrow}
            </p>

            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "2.3rem",
                margin: "10px 0 25px",
              }}
            >
              {t.pricingHeading}
            </h2>

            <p style={{ fontSize: "1rem", marginBottom: "8px" }}>
              {t.pricingDescription}
            </p>

            <p
              style={{
                fontSize: "1.7rem",
                fontWeight: 700,
                color: "#E58A32",
                margin: "8px 0",
              }}
            >
              {t.priceMur}
            </p>

            <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>
              {t.priceEur}
            </p>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "20px",
                padding: "14px 30px",
                background: "#174B35",
                color: "#FFFFFF",
                fontWeight: 700,
                textDecoration: "none",
                borderRadius: "5px",
              }}
            >
              {t.bookWhatsApp}
            </a>
          </section>

          <Link
            to={homePath}
            style={{
              display: "inline-block",
              marginTop: "30px",
              color: "#174B35",
              fontWeight: 700,
            }}
          >
            ← {t.backHome}
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}


import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { fiveHundredFeetCanyoningTranslations } from "../i18n/fiveHundredFeetCanyoning";
import canyonVideo from "../../assets/500-feet-waterfall-canyoning-720p.mp4";

export default function FiveHundredFeetPage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  const t = fiveHundredFeetCanyoningTranslations[language];

  const homePath = localizedRoutes.home[language];

  const whatsappLink =
    "https://wa.me/23057041742?text=" +
    encodeURIComponent(t.bookingMessage);

  useEffect(() => {
    document.title = t.seoTitle;

    let meta = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = t.seoDescription;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href =
      `https://www.horizonmru.com${localizedRoutes.fiveHundredFeetCanyoning[language]}`;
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
        {/* GREEN UPPER SECTION */}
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
                overflowWrap: "break-word",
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
                  {t.heightLabel}
                </strong>
                <p>{t.height}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.meetingPointLabel}
                </strong>
                <p>{t.meetingPoint}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.activityLabel}
                </strong>
                <p>{t.activity}</p>
              </div>
            </div>

            <a
              href={whatsappLink}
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

        {/* CREAM LOWER SECTION */}
        <section
          style={{
            maxWidth: "1100px",
            margin: "auto",
            padding: "65px 24px",
          }}
        >
          {/* ORIGINAL CANYONING VIDEO */}
          <video
            src={canyonVideo}
            controls
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "650px",
              objectFit: "contain",
              display: "block",
              borderRadius: "8px",
              background: "#263238",
            }}
          >
            {t.videoFallback}
          </video>

          {/* DESTINATION INFORMATION */}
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

          {/* INTERNAL HIKING LINK */}
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            {t.hikingHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.hikingDescription}
          </p>

          <Link
            to={localizedRoutes.fiveHundredFeetTrekking[language]}
            style={{
              display: "inline-block",
              marginTop: "15px",
              color: "#174B35",
              fontWeight: 700,
              textDecoration: "underline",
            }}
          >
            {t.hikingLink}
          </Link>

          {/* SAFETY INFORMATION */}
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
              href={whatsappLink}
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
            {t.backHome}
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

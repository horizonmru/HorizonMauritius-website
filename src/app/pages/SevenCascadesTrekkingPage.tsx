
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { sevenCascadesTrekkingTranslations } from "../i18n/sevenCascadesTrekking";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import cascadesImage from "../../assets/seven-cascades-tamarin-falls.webp";

export default function SevenCascadesTrekkingPage() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = sevenCascadesTrekkingTranslations[language];
  const homePath = localizedRoutes.home[language];
  useEffect(() => {
    document.title = t.seoTitle;

 const description = t.seoDescription;

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", description);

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
      "https://www.horizonmru.com" + localizedRoutes.sevenCascadesTrekking[language]
    );
  }, [language, t]);

  const halfLoopMessage = t.halfLoopMessage;

  const fullTrekMessage = t.fullLoopMessage;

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
             {t.headingFirst}<br />{t.headingSecond}
            </h1>

            <p
              style={{
                maxWidth: "750px",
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
                <strong style={{ color: "#E58A32" }}>{t.locationLabel}</strong>
                <p>{t.location}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>{t.experiencesLabel}</strong>
                <p>{t.experiences}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>{t.environmentLabel}</strong>
                <p>{t.environment}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/23057041742?text=${encodeURIComponent(halfLoopMessage)}`}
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
                borderRadius: "5px",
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
          <img
            src={cascadesImage}
            alt={t.imageAlt}
            style={{
              width: "100%",
              maxHeight: "550px",
              objectFit: "cover",
              display: "block",
              borderRadius: "8px",
            }}
          />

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
            {t.experienceHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.experienceDescription}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                padding: "28px",
                background: "#FFFFFF",
                borderRadius: "10px",
                border: "1px solid #E2DED2",
              }}
            >
              <p
                style={{
                  color: "#168AAD",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                {t.halfLoopLabel}
              </p>

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  margin: "12px 0",
                }}
              >
                {t.halfLoopTitle}
              </h3>

              <p style={{ lineHeight: 1.8 }}>
                {t.halfLoopDescription}
              </p>

              <p><strong>{t.durationLabel}</strong> {t.halfLoopDuration}</p>

              <p
                style={{
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  color: "#E58A32",
                  marginBottom: "4px",
                }}
              >
                MUR 1,800
              </p>

              <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>EUR 35 <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>{t.perPerson}</span></p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(halfLoopMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "15px",
                  padding: "13px 22px",
                  background: "#174B35",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                {t.bookHalfLoop}
              </a>
            </div>

            <div
              style={{
                padding: "28px",
                background: "#FFFFFF",
                borderRadius: "10px",
                border: "1px solid #E2DED2",
              }}
            >
              <p
                style={{
                  color: "#E58A32",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                {t.fullLoopLabel}
              </p>

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  margin: "12px 0",
                }}
              >
                {t.fullLoopTitle}
              </h3>

              <p style={{ lineHeight: 1.8 }}>
                {t.fullLoopDescription}
              </p>

              <p><strong>{t.durationLabel}</strong> {t.fullLoopDuration}</p>

              <p
                style={{
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  color: "#E58A32",
                  marginBottom: "4px",
                }}
              >
                MUR 3,000
              </p>

              <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>EUR 60 <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>{t.perPerson}</span></p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(fullTrekMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "15px",
                  padding: "13px 22px",
                  background: "#174B35",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                {t.bookFullLoop}
              </a>
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "50px",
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







import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { leMorneTranslations } from "../i18n/leMorne";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import leMorneImage from "../../assets/le-morne-summit.webp";

export default function LeMorneMountainPage() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = leMorneTranslations[language];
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

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      "https://www.horizonmru.com" + localizedRoutes.leMorne[language]
    );
  }, [language, t]);

  const standardMessage = t.standardMessage;

  const sunriseMessage = t.sunriseMessage;

  const sunsetMessage = t.sunsetMessage;

  const bookingStyle = {
    display: "inline-block",
    marginTop: "15px",
    padding: "14px 24px",
    background: "#174B35",
    color: "#FFFFFF",
    fontWeight: 700,
    textDecoration: "none",
    borderRadius: "5px",
  };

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
                <strong style={{ color: "#E58A32" }}>
                  {t.elevationLabel}
                </strong>
                <p>{t.elevation}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.difficultyLabel}
                </strong>
                <p>{t.difficulty}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.durationLabel}
                </strong>
                <p>{t.duration}</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  {t.startingPointLabel}
                </strong>
                <p>{t.startingPoint}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={bookingStyle}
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
            src={leMorneImage}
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
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "22px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #174B35",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                {t.standardTitle}
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                {t.standardDescription}
              </p>

              <p
                style={{
                  color: "#E58A32",
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  margin: "20px 0 5px",
                }}
              >
                MUR 2,500
              </p>

              <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>EUR 55 <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>{t.perPerson}</span></p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                {t.bookStandard}
              </a>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #E58A32",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                {t.sunriseTitle}
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                {t.sunriseDescription}
              </p>

              <p
                style={{
                  color: "#E58A32",
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  margin: "20px 0 5px",
                }}
              >
                MUR 3,800
              </p>

              <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>EUR 75 <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>{t.perPerson}</span></p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(sunriseMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                {t.bookSunrise}
              </a>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #E58A32",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                {t.sunsetTitle}
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                {t.sunsetDescription}
              </p>

              <p
                style={{
                  color: "#E58A32",
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  margin: "20px 0 5px",
                }}
              >
                MUR 3,800
              </p>

              <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "#E58A32", marginTop: 0 }}>EUR 75 <span style={{ fontSize: "0.85rem", fontWeight: 400 }}>{t.perPerson}</span></p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(sunsetMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                {t.bookSunset}
              </a>
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            {t.historyHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            {t.historyDescription}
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

          <a
            href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "14px 28px",
              background: "#174B35",
              color: "#FFFFFF",
              fontWeight: 700,
              textDecoration: "none",
              borderRadius: "5px",
            }}
          >
            {t.contact}
          </a>

          <br />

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






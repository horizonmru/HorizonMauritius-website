import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { pitonPetiteRiviereNoireTranslations } from "../i18n/pitonPetiteRiviereNoire";
import pitonImage from "../../assets/piton-petite-riviere-noire-summit.webp";

export default function PitonPetiteRiviereNoirePage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  const t = pitonPetiteRiviereNoireTranslations[language];

  const homePath = localizedRoutes.home[language];

  const whatsappLink =
    "https://wa.me/23057041742?text=" +
    encodeURIComponent(t.bookingMessage);

  useEffect(() => {
    document.title = t.seoTitle;

    let meta = document.querySelector(
      'meta[name="description"]'
    );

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
      `https://www.horizonmru.com${localizedRoutes.pitonPetiteRiviereNoire[language]}`
    );
  }, [language, t]);

  const facts = [
    {
      label: t.heightLabel,
      value: t.height,
    },
    {
      label: t.durationLabel,
      value: t.duration,
    },
    {
      label: t.distanceLabel,
      value: t.distance,
    },
    {
      label: t.difficultyLabel,
      value: t.difficulty,
    },
    {
      label: t.activityLabel,
      value: t.activity,
    },
    {
      label: t.meetingPointLabel,
      value: t.meetingPoint,
    },
    {
      label: t.ageLabel,
      value: t.age,
    },
  ];

  const sectionHeadingStyle = {
    fontFamily: "'Oswald', sans-serif",
    fontSize: "clamp(1.7rem, 4vw, 2rem)",
    marginTop: "45px",
    marginBottom: "18px",
    color: "#174B35",
    overflowWrap: "break-word" as const,
  };

  const paragraphStyle = {
    lineHeight: 1.9,
    maxWidth: "850px",
    fontSize: "1rem",
  };

  const bookingButtonStyle = {
    display: "inline-block",
    marginTop: "25px",
    padding: "14px 28px",
    background: "#E58A32",
    color: "#263238",
    fontWeight: 700,
    textDecoration: "none",
    borderRadius: "5px",
    textAlign: "center" as const,
    maxWidth: "100%",
    boxSizing: "border-box" as const,
    overflowWrap: "break-word" as const,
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
        {/* HERO SECTION */}
        <section
          style={{
            padding: "140px 24px 70px",
            background: "#174B35",
            color: "#F5F3EB",
          }}
        >
          <div
            style={{
              maxWidth: "1100px",
              margin: "auto",
            }}
          >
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
                fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                lineHeight: 1.15,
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
                maxWidth: "850px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              {t.introduction}
            </p>

            {/* ACTIVITY INFORMATION */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                gap: "16px",
                marginTop: "35px",
              }}
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    padding: "18px",
                    minWidth: 0,
                  }}
                >
                  <strong
                    style={{
                      color: "#E58A32",
                      fontSize: "0.8rem",
                      letterSpacing: "1px",
                      overflowWrap: "break-word",
                    }}
                  >
                    {fact.label}
                  </strong>

                  <p
                    style={{
                      margin: "8px 0 0",
                      lineHeight: 1.6,
                      overflowWrap: "break-word",
                    }}
                  >
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={bookingButtonStyle}
            >
              {t.bookMain}
            </a>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section
          style={{
            maxWidth: "1100px",
            margin: "auto",
            padding: "65px 24px",
          }}
        >
          {/* EXISTING SUMMIT PHOTOGRAPH */}
          <img
            src={pitonImage}
            alt={t.imageAlt}
            decoding="async"
            style={{
              width: "100%",
              maxHeight: "550px",
              objectFit: "cover",
              display: "block",
              borderRadius: "8px",
            }}
          />

          {/* MOUNTAIN INTRODUCTION */}
          <h2 style={sectionHeadingStyle}>
            {t.discoverHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.discoverDescription}
          </p>

          {/* HIKING ITINERARY */}
          <h2 style={sectionHeadingStyle}>
            {t.itineraryHeading}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
            }}
          >
            {t.itinerary.map((step) => (
              <article
                key={step.title}
                style={{
                  background: "#FFFFFF",
                  padding: "24px",
                  borderRadius: "8px",
                  borderLeft: "4px solid #E58A32",
                  minWidth: 0,
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: "1.3rem",
                    color: "#174B35",
                    margin: "0 0 12px",
                    overflowWrap: "break-word",
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* FAMILY-FRIENDLY EXPERIENCE */}
          <div
            style={{
              marginTop: "45px",
              padding: "28px",
              background: "#E8EFE7",
              borderRadius: "10px",
              borderLeft: "4px solid #174B35",
            }}
          >
            <h2
              style={{
                ...sectionHeadingStyle,
                marginTop: 0,
              }}
            >
              {t.familyHeading}
            </h2>

            <p
              style={{
                ...paragraphStyle,
                marginBottom: 0,
              }}
            >
              {t.familyDescription}
            </p>
          </div>

          {/* SAFETY */}
          <h2 style={sectionHeadingStyle}>
            {t.safetyHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.safetyDescription}
          </p>

          {/* FITNESS REQUIREMENTS */}
          <h2 style={sectionHeadingStyle}>
            {t.requirementsHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.requirementsDescription}
          </p>

          {/* EQUIPMENT AND INCLUSIONS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "24px",
              marginTop: "40px",
            }}
          >
            <section
              style={{
                background: "#FFFFFF",
                borderRadius: "10px",
                padding: "25px",
                borderTop: "4px solid #E58A32",
                minWidth: 0,
              }}
            >
              <h2
                style={{
                  ...sectionHeadingStyle,
                  marginTop: 0,
                }}
              >
                {t.equipmentHeading}
              </h2>

              <ul
                style={{
                  paddingLeft: "22px",
                  marginBottom: 0,
                  listStyleType: "disc",
                  lineHeight: 1.9,
                }}
              >
                {t.equipment.map((item) => (
                  <li
                    key={item}
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section
              style={{
                background: "#FFFFFF",
                borderRadius: "10px",
                padding: "25px",
                borderTop: "4px solid #174B35",
                minWidth: 0,
              }}
            >
              <h2
                style={{
                  ...sectionHeadingStyle,
                  marginTop: 0,
                }}
              >
                {t.includedHeading}
              </h2>

              <ul
                style={{
                  paddingLeft: "22px",
                  marginBottom: 0,
                  listStyleType: "disc",
                  lineHeight: 1.9,
                }}
              >
                {t.included.map((item) => (
                  <li
                    key={item}
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* FREQUENTLY ASKED QUESTIONS */}
          <h2 style={sectionHeadingStyle}>
            {t.faqHeading}
          </h2>

          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            {t.faqs.map((faq) => (
              <details
                key={faq.question}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #D8DED5",
                  borderRadius: "8px",
                  padding: "18px 20px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontWeight: 700,
                    color: "#174B35",
                    lineHeight: 1.6,
                    overflowWrap: "break-word",
                  }}
                >
                  {faq.question}
                </summary>

                <p
                  style={{
                    lineHeight: 1.8,
                    margin: "15px 0 0",
                  }}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          {/* PRICING SECTION */}
          <section
            style={{
              marginTop: "55px",
              padding: "35px 25px",
              background: "#174B35",
              color: "#F5F3EB",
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
                fontSize: "clamp(1.8rem, 4vw, 2.3rem)",
                margin: "10px 0 25px",
                overflowWrap: "break-word",
              }}
            >
              {t.pricingHeading}
            </h2>

            <p
              style={{
                fontSize: "1rem",
                marginBottom: "8px",
              }}
            >
              {t.pricingDescription}
            </p>

            <p
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "#E58A32",
                margin: "8px 0",
              }}
            >
              {t.priceMur}
            </p>

            <p
              style={{
                fontSize: "1.3rem",
                marginTop: 0,
              }}
            >
              {t.priceEur}
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={bookingButtonStyle}
            >
              {t.bookWhatsApp}
            </a>
          </section>

          {/* LOCALIZED HOME LINK */}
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
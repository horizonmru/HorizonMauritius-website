import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { fiveHundredFeetTrekkingTranslations } from "../i18n/fiveHundredFeetTrekking";
import waterfallImage from "../../assets/500-feet-waterfall-final.webp";

export default function FiveHundredFeetTrekkingPage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  const t = fiveHundredFeetTrekkingTranslations[language];

  const homePath = localizedRoutes.home[language];
  const canyoningPath =
    localizedRoutes.fiveHundredFeetCanyoning[language];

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
      `https://www.horizonmru.com${localizedRoutes.fiveHundredFeetTrekking[language]}`;
  }, [language, t]);

  const whatsappLink =
    "https://wa.me/23057041742?text=" +
    encodeURIComponent(t.bookingMessage);

  const activityDetails = [
    { label: t.durationLabel, value: t.duration },
    { label: t.distanceLabel, value: t.distance },
    { label: t.difficultyLabel, value: t.difficulty },
    { label: t.heightLabel, value: t.height },
    { label: t.activityLabel, value: t.activity },
    { label: t.meetingPointLabel, value: t.meetingPoint },
    { label: t.ageLabel, value: t.age },
  ];

  const sectionHeadingStyle = {
    fontFamily: "'Oswald', sans-serif",
    fontSize: "2rem",
    marginTop: "40px",
    overflowWrap: "break-word" as const,
  };

  const paragraphStyle = {
    lineHeight: 1.9,
    maxWidth: "850px",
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
                maxWidth: "850px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              {t.introduction}
            </p>

            {/* ACTIVITY SPECIFICATIONS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                gap: "25px",
                marginTop: "35px",
              }}
            >
              {activityDetails.map((detail) => (
                <div key={detail.label}>
                  <strong style={{ color: "#E58A32" }}>
                    {detail.label}
                  </strong>
                  <p style={{ marginTop: "8px" }}>
                    {detail.value}
                  </p>
                </div>
              ))}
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
          {/* ORIGINAL WATERFALL PHOTOGRAPH */}
          <img
            src={waterfallImage}
            alt={t.imageAlt}
            decoding="async"
            style={{
              display: "block",
              width: "100%",
              maxHeight: "650px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          {/* DESTINATION INFORMATION */}
          <h2 style={sectionHeadingStyle}>
            {t.discoverHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.discoverDescription}
          </p>

          {/* DETAILED HIKING ITINERARY */}
          <h2 style={sectionHeadingStyle}>
            {t.itineraryHeading}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
              marginTop: "25px",
            }}
          >
            {t.itinerary.map((stage, index) => (
              <article
                key={stage.title}
                style={{
                  background: "#FFFFFF",
                  padding: "25px",
                  borderRadius: "8px",
                  borderLeft: "4px solid #E58A32",
                }}
              >
                <span
                  style={{
                    color: "#174B35",
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: "1.4rem",
                    margin: "10px 0",
                  }}
                >
                  {stage.title}
                </h3>

                <p style={paragraphStyle}>
                  {stage.description}
                </p>
              </article>
            ))}
          </div>

          {/* SAFETY INFORMATION */}
          <h2 style={sectionHeadingStyle}>
            {t.safetyHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.safetyDescription}
          </p>

          {/* PARTICIPANT REQUIREMENTS */}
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
              gap: "25px",
              marginTop: "40px",
            }}
          >
            <section
              style={{
                background: "#FFFFFF",
                padding: "25px",
                borderRadius: "8px",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  color: "#174B35",
                  marginTop: 0,
                }}
              >
                {t.equipmentHeading}
              </h2>

              <ul
                style={{
                  paddingLeft: "20px",
                  lineHeight: 1.9,
                  listStyleType: "disc",
                }}
              >
                {t.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section
              style={{
                background: "#FFFFFF",
                padding: "25px",
                borderRadius: "8px",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  color: "#174B35",
                  marginTop: 0,
                }}
              >
                {t.includedHeading}
              </h2>

              <ul
                style={{
                  paddingLeft: "20px",
                  lineHeight: 1.9,
                  listStyleType: "disc",
                }}
              >
                {t.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* LOCALIZED CANYONING LINK */}
          <h2 style={sectionHeadingStyle}>
            {t.canyoningHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.canyoningDescription}
          </p>

          <Link
            to={canyoningPath}
            style={{
              display: "inline-block",
              marginTop: "15px",
              color: "#174B35",
              fontWeight: 700,
              textDecoration: "underline",
            }}
          >
            {t.canyoningLink}
          </Link>

          {/* FREQUENTLY ASKED QUESTIONS */}
          <h2 style={sectionHeadingStyle}>
            {t.faqHeading}
          </h2>

          <div
            style={{
              display: "grid",
              gap: "12px",
              marginTop: "25px",
            }}
          >
            {t.faqs.map((faq) => (
              <details
                key={faq.question}
                style={{
                  background: "#FFFFFF",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "1px solid #DDDCD5",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    color: "#174B35",
                    fontWeight: 700,
                    lineHeight: 1.6,
                  }}
                >
                  {faq.question}
                </summary>

                <p
                  style={{
                    ...paragraphStyle,
                    marginTop: "15px",
                    marginBottom: 0,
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
                overflowWrap: "break-word",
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

          {/* LOCALIZED HOMEPAGE LINK */}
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
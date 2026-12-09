
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { corpsDeGardeTranslations } from "../i18n/corpsDeGarde";
import sunsetImage from "../../assets/corps-de-garde-sunset.jpg";

export default function CorpsDeGardeSunsetPage() {
  const { pathname } = useLocation();
  const language = getLanguage(pathname);
  const t = corpsDeGardeTranslations[language];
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
      `https://www.horizonmru.com${localizedRoutes.corpsDeGarde[language]}`
    );
  }, [language, t]);

  const facts = [
    { label: t.heightLabel, value: t.height },
    { label: t.durationLabel, value: t.duration },
    { label: t.distanceLabel, value: t.distance },
    { label: t.difficultyLabel, value: t.difficulty },
    { label: t.activityLabel, value: t.activity },
    { label: t.meetingPointLabel, value: t.meetingPoint },
    { label: t.ageLabel, value: t.age },
  ];

  const experiences = [
    {
      title: t.sunriseTitle,
      time: t.sunriseTime,
      description: t.sunriseDescription,
    },
    {
      title: t.sunsetTitle,
      time: t.sunsetTime,
      description: t.sunsetDescription,
    },
  ];

  const headingStyle = {
    fontFamily: "'Oswald', sans-serif",
    fontSize: "2rem",
    marginTop: "45px",
    marginBottom: "18px",
    color: "#174B35",
    overflowWrap: "break-word" as const,
  };

  const paragraphStyle = {
    lineHeight: 1.9,
    maxWidth: "850px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
    gap: "20px",
  };

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid rgba(23, 75, 53, 0.12)",
    borderRadius: "10px",
    padding: "25px",
    minWidth: 0,
    overflowWrap: "break-word" as const,
  };

  const bookingStyle = {
    display: "inline-block",
    marginTop: "25px",
    padding: "14px 28px",
    background: "#E58A32",
    color: "#263238",
    fontWeight: 700,
    textDecoration: "none",
    borderRadius: "5px",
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
                maxWidth: "750px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              {t.introduction}
            </p>

            {/* ACTIVITY FACTS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
                gap: "25px",
                marginTop: "35px",
              }}
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    minWidth: 0,
                    overflowWrap: "break-word",
                  }}
                >
                  <strong
                    style={{
                      color: "#E58A32",
                      fontSize: "0.85rem",
                      letterSpacing: "1px",
                    }}
                  >
                    {fact.label}
                  </strong>

                  <p
                    style={{
                      marginTop: "8px",
                      lineHeight: 1.6,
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
              style={bookingStyle}
            >
              {t.bookMain}
            </a>
          </div>
        </section>

        {/* MAIN ACTIVITY CONTENT */}
        <section
          style={{
            maxWidth: "1100px",
            margin: "auto",
            padding: "65px 24px",
          }}
        >
          <img
            src={sunsetImage}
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

          {/* DISCOVER CORPS DE GARDE */}
          <h2 style={headingStyle}>
            {t.discoverHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.discoverDescription}
          </p>

          {/* SUNRISE AND SUNSET EXPERIENCES */}
          <h2 style={headingStyle}>
            {t.experiencesHeading}
          </h2>

          <div style={gridStyle}>
            {experiences.map((experience) => (
              <article
                key={experience.title}
                style={{
                  ...cardStyle,
                  borderTop: "4px solid #E58A32",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: "1.6rem",
                    color: "#174B35",
                    marginBottom: "12px",
                  }}
                >
                  {experience.title}
                </h3>

                <p
                  style={{
                    color: "#174B35",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    marginBottom: "15px",
                  }}
                >
                  {experience.time}
                </p>

                <p style={{ lineHeight: 1.8 }}>
                  {experience.description}
                </p>
              </article>
            ))}
          </div>

          <p
            style={{
              marginTop: "18px",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            {t.seasonalNote}
          </p>

          {/* HIKING ITINERARY */}
          <h2 style={headingStyle}>
            {t.itineraryHeading}
          </h2>

          <div style={gridStyle}>
            {t.itinerary.map((step, index) => (
              <article
                key={step.title}
                style={cardStyle}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    background: "#174B35",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    marginBottom: "12px",
                  }}
                >
                  {index + 1}
                </span>

                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: "1.4rem",
                    color: "#174B35",
                    marginBottom: "12px",
                  }}
                >
                  {step.title}
                </h3>

                <p style={{ lineHeight: 1.8 }}>
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* PARTICIPATION REQUIREMENTS */}
          <h2 style={headingStyle}>
            {t.requirementsHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.requirementsDescription}
          </p>

          {/* SAFETY CONDITIONS */}
          <h2 style={headingStyle}>
            {t.safetyHeading}
          </h2>

          <p style={paragraphStyle}>
            {t.safetyDescription}
          </p>

          {/* EQUIPMENT AND INCLUDED SERVICES */}
          <div
            style={{
              ...gridStyle,
              marginTop: "40px",
            }}
          >
            <article style={cardStyle}>
              <h2
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.6rem",
                  color: "#174B35",
                  marginBottom: "18px",
                }}
              >
                {t.equipmentHeading}
              </h2>

              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "22px",
                  lineHeight: 2,
                }}
              >
                {t.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article style={cardStyle}>
              <h2
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.6rem",
                  color: "#174B35",
                  marginBottom: "18px",
                }}
              >
                {t.includedHeading}
              </h2>

              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "22px",
                  lineHeight: 2,
                }}
              >
                {t.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          {/* FREQUENTLY ASKED QUESTIONS */}
          <h2 style={headingStyle}>
            {t.faqHeading}
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {t.faqs.map((faq) => (
              <details
                key={faq.question}
                style={{
                  background: "#FFFFFF",
                  border:
                    "1px solid rgba(23, 75, 53, 0.15)",
                  borderRadius: "8px",
                  padding: "18px 22px",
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
                    marginTop: "15px",
                    lineHeight: 1.8,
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
              overflowWrap: "break-word",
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
                marginTop: "0",
              }}
            >
              {t.priceEur}
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={bookingStyle}
            >
              {t.bookWhatsApp}
            </a>
          </section>

          {/* RETURN TO LOCALIZED HOMEPAGE */}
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

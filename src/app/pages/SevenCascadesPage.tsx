
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { sevenCascadesCanyoningTranslations } from "../i18n/sevenCascadesCanyoning";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import canyonVideo from "../../assets/canyon-seven-cascades-720p-enhanced.mp4";

export default function SevenCascadesPage() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = sevenCascadesCanyoningTranslations[language];
  const homePath = localizedRoutes.home[language];
  const trekkingPath = localizedRoutes.sevenCascadesTrekking[language];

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
      "https://www.horizonmru.com" + localizedRoutes.sevenCascadesCanyoning[language]
    );
  }, [language, t]);

   const whatsappLink = () =>
    `https://wa.me/23057041742?text=${encodeURIComponent(
      t.bookingMessage
    )}`;

    const pricingCard = (
    title: string,
    duration: string,
    mur: string,
    eur: string
  ) => (
    <div
      style={{
        background: "#FFFFFF",
        color: "#263238",
        borderRadius: "12px",
        padding: "30px 22px",
        textAlign: "center",
        border: "1px solid #E3E0D5",
        flex: "1 1 260px",
        maxWidth: "340px",
      }}
    >
      <h3
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: "1.6rem",
          margin: "0 0 12px",
        }}
      >
        {title}
      </h3>

      <p style={{ color: "#64736B", margin: "0 0 20px" }}>
        {duration}
      </p>

      <p
        style={{
          fontSize: "1.8rem",
          fontWeight: 800,
          color: "#174B35",
          margin: "8px 0",
        }}
      >
        {mur}
      </p>

      <p
        style={{
          fontSize: "1.3rem",
          fontWeight: 600,
          color: "#B96B22",
          margin: "8px 0 22px",
        }}
      >
        {eur}
      </p>

      <a
href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          padding: "13px 22px",
          background: "#E58A32",
          color: "#263238",
          fontWeight: 700,
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        {t.bookWhatsApp}
      </a>
    </div>
  );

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
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
          {t.introduction}
            </p>

            <p style={{ marginTop: "25px" }}>
              <strong style={{ color: "#E58A32" }}>
               {t.locationLabel}
              </strong>
              <br />
{t.location}
</p>

<p style={{ marginTop: "20px" }}>
  <strong style={{ color: "#E58A32" }}>
   {t.durationLabel}
  </strong>
  <br />
  {t.duration}
</p>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "25px",
                padding: "14px 28px",
                background: "#E58A32",
                color: "#263238",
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
            controls
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "550px",
              objectFit: "cover",
              display: "block",
            }}
          >
            <source src={canyonVideo} type="video/mp4" />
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
{t.hikingHeading}
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
  {t.hikingDescription}
</p>

<Link
to={trekkingPath}
  style={{
    display: "inline-block",
    marginTop: "15px",
    color: "#174B35",
    fontWeight: 700,
    textDecoration: "underline",
  }}
>
 {t.hikingLink} →
</Link>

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
              marginTop: "60px",
              padding: "40px 24px",
              background: "#174B35",
              color: "#F5F3EB",
              borderRadius: "12px",
            }}
          >
            <p
              style={{
                color: "#E58A32",
                letterSpacing: "3px",
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              {t.pricingEyebrow}
            </p>

            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "2.4rem",
                textAlign: "center",
                margin: "10px 0 12px",
              }}
            >
             {t.pricingHeading}
            </h2>

            <p
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
{t.pricingDescription}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
                            {pricingCard(
                t.activityTitle,
                t.duration,
                t.priceMur,
                t.priceEur
              )}

            </div>

            <p
              style={{
                textAlign: "center",
                fontSize: "0.9rem",
                marginTop: "30px",
                lineHeight: 1.7,
              }}
            >
             {t.availability}
            </p>
          </section>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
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
            ← {t.backHome}
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

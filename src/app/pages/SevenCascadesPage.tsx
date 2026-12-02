
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import canyonVideo from "../../assets/canyon-seven-cascades-720p-enhanced.mp4";

export default function SevenCascadesPage() {
  useEffect(() => {
    document.title =
     "7 Cascades Canyoning Mauritius | HorizonMRU";

    const description =
      "Experience 7 Cascades canyoning in Mauritius with HorizonMRU. Rappel beside waterfalls, explore natural pools and enjoy a guided adventure with safety equipment.";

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
      "https://www.horizonmru.com/7-cascades-canyoning"
    );
  }, []);

  const whatsappLink = (activity: string) =>
    `https://wa.me/23057041742?text=${encodeURIComponent(
      `Hello HorizonMRU, I would like to book the 7 Cascades ${activity}. Please provide availability.`
    )}`;

  const pricingCard = (
    title: string,
    duration: string,
    mur: string,
    eur: string,
    activity: string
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
        href={whatsappLink(activity)}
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
        Book on WhatsApp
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
              HORIZONMRU · MAURITIUS
            </p>

            <h1
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                lineHeight: 1.1,
                margin: "20px 0",
              }}
            >
              7 Cascades
              <br />
              Hiking & Canyoning
              <br />
              Tamarin Falls, Mauritius
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover the spectacular 7 Cascades through guided
              hiking and canyoning experiences. Explore waterfalls,
              natural pools and beautiful landscapes while
              experiencing the canyon in a safe and respectful way.
            </p>

            <p style={{ marginTop: "25px" }}>
              <strong style={{ color: "#E58A32" }}>
                STARTING POINT
              </strong>
              <br />
              Henrietta, Mauritius
            </p>

            <a
              href="https://wa.me/23057041742"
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
              Book This Adventure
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
            Your browser does not support video playback.
          </video>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            Discover the 7 Cascades
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Located in the Henrietta region, the 7 Cascades,
            also known as Tamarin Falls, offer an unforgettable
            natural setting for hiking and canyoning. Follow the
            waterfalls through the landscape and discover
            Mauritius from a different perspective.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Hiking and trekking
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Choose a half-day or full-day guided hiking experience
            to explore the waterfalls and surrounding natural
            environment at a rewarding pace.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            A guided canyoning experience
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Experience the canyon through a guided technical
            descent. The experience includes technical support
            and appropriate safety equipment, including a harness
            and helmet. We place importance on preparation,
            awareness and respect for the natural environment.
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
              HORIZONMRU · PRICING
            </p>

            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "2.4rem",
                textAlign: "center",
                margin: "10px 0 12px",
              }}
            >
              Choose Your 7 Cascades Adventure
            </h2>

            <p
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              Prices per person · MUR and EUR
            </p>

            <h3
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "1.8rem",
                textAlign: "center",
                marginBottom: "20px",
              }}
            >
              Hiking & Trekking
            </h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
              }}
            >
              {pricingCard(
                "Half-day",
                "3–4 hours",
                "MUR 1,500",
                "EUR 35",
                "Hiking and Trekking - Half-day"
              )}

              {pricingCard(
                "Full-day",
                "5–6 hours",
                "MUR 3,000",
                "EUR 50",
                "Hiking and Trekking - Full-day"
              )}
            </div>

            <h3
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "1.8rem",
                textAlign: "center",
                margin: "40px 0 20px",
              }}
            >
              Canyoning
            </h3>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              {pricingCard(
                "Canyoning",
                "4 hours",
                "MUR 4,000",
                "EUR 85",
                "Canyoning - 4 hours"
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
              Contact HorizonMRU on WhatsApp to check availability
              and arrange your adventure.
            </p>
          </section>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            Explore with HorizonMRU
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Our goal is to help you discover the beauty of
            Mauritius, enjoy a rewarding outdoor adventure
            and create positive holiday memories.
          </p>

          <Link
            to="/"
            style={{
              display: "inline-block",
              marginTop: "30px",
              color: "#174B35",
              fontWeight: 700,
            }}
          >
            ← Back to HorizonMRU
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

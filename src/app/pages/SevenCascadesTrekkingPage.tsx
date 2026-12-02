
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import cascadesImage from "../../assets/seven-cascades-tamarin-falls.webp";

export default function SevenCascadesTrekkingPage() {
  useEffect(() => {
    document.title =
      "7 Cascades Trekking Mauritius | Half Loop & Full Trek | HorizonMRU";

    const description =
      "Explore Tamarin Falls, also known as 7 Cascades, with HorizonMRU. Choose a guided Half Loop trek or discover all seven waterfalls on a full-day hiking adventure in Mauritius.";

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
      "https://www.horizonmru.com/7-cascades-trekking"
    );
  }, []);

  const halfLoopMessage =
    "Hello HorizonMRU, I would like to book the 7 Cascades Half Loop Trekking experience.";

  const fullTrekMessage =
    "Hello HorizonMRU, I would like to book the Full 7 Cascades Trekking experience.";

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
              HORIZONMRU - MAURITIUS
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
              Trekking Adventure
            </h1>

            <p
              style={{
                maxWidth: "750px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover the beauty of Tamarin Falls, locally known
              as 7 Cascades. Explore the waterfalls, natural pools
              and lush surroundings of the Mauritian highlands
              with HorizonMRU. Choose the Half Loop or Full
              7 Cascades trekking experience.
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
                <strong style={{ color: "#E58A32" }}>LOCATION</strong>
                <p>Henrietta</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>EXPERIENCES</strong>
                <p>Half Loop / Full Trek</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>ENVIRONMENT</strong>
                <p>Waterfalls & Forest Trails</p>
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
                background: "#E58A32",
                color: "#263238",
                fontWeight: 700,
                textDecoration: "none",
                borderRadius: "5px",
              }}
            >
              Book Your Trek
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
            alt="Seven Cascades and Tamarin Falls surrounded by the lush landscape of Mauritius"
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
            Discover the 7 Cascades
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Tamarin Falls, known locally as 7 Cascades, is one
            of Mauritius' remarkable natural attractions.
            A network of forest trails leads visitors through
            beautiful waterfall landscapes, rocky surroundings
            and natural pools in the island's central highlands.
            Discover this special environment with a local guide.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Choose Your Trekking Experience
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Whether you prefer a shorter exploration or a
            longer day discovering the waterfalls, HorizonMRU
            offers two trekking experiences to enjoy 7 Cascades.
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
                HALF-DAY EXPERIENCE
              </p>

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  margin: "12px 0",
                }}
              >
                Half Loop Trekking
              </h3>

              <p style={{ lineHeight: 1.8 }}>
                Enjoy a guided exploration of the 7 Cascades
                area on our Half Loop experience. Discover
                beautiful waterfall scenery and the natural
                surroundings at a comfortable pace.
              </p>

              <p><strong>Duration:</strong> Around 3 hours</p>

              <p
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#174B35",
                  marginBottom: "4px",
                }}
              >
                MUR 2,300
              </p>

              <p style={{ marginTop: 0 }}>EUR 42 per person</p>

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
                Book Half Loop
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
                FULL-DAY EXPERIENCE
              </p>

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.8rem",
                  margin: "12px 0",
                }}
              >
                Full 7 Cascades Trekking
              </h3>

              <p style={{ lineHeight: 1.8 }}>
                Explore the full 7 Cascades trekking experience.
                Spend more time discovering the waterfall
                landscapes and enjoying the natural beauty
                of the Tamarin Falls area.
              </p>

              <p><strong>Duration:</strong> Around 5–6 hours</p>

              <p
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#174B35",
                  marginBottom: "4px",
                }}
              >
                MUR 3,500
              </p>

              <p style={{ marginTop: 0 }}>EUR 75 per person</p>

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
                Book Full Trek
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
            Safety and Environmental Awareness
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Our guided trekking experiences place importance
            on safety, awareness and respect for the natural
            environment. Follow your guide's instructions,
            take care on uneven and potentially slippery
            surfaces, and help us preserve the beauty of
            Mauritius for future visitors.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Discover Mauritius with HorizonMRU
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Let us guide you through the natural beauty of
            Mauritius. From the first steps along the trail
            to the discovery of the waterfalls, we want you
            to enjoy a memorable experience and a new
            appreciation of the island.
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
            Back to HorizonMRU
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

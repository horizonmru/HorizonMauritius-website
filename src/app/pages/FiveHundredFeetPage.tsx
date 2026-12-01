import canyonVideo from "../../assets/500-feet-waterfall-canyoning.mp4";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import canyonVideo from "../../assets/500-feet-waterfall-canyoning-720p.mp4";



export default function FiveHundredFeetPage() {
  useEffect(() => {
    document.title =
      "500 Feet Waterfall Canyoning Mauritius | HorizonMRU";

    const description =
      "Discover the spectacular 500 Feet Waterfall in Mauritius with HorizonMRU. Enjoy a guided technical canyoning adventure with safety equipment.";

    let meta = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href =
      "https://www.horizonmru.com/500-feet-waterfall-canyoning";
  }, []);

  const whatsappLink =
    "https://wa.me/23057041742?text=" +
    encodeURIComponent(
      "Hello HorizonMRU, I am interested in the 500 Feet Waterfall Canyoning adventure."
    );

  return (
    <div style={{ background: "#F5F3EB", color: "#263238" }}>
      <Navbar />

      <main style={{ paddingTop: "100px" }}>
        <section
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "40px 20px 70px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "#56734A",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            ← Back to all adventures
          </Link>

          <div style={{ marginTop: "30px" }}>
            <p
              style={{
                color: "#D98232",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              HorizonMRU Canyoning Adventure
            </p>

            <h1
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.15,
                margin: "12px 0",
              }}
            >
              500 Feet Waterfall Canyoning
            </h1>

            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.8,
                maxWidth: "800px",
              }}
            >
              Discover one of Mauritius' most beautiful waterfalls
              through a guided canyoning adventure. Experience the
              spectacular 165-metre waterfall, flowing down in three
              impressive steps, while exploring the natural beauty
              of the island.
            </p>
          </div>

          <div
            style={{
              marginTop: "35px",
              borderRadius: "16px",
              overflow: "hidden",
              background: "#263238",
            }}
          >
            <video
              src={canyonVideo}
              controls
              playsInline
              preload="metadata"
              style={{
                display: "block",
                width: "100%",
                maxHeight: "650px",
                objectFit: "contain",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
              marginTop: "30px",
            }}
          >
            <div>
              <strong>Duration</strong>
              <p>Approximately 5 hours</p>
            </div>

            <div>
              <strong>Waterfall height</strong>
              <p>Approximately 165 metres, in three steps</p>
            </div>

            <div>
              <strong>Meeting point</strong>
              <p>Alexandra Falls Parking Area, Mauritius</p>
            </div>

            <div>
              <strong>Activity</strong>
              <p>Technical guided canyoning</p>
            </div>
          </div>

          <div
            style={{
              marginTop: "35px",
              padding: "28px",
              background: "#263238",
              color: "#F5F3EB",
              borderRadius: "14px",
            }}
          >
            <p
              style={{
                color: "#E58A32",
                fontWeight: 700,
                letterSpacing: "1px",
              }}
            >
              ADVENTURE PRICE
            </p>

            <h2 style={{ fontSize: "2rem", margin: "8px 0 20px" }}>
              MUR 6,500 / EUR 140
            </h2>

            <p style={{ lineHeight: 1.7 }}>
              Enjoy this special canyoning experience with
              appropriate safety equipment and professional guide
              support. We value safety, awareness and respect for
              the natural environment throughout the adventure.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "18px",
                padding: "14px 24px",
                borderRadius: "8px",
                background: "#E58A32",
                color: "#263238",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Book This Adventure on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

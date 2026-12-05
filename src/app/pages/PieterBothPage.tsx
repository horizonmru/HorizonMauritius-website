
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import pieterBothVideo from "../../assets/pieter-both-peak-720p-enhanced.mp4";

export default function PieterBothPage() {
  useEffect(() => {
    document.title =
"Pieter Both Hiking Mauritius | Summit Climb | HorizonMRU";
    const description =
    "Experience guided Pieter Both hiking and technical summit climbing in Mauritius. Join HorizonMRU for a 3 to 4-hour mountain adventure with safety equipment.";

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
      "https://www.horizonmru.com/pieter-both-trekking"
    );
  }, []);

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
              Pieter Both Mountain
              <br />
              Technical Summit Climb
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
             Discover Pieter Both, one of the most iconic mountains
in Mauritius, through a guided hiking and technical
summit climbing adventure. Experience spectacular
mountain views, challenging rocky terrain and the
satisfaction of reaching the summit with HorizonMRU
on a 3 to 4-hour guided adventure.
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
                <strong style={{ color: "#E58A32" }}>DURATION</strong>
                <p>3–4 hours</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>DIFFICULTY</strong>
                <p>7/10 · Technical</p>
              </div>
            </div>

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
              Book Your Pieter Both Climb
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
  src={pieterBothVideo}
  controls
  playsInline
  preload="metadata"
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
            Guided Pieter Both Summit Climb
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
Pieter Both is one of the most recognisable mountains
in Mauritius, distinguished by its iconic rock formation
at the summit. This guided mountain adventure combines
hiking, technical climbing and spectacular panoramic views.
The summit route is suited to adventurous visitors with
a good level of physical fitness who are looking for
a challenge beyond ordinary hiking.
</p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Safety and equipment
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Safety and awareness are essential throughout the
            experience. UIAA-certified safety equipment, including
            a harness and helmet, is provided, together with
            technical support during the climb.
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
            Our approach is centred on discovering nature,
            respecting the environment and creating positive
            experiences. We aim to help visitors appreciate
            Mauritius from a new perspective.
          </p>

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
              HORIZONMRU · PRICING
            </p>

            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "2.3rem",
                margin: "10px 0 25px",
              }}
            >
              Pieter Both Summit Climb
            </h2>

            <p style={{ fontSize: "1rem", marginBottom: "8px" }}>
              Price per person
            </p>

            <p
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "#E58A32",
                margin: "8px 0",
              }}
            >
              MUR 4,000
            </p>

            <p style={{ fontSize: "1.3rem", marginTop: "0" }}>
              EUR 80
            </p>

            <a
              href="https://wa.me/23057041742?text=Hello%20HorizonMRU%2C%20I%20would%20like%20to%20book%20the%20Pieter%20Both%20Summit%20Climb."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "20px",
                padding: "14px 30px",
                background: "#E58A32",
                color: "#263238",
                fontWeight: 700,
                textDecoration: "none",
                borderRadius: "5px",
              }}
            >
              Book on WhatsApp
            </a>
          </section>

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

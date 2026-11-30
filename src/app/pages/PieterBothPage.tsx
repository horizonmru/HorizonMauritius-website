
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import pieterBothSummit from "../../assets/pieter-both-summit.jpg";

export default function PieterBothPage() {
  useEffect(() => {
    document.title =
      "Pieter Both Mountain Summit Climb | HorizonMRU Mauritius";

    const description =
      "Experience a technical guided climb to the summit of Pieter Both Mountain in Mauritius with HorizonMRU. Duration 3–4 hours, difficulty 7/10.";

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
              Discover one of Mauritius's most iconic mountains
              through a technical climbing experience to its summit.
              Enjoy the challenge, the scenery and the satisfaction
              of reaching a remarkable natural landmark.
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
          <img
            src={pieterBothSummit}
            alt="Climbers standing on the rocky summit of Pieter Both Mountain in Mauritius"
            style={{
              width: "100%",
              maxHeight: "550px",
              objectFit: "cover",
              display: "block",
            }}
          />

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            A technical climb to an iconic summit
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Pieter Both is one of the most recognisable mountains
            in Mauritius. This experience is designed for visitors
            looking for a technical climb to the summit, combining
            physical effort, careful movement and an appreciation
            of the island's remarkable mountain environment.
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


import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import pitonImage from "../../assets/piton-petite-riviere-noire-summit.webp";

export default function PitonPetiteRiviereNoirePage() {
  useEffect(() => {
    document.title =
"Black River Peak Hiking Mauritius | HorizonMRU";

   const description =
  "Hike Black River Peak (Piton de la Petite Rivière Noire), the highest mountain in Mauritius at 828 metres, on a guided 2-hour adventure with HorizonMRU.";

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
      "https://www.horizonmru.com/piton-de-la-petite-riviere-noire"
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
              Piton de la Petite Rivière Noire
<br />
Black River Peak Hiking
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
          Discover Black River Peak, also known as Piton de la Petite
Rivière Noire, the highest mountain in Mauritius at 828 metres
above sea level. Join HorizonMRU for a guided hiking adventure
through beautiful natural landscapes and enjoy spectacular
panoramic views from the island's highest summit. This rewarding
mountain experience takes approximately two hours.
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
                <strong style={{ color: "#E58A32" }}>ELEVATION</strong>
                <p>828 metres</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>DURATION</strong>
                <p>Approximately 2 hours</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>DIFFICULTY</strong>
                <p>Medium</p>
              </div>
            </div>

            <a
              href="https://wa.me/23057041742?text=Hello%20HorizonMRU%2C%20I%20would%20like%20to%20book%20the%20Piton%20de%20la%20Petite%20Riviere%20Noire%20trek."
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
              Book Your Black River Peak Hike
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
            src={pitonImage}
            alt="Summit landscape at Piton de la Petite Rivière Noire in Mauritius"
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
          Discover Black River Peak, the Highest Mountain in Mauritius
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
           Rising to 828 metres, Black River Peak, also known as
Piton de la Petite Rivière Noire, is the highest mountain
in Mauritius. This guided hike offers an opportunity to
explore the island's natural mountain environment and
discover its impressive landscapes from a different
perspective with a local guide.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Your Guided Black River Peak Hiking Experience
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            The trek usually takes approximately two hours.
            With a medium difficulty level, it is a rewarding
            mountain experience for visitors with a reasonable
            level of fitness. Parking is available near the
            starting area.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Safety and environmental awareness
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Our guided experience places importance on safety,
            awareness and respect for the natural environment.
            Follow your guide's instructions, stay on the
            appropriate trail and help us preserve the beauty
            of Mauritius.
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
            Enjoy a memorable mountain experience with HorizonMRU.
            We want visitors to discover the island, appreciate
            its natural heritage and create positive memories
            along the way.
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
              HORIZONMRU - PRICING
            </p>

            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "2.3rem",
                margin: "10px 0 25px",
              }}
            >
              Piton de la Petite Rivière Noire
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
              MUR 2,000
            </p>

            <p style={{ fontSize: "1.3rem", marginTop: "0" }}>
              EUR 42
            </p>

            <a
              href="https://wa.me/23057041742?text=Hello%20HorizonMRU%2C%20I%20would%20like%20to%20book%20the%20Piton%20de%20la%20Petite%20Riviere%20Noire%20trek."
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
            Back to HorizonMRU
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

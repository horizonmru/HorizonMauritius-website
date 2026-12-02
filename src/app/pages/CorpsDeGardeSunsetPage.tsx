
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import sunsetImage from "../../assets/corps-de-garde-sunset.jpg";

export default function CorpsDeGardeSunsetPage() {
  useEffect(() => {
    document.title =
      "Corps de Garde Sunset Trekking Mauritius | HorizonMRU";

    const description =
      "Discover Corps de Garde with HorizonMRU on a guided sunset trek in Mauritius. Enjoy panoramic mountain views, beautiful landscapes and a memorable outdoor experience.";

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
      "https://www.horizonmru.com/corps-de-garde-sunset-trekking"
    );
  }, []);

  const bookingMessage =
    "Hello HorizonMRU, I am interested in booking the Corps de Garde Sunset Trekking experience. Please provide me with more information.";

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
              Corps de Garde
              <br />
              Sunset Trekking
            </h1>

            <p
              style={{
                maxWidth: "750px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Experience the beauty of Mauritius from the
              ridgeline of Corps de Garde. Enjoy a guided
              mountain hike timed to sunset, with beautiful
              views across the western plains and the Indian
              Ocean. Discover a special moment in nature
              with HorizonMRU.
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
                <strong style={{ color: "#E58A32" }}>
                  ELEVATION
                </strong>
                <p>720 metres</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  DIFFICULTY
                </strong>
                <p>Medium</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  DURATION
                </strong>
                <p>Timed to sunset</p>
              </div>

                           <div>
                <strong style={{ color: "#E58A32" }}>
                  STARTING POINT
                </strong>
                <p>Corps de Garde</p>
              </div>

                           <div>
                <strong style={{ color: "#E58A32" }}>
                  PRICE
                </strong>
                <p>MUR 1,500 / EUR 32</p>
              </div>
            </div>

            <a
              href={`https://wa.me/23057041742?text=${encodeURIComponent(bookingMessage)}`}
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
              Book Your Sunset Trek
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
            src={sunsetImage}
            alt="Sunset views from Corps de Garde mountain in Mauritius"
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
            Discover Corps de Garde
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Corps de Garde is one of the distinctive mountains
            of Mauritius. Its elevated ridgeline offers
            beautiful views across the surrounding landscape
            and towards the western coastline. As daylight
            fades, the changing colours of the sky create a
            memorable setting for a guided mountain experience.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            A Sunset Experience
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            This experience is planned around sunset so that
            you can appreciate the mountain scenery and the
            changing light over Mauritius. Enjoy the journey
            at a comfortable pace with guide support, taking
            time to appreciate the surroundings and the
            natural beauty of the island.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Safety and Environmental Awareness
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Your safety is an important part of the
            experience. Follow your guide's instructions,
            take care on uneven terrain and be aware of
            changing light conditions during the descent.
            We encourage respect for the natural environment
            and responsible exploration of Mauritius.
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
            Join HorizonMRU for a memorable sunset trekking
            experience. Discover the landscape, enjoy the
            views and create a special memory of Mauritius.
          </p>

          <a
            href={`https://wa.me/23057041742?text=${encodeURIComponent(bookingMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "14px 28px",
              background: "#174B35",
              color: "#FFFFFF",
              fontWeight: 700,
              textDecoration: "none",
              borderRadius: "5px",
            }}
          >
            Contact HorizonMRU
          </a>

          <br />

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

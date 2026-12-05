
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import sunsetImage from "../../assets/corps-de-garde-sunset.jpg";

export default function CorpsDeGardeSunsetPage() {
  useEffect(() => {
    document.title =
      "Corps de Garde Sunset Hiking Mauritius | HorizonMRU";

  const description =
  "Enjoy a guided 3-hour sunset hike on Corps de Garde mountain in Mauritius, with panoramic coastal views and a descent after dark. Headlamps provided.";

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
Guided Sunset Hiking
            </h1>

            <p
              style={{
                maxWidth: "750px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover the beauty of Mauritius through a guided sunset
hiking adventure on Corps de Garde mountain. Enjoy spectacular
panoramic views across the western plains and the Indian Ocean
as the sun sets over the island. Experience the transition
from daylight to darkness, followed by an adventurous guided
descent after nightfall. This memorable mountain adventure
takes approximately three hours, with headlamps provided
by HorizonMRU.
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
<p>Approximately 3 hours</p>
              </div>

                           <div>
                <strong style={{ color: "#E58A32" }}>
                  STARTING POINT
                </strong>
                <p>Corps de Garde</p>
              </div>

              <div>
  <strong style={{ color: "#E58A32" }}>
    EXPERIENCE
  </strong>
  <p>Sunset hike and night descent</p>
</div>

<div>
  <strong style={{ color: "#E58A32" }}>
    EQUIPMENT PROVIDED
  </strong>
  <p>Headlamp</p>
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
Book Your Sunset Hike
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
            Discover Corps de Garde Mountain in Mauritius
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
            Sunset Hiking and Descent After Dark
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
         This guided hiking adventure lasts approximately three hours
and is planned around sunset. Enjoy the changing colours of
the sky and panoramic views across Mauritius before beginning
your guided descent after dark. Headlamps are provided by
HorizonMRU, allowing you to experience the mountain from
a different perspective as night falls.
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
          Your safety is an important part of the experience.
Headlamps are provided by HorizonMRU for the guided
descent after dark. Follow your guide's instructions,
wear suitable hiking footwear, take care on uneven
terrain and remain aware of your surroundings.
We encourage responsible exploration and respect
for the natural environment of Mauritius.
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
    Corps de Garde Sunset Hiking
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
    MUR 1,500
  </p>

  <p style={{ fontSize: "1.3rem", marginTop: "0" }}>
    EUR 32
  </p>

  <a
    href={`https://wa.me/23057041742?text=${encodeURIComponent(bookingMessage)}`}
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

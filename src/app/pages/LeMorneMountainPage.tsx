import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import leMorneImage from "../../assets/le-morne-summit.webp";

export default function LeMorneMountainPage() {
  useEffect(() => {
    document.title =
      "Le Morne Mountain Trekking Mauritius | HorizonMRU";

    const description =
      "Discover Le Morne Brabant in Mauritius with HorizonMRU. Enjoy a guided mountain trek with standard, sunrise or sunset options and spectacular coastal views.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", description);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      "https://www.horizonmru.com/le-morne-mountain-trekking"
    );
  }, []);

  const standardMessage =
    "Hello HorizonMRU, I am interested in booking the standard Le Morne Mountain trekking experience (MUR 2,500 / EUR 55 per person). Please provide me with more information.";

  const sunriseMessage =
    "Hello HorizonMRU, I am interested in booking the Le Morne Mountain sunrise trekking experience (MUR 3,800 / EUR 75 per person). Please provide me with more information.";

  const sunsetMessage =
    "Hello HorizonMRU, I am interested in booking the Le Morne Mountain sunset trekking experience (MUR 3,800 / EUR 75 per person). Please provide me with more information.";

  const bookingStyle = {
    display: "inline-block",
    marginTop: "15px",
    padding: "14px 24px",
    background: "#E58A32",
    color: "#263238",
    fontWeight: 700,
    textDecoration: "none",
    borderRadius: "5px",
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
              Le Morne Brabant
              <br />
              Mountain Trekking
            </h1>

            <p
              style={{
                maxWidth: "750px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover one of Mauritius' most iconic mountains.
              Le Morne Brabant offers an unforgettable
              combination of mountain scenery, spectacular
              lagoon views and deep historical significance.
              Explore this remarkable UNESCO World Heritage
              Site with HorizonMRU and enjoy a guided mountain
              experience in the heart of Mauritius.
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
                <p>556 metres</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  DIFFICULTY
                </strong>
                <p>Moderate–Tactical</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  DURATION
                </strong>
                <p>Half-day</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  STARTING POINT
                </strong>
                <p>Le Morne Village</p>
              </div>
            </div>

            <a
              href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={bookingStyle}
            >
              Book Your Le Morne Trek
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
            src={leMorneImage}
            alt="Le Morne Brabant summit overlooking the turquoise lagoon in Mauritius"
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
            Discover Le Morne Brabant
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Rising 556 metres above the southwest coast,
            Le Morne Brabant is one of Mauritius' most
            recognisable mountains. Its dramatic landscape
            overlooks a beautiful turquoise lagoon and
            surrounding coastline. Beyond its natural beauty,
            the mountain carries an important place in
            Mauritian history and identity. It is recognised
            as a UNESCO World Heritage Site.
          </p>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Choose Your Le Morne Experience
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Choose the experience that suits your plans.
            Enjoy a standard half-day mountain trek, or
            discover Le Morne during the special atmosphere
            of sunrise or sunset.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "22px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #174B35",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                Standard Trekking
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                Discover the mountain, its remarkable
                landscape and panoramic lagoon views
                during a guided half-day experience.
              </p>

              <p
                style={{
                  color: "#174B35",
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  margin: "20px 0 5px",
                }}
              >
                MUR 2,500
              </p>

              <p>EUR 55 per person</p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                Book Standard Trek
              </a>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #E58A32",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                Sunrise Trekking
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                Experience the mountain in the early
                morning atmosphere and appreciate the
                changing light over the lagoon.
              </p>

              <p
                style={{
                  color: "#174B35",
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  margin: "20px 0 5px",
                }}
              >
                MUR 3,800
              </p>

              <p>EUR 75 per person</p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(sunriseMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                Book Sunrise Trek
              </a>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "8px",
                borderTop: "5px solid #E58A32",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: "1.5rem",
                }}
              >
                Sunset Trekking
              </h3>

              <p style={{ lineHeight: 1.7 }}>
                Enjoy the mountain scenery during the
                evening light and discover a different
                atmosphere over the southwest coast.
              </p>

              <p
                style={{
                  color: "#174B35",
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  margin: "20px 0 5px",
                }}
              >
                MUR 3,800
              </p>

              <p>EUR 75 per person</p>

              <a
                href={`https://wa.me/23057041742?text=${encodeURIComponent(sunsetMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={bookingStyle}
              >
                Book Sunset Trek
              </a>
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            A Mountain of Historical Significance
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Le Morne Brabant is a powerful symbol of freedom
            and remembrance in Mauritius. Its history is
            closely connected to the experiences of enslaved
            people who sought refuge on the mountain.
            Discovering Le Morne means appreciating not
            only its natural beauty, but also the important
            heritage it represents.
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
            Some sections of the ascent are technical and
            require careful movement and guide assistance.
            Your guide will support you throughout the
            experience, with attention to safety, awareness
            of the terrain and respect for the natural
            environment. We encourage responsible exploration
            and care for this remarkable landscape.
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
            Join HorizonMRU to discover Le Morne Brabant
            through a guided mountain experience. Enjoy
            the views, learn about the island's heritage
            and create lasting memories of Mauritius.
          </p>

          <a
            href={`https://wa.me/23057041742?text=${encodeURIComponent(standardMessage)}`}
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
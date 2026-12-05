
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import waterfallImage from "../../assets/500-feet-waterfall-final.webp";

export default function FiveHundredFeetTrekkingPage() {
  useEffect(() => {
    document.title =
      "500 Feet Waterfall Hiking Mauritius | HorizonMRU";

    const description =
      "Discover 500 Feet Waterfall in Mauritius on a guided half-day hike with HorizonMRU. Explore tropical trails, spectacular waterfall views and natural landscapes.";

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
      "https://www.horizonmru.com/500-feet-waterfall-trekking";
  }, []);

  const whatsappLink =
    "https://wa.me/23057041742?text=" +
    encodeURIComponent(
      "Hello HorizonMRU, I am interested in the 500 Feet Waterfall Trekking adventure."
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
        {/* GREEN UPPER SECTION */}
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
              500 Feet Waterfall
              <br />
              Guided Hiking Adventure
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover the spectacular 500 Feet Waterfall in Mauritius
              on a guided half-day hiking adventure with HorizonMRU.
              Explore lush tropical surroundings, scenic mountain
              landscapes and breathtaking waterfall views. Enjoy
              a memorable trekking experience with a local guide
              while respecting the natural environment.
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
                  DURATION
                </strong>
                <p>Half-day</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  DIFFICULTY
                </strong>
                <p>Easy–Moderate</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  ACTIVITY
                </strong>
                <p>Guided waterfall trekking</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  MEETING POINT
                </strong>
                <p>Confirmed when booking</p>
              </div>
            </div>

            <a
              href={whatsappLink}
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
              Book Your Waterfall Hike
            </a>
          </div>
        </section>

        {/* CREAM LOWER SECTION */}
        <section
          style={{
            maxWidth: "1100px",
            margin: "auto",
            padding: "65px 24px",
          }}
        >
          {/* ORIGINAL WATERFALL PHOTOGRAPH */}
          <img
            src={waterfallImage}
            alt="500 Feet Waterfall in Mauritius"
            style={{
              display: "block",
              width: "100%",
              maxHeight: "650px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          {/* DESTINATION INFORMATION */}
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "45px",
            }}
          >
            Discover 500 Feet Waterfall in Mauritius
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Discover a spectacular waterfall surrounded by
            lush vegetation and dramatic natural scenery.
            This guided waterfall hike offers an opportunity
            to explore the natural beauty of Mauritius
            beyond its beaches and coastal attractions.
          </p>

          {/* INTERNAL CANYONING LINK */}
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Looking for a Canyoning Adventure?
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            For a more technical adventure, discover our
            guided 500 Feet Waterfall canyoning experience
            and explore the waterfall through abseiling.
          </p>

          <Link
            to="/500-feet-waterfall-canyoning"
            style={{
              display: "inline-block",
              marginTop: "15px",
              color: "#174B35",
              fontWeight: 700,
              textDecoration: "underline",
            }}
          >
            Explore 500 Feet Waterfall Canyoning →
          </Link>

          {/* SAFETY INFORMATION */}
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Safety and guide support
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Enjoy this guided waterfall trekking experience with
            professional guide support. We value safety, awareness
            and respect for the natural environment throughout
            the adventure.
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
              500 Feet Waterfall Hiking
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
              MUR 2,500
            </p>

            <p style={{ fontSize: "1.3rem", marginTop: "0" }}>
              EUR 50
            </p>

            <a
              href={whatsappLink}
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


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
      "Experience 500 Feet Waterfall canyoning in Mauritius with HorizonMRU. Enjoy a guided 5-hour waterfall abseiling adventure with safety equipment provided.";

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
              Technical Canyoning Adventure
            </h1>

            <p
              style={{
                maxWidth: "700px",
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              Discover the spectacular 500 Feet Waterfall in Mauritius
              through a guided technical canyoning adventure with
              HorizonMRU. Experience waterfall abseiling in a dramatic
              natural setting, featuring an impressive 165-metre
              waterfall flowing down in three stages. Enjoy an
              approximately 5-hour adventure combining physical
              challenge, exploration and spectacular natural scenery.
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
                <p>Approximately 5 hours</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  WATERFALL HEIGHT
                </strong>
                <p>165 metres · Three stages</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  MEETING POINT
                </strong>
                <p>Alexandra Falls Parking Area, Mauritius</p>
              </div>

              <div>
                <strong style={{ color: "#E58A32" }}>
                  ACTIVITY
                </strong>
                <p>Technical guided canyoning</p>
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
              Book Your Canyoning Adventure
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
          {/* ORIGINAL CANYONING VIDEO */}
          <video
            src={canyonVideo}
            controls
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "650px",
              objectFit: "contain",
              display: "block",
              borderRadius: "8px",
              background: "#263238",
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
            Discover 500 Feet Waterfall Canyoning in Mauritius
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            Experience the dramatic landscapes of Mauritius
            through guided waterfall abseiling at 500 Feet
            Waterfall. Surrounded by lush vegetation and
            impressive natural scenery, this technical canyoning
            adventure offers a unique way to explore the island
            beyond its beaches.
          </p>

          {/* INTERNAL HIKING LINK */}
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "2rem",
              marginTop: "40px",
            }}
          >
            Prefer a Waterfall Hiking Adventure?
          </h2>

          <p style={{ lineHeight: 1.9, maxWidth: "850px" }}>
            If you prefer exploring the waterfall on foot,
            discover our guided half-day 500 Feet Waterfall
            hiking experience and enjoy the surrounding
            natural landscapes.
          </p>

          <Link
            to="/500-feet-waterfall-trekking"
            style={{
              display: "inline-block",
              marginTop: "15px",
              color: "#174B35",
              fontWeight: 700,
              textDecoration: "underline",
            }}
          >
            Explore 500 Feet Waterfall Hiking →
          </Link>

          {/* SAFETY INFORMATION */}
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
            Enjoy this special canyoning experience with
            appropriate safety equipment and professional guide
            support. We value safety, awareness and respect for
            the natural environment throughout the adventure.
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
              500 Feet Waterfall Canyoning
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
              MUR 6,500
            </p>

            <p style={{ fontSize: "1.3rem", marginTop: "0" }}>
              EUR 140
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

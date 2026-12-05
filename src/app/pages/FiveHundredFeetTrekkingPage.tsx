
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
             HorizonMRU Hiking Adventure
            </p>

            <h1
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.15,
                margin: "12px 0",
              }}
            >
              500 Feet Waterfall Hiking
            </h1>

            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.8,
                maxWidth: "800px",
              }}
            >
              Discover the spectacular 500 Feet Waterfall in Mauritius
on a guided half-day hiking adventure with HorizonMRU.
Explore lush tropical surroundings, scenic mountain
landscapes and breathtaking waterfall views. Enjoy
a memorable trekking experience with a local guide
while respecting the natural environment.
            </p>
          </div>

          <div
            style={{
              marginTop: "35px",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >
            <img
              src={waterfallImage}
              alt="500 Feet Waterfall in Mauritius"
              style={{
                display: "block",
                width: "100%",
                maxHeight: "650px",
                objectFit: "cover",
              }}
            />
          </div>
<h2
  style={{
    fontFamily: "'Oswald', sans-serif",
    fontSize: "2rem",
    marginTop: "40px",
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

<h2
  style={{
    fontFamily: "'Oswald', sans-serif",
    fontSize: "1.8rem",
    marginTop: "30px",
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
              <p>Half-day</p>
            </div>

            <div>
              <strong>Difficulty</strong>
              <p>Easy–Moderate</p>
            </div>

            <div>
              <strong>Activity</strong>
              <p>Guided waterfall trekking</p>
            </div>

            <div>
              <strong>Meeting point</strong>
              <p>Confirmed when booking</p>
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
             ADVENTURE PRICE PER PERSON
            </p>

            <h2 style={{ fontSize: "2rem", margin: "8px 0 20px" }}>
              MUR 2,500 / EUR 50
            </h2>

            <p style={{ lineHeight: 1.7 }}>
              Enjoy this guided waterfall trekking experience with
              professional guide support. We value safety, awareness
              and respect for the natural environment throughout
              the adventure.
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
             Book Your Waterfall Hike on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


import aboutWaterfallCanyoning from "../../assets/about-waterfall-canyoning.jpg";
import aboutWaterfallCanyoningMobile from "../../assets/about-waterfall-canyoning-balanced.webp";

export function About() {
  return (
    <section
      id="about"
      style={{ background: "#F5F3EB", padding: "8rem 6vw" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "center",
        }}
        className="about-grid"
      >
        
        {/* Image */}
        <div style={{ position: "relative" }}>
<picture>
  <source
    media="(max-width: 600px)"
    srcSet={aboutWaterfallCanyoningMobile}
    type="image/webp"
  />
  <img
    src={aboutWaterfallCanyoning}
    loading="lazy"
    decoding="async"
    alt="Adventurer abseiling down a waterfall in Mauritius"
    style={{
      width: "100%",
      height: "600px",
      objectFit: "cover",
      objectPosition: "58% center",
      display: "block",
    }}
  />
</picture>          {/* Accent border */}
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              right: "-20px",
              width: "60%",
              height: "60%",
              border: "2px solid #E58A32",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Text */}

        <div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#096B85",
              marginBottom: "1.2rem",
            }}
          >
            Who We Are
          </div>

          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              lineHeight: "1",
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              color: "#174B35",
              marginBottom: "1.8rem",
            }}
          >
            BORN FROM THE<br />
            <span style={{ color: "#A95110" }}>WILD</span>
          </h2>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              color: "rgba(38,50,56,0.78)",
              lineHeight: "1.9",
              marginBottom: "1.5rem",
            }}
          >
            HORIZONMRU was founded to make the natural wonders of Mauritius accessible to everyone. We believe that even the most challenging peaks and hidden waterfalls can be explored with confidence when supported by experienced guides and a positive mindset.
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              color: "rgba(38,50,56,0.78)",
              lineHeight: "1.9",
              marginBottom: "1.5rem",
            }}
          >
            Guided by the belief that where there is a will, there is a way, we create safe, inclusive, and environmentally responsible adventures that inspire people to discover new horizons, build confidence, and develop a deeper connection with nature.
          </p>

          <p
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "1.1rem",
              color: "#A95110",
              letterSpacing: "0.05em",
              lineHeight: "1.7",
            }}
          >
            Your adventure. Your passion. Your horizon.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}

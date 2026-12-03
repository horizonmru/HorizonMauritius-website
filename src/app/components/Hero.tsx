import { ChevronDown, Star, Facebook, Users, Instagram, Music2 } from "lucide-react";
import heroWaterfallAbseiling from "../../assets/hero-waterfall-abseiling.webp";
import heroWaterfallAvif from "../../assets/hero-waterfall-abseiling-balanced.avif";

const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?kgmid=/g/11ymhvx4n4&hl=en-MU&q=Horizonmru&shem=epsd1,rimspwouoe,rimspwouohe&shndl=30&source=sh/x/loc/osrp/m5/4&kgs=560f0570d7f08f42&utm_source=epsd1,rimspwouoe,rimspwouohe,sh/x/loc/osrp/m5/4&sei=wRoEa7qkMqrr7_UPxOaV2Q8#lrd=0xa74c9a080c965d89:0x8106071035122719,1,,,,";

export function Hero() {
  const scrollToTours = () => {
    document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full"
      style={{ height: "100svh", minHeight: "600px", background: "#174B35" }}
    >
          {/* Background image */}
      <picture>
        <source
          srcSet={heroWaterfallAvif}
          type="image/avif"
        />
        <img
          src={heroWaterfallAbseiling}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
          }}
        />
      </picture>
      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(38,50,56,0.85) 0%, rgba(38,50,56,0.4) 60%, rgba(38,50,56,0.1) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(38,50,56,0.9) 0%, transparent 50%)",
        }}
      />

      {/* Content */}
      <div
        className="relative h-full flex flex-col justify-center"
        style={{ padding: "0 6vw", maxWidth: "900px" }}
      >
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#E58A32",
            marginBottom: "1.5rem",
          }}
        >
          OUTDOOR ADVENTURE
        </div>
        <h1
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: "0.95",
            letterSpacing: "-0.01em",
            color: "#F5F3EB",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          BELIEVE AND<br />
          <span style={{ color: "#E58A32" }}>ACHIEVE</span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            fontWeight: 300,
            color: "rgba(245,243,235,0.8)",
            maxWidth: "800px",
            lineHeight: "1.7",
            marginBottom: "2.5rem",
            textAlign: "justify",
          }}
        >
          Explore the beauty of Mauritius through unforgettable trekking and canyoning adventures. From spectacular summit views and rugged mountain trails to refreshing canyon descents and waterfalls, our guided experiences are perfect for anyone eager to discover the island from a new perspective.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onClick={scrollToTours}
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "#E58A32",
              color: "#263238",
              border: "none",
              padding: "16px 36px",
              cursor: "pointer",
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#F2A04B";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#E58A32";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Explore Tours
          </button>
          <a
            href="https://wa.me/+23057041742"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#F5F3EB",
              border: "2px solid rgba(245,243,235,0.5)",
              padding: "14px 34px",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#F5F3EB";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,243,235,0.5)";
            }}
          >
            Contact Us
          </a>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.6rem",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#E58A32",
              border: "2px solid #E58A32",
              padding: "14px 34px",
              textDecoration: "none",
            }}
          >
            <Star className="w-4 h-4" />
                      Review
          </a>
        </div>

        {/* Social media links */}
        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "1.5rem",
        }}>
          {[
            {
              Icon: Facebook,
              url: "https://www.facebook.com/share/18wmSb5cMn/",
              label: "Follow HorizonMRU on Facebook",
            },
            {
              Icon: Users,
              url: "https://www.facebook.com/share/1JDbJCFYdi/",
              label: "Join the HorizonMRU Facebook group",
            },
            {
              Icon: Instagram,
              url: "https://www.instagram.com/horizonmauritius/",
              label: "Follow HorizonMRU on Instagram",
            },
            {
              Icon: Music2,
              url: "https://www.tiktok.com/@horizonmauritius",
              label: "Follow HorizonMRU on TikTok",
            },
          ].map(({ Icon, url, label }) => (
            <a
              key={label}
              href={url}
              aria-label={label}
              title={label}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(38,50,56,0.85)",
                border: "1px solid rgba(245,243,235,0.6)",
                color: "#F5F3EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s, color 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E58A32";
                e.currentTarget.style.color = "#263238";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(38,50,56,0.85)";
                e.currentTarget.style.color = "#F5F3EB";
              }}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </a>
          ))}
        </div>

      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-6 right-8"
        style={{ animation: "bounce 2s infinite" }}
      >
        <ChevronDown
          className="w-6 h-6"
          style={{ color: "rgba(245,243,235,0.4)" }}
        />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </section>
  );
}

import { Mountain, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "#174B35",
        borderTop: "1px solid rgba(245,243,235,0.06)",
        padding: "4rem 6vw 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
              <Mountain className="w-5 h-5" style={{ color: "#E58A32" }} />
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  color: "#F5F3EB",
                  letterSpacing: "0.08em",
                }}
              >
                HORIZON<span style={{ color: "#E58A32" }}>MRU</span>
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                color: "rgba(245,243,235,0.5)",
                lineHeight: "1.75",
                maxWidth: "260px",
                marginBottom: "1.5rem",
              }}
            >
              Expert-guided trekking and canyoning for those who push their limits.
              Based in Innsbruck, operating worldwide.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "rgba(245,243,235,0.06)",
                    border: "1px solid rgba(245,243,235,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(245,243,235,0.5)",
                    transition: "background 0.2s, color 0.2s, border-color 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(229,138,50,0.15)";
                    (e.currentTarget as HTMLElement).style.borderColor = "#E58A32";
                    (e.currentTarget as HTMLElement).style.color = "#E58A32";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(245,243,235,0.06)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,243,235,0.1)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(245,243,235,0.5)";
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Explore",
              links: [
                { label: "About Us", id: "about" },
                { label: "Tours", id: "tours" },
                { label: "Gallery", id: "gallery" },
                { label: "Contact", id: "contact" },
              ],
            },
            {
              title: "Tours",
              links: [
                { label: "Summit Quest", id: "tours" },
                { label: "Gorge Descent", id: "tours" },
                { label: "Wild Combo", id: "tours" },
                { label: "Private Trips", id: "contact" },
              ],
            },
            {
              title: "Info",
              links: [
                { label: "Safety Policy", id: "about" },
                { label: "Gear Guide", id: "about" },
                { label: "FAQ", id: "about" },
                { label: "Reviews", id: "testimonials" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#F5F3EB",
                  marginBottom: "1.25rem",
                }}
              >
                {col.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {col.links.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollTo(link.id)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 300,
                      color: "rgba(245,243,235,0.5)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      padding: 0,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#E58A32")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(245,243,235,0.5)")}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid rgba(245,243,235,0.06)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 300,
              color: "rgba(245,243,235,0.3)",
            }}
          >
            © 2026 HorizonMRU Adventures. All rights reserved.
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 300,
              color: "rgba(245,243,235,0.3)",
            }}
          >
            Privacy Policy · Terms & Conditions
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

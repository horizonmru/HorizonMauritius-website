import { useLocation, useNavigate } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { footerTranslations } from "../i18n/footer";

import { Mountain, Instagram, Facebook, Users, Music2 } from "lucide-react";

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = getLanguage(location.pathname);
  const homePath = localizedRoutes.home[language];
  const t = footerTranslations[language];
  const scrollTo = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(homePath + "#" + id);
    }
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
                color: "#B0BEC5",
                lineHeight: "1.75",
                maxWidth: "260px",
                marginBottom: "1.5rem",
              }}
            >
              {t.description}
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
            {[
  {
    Icon: Facebook,
    url: "https://www.facebook.com/share/18wmSb5cMn/",
    label: t.facebook,
  },
  {
    Icon: Users,
    url: "https://www.facebook.com/share/1JDbJCFYdi/",
    label: t.facebookGroup,
  },
  {
    Icon: Instagram,
    url: "https://www.instagram.com/horizonmauritius/",
    label: t.instagram,
  },
  {
    Icon: Music2,
    url: "https://www.tiktok.com/@horizonmauritius",
    label: t.tiktok,
  },
].map(({ Icon, url, label }) => (
  <a
    key={url}
    href={url}
    aria-label={label}
    title={label}
    target="_blank"
    rel="noopener noreferrer"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "rgba(245,243,235,0.06)",
                    border: "1px solid rgba(245,243,235,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#B0BEC5",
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
                    (e.currentTarget as HTMLElement).style.color = "#B0BEC5";
                  }}
                >
<Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              key: "explore", title: t.explore,
              links: [
                { key: "aboutUs", label: t.aboutUs, id: "about" },
                { key: "tours", label: t.tours, id: "tours" },
                { key: "gallery", label: t.gallery, id: "gallery" },
                { key: "contact", label: t.contact, id: "contact" },
              ],
            },
            {
              key: "tours", title: t.tours,
              links: [
                { key: "summitQuest", label: t.summitQuest, id: "tours" },
                { key: "gorgeDescent", label: t.gorgeDescent, id: "tours" },
                { key: "wildCombo", label: t.wildCombo, id: "tours" },
                { key: "privateTrips", label: t.privateTrips, id: "contact" },
              ],
            },
            {
              key: "info", title: t.info,
              links: [
                { key: "safetyPolicy", label: t.safetyPolicy, id: "about" },
                { key: "gearGuide", label: t.gearGuide, id: "about" },
                { key: "faq", label: t.faq, id: "about" },
                { key: "reviews", label: t.reviews, id: "testimonials" },
              ],
            },
          ].map((col) => (
            <div key={col.key}>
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
                    key={link.key}
                    onClick={() => scrollTo(link.id)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 300,
                      color: "#B0BEC5",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      padding: 0,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#E58A32")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#B0BEC5")}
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
              color: "#B0BEC5",
            }}
          >
            {t.copyright}
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 300,
              color: "#B0BEC5",
            }}
          >
            {t.privacyPolicy} · {t.termsConditions}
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



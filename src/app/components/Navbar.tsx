import { useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { navigationTranslations } from "../i18n/navigation";
import { activityTranslations } from "../i18n/activities";


import { useState, useEffect } from "react";
import { Menu, X, Mountain, ChevronDown } from "lucide-react";
import { LanguageSelector } from "./LanguageSelector";

export function Navbar() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const homePath = localizedRoutes.home[language];
  const t = navigationTranslations[language];
  const activities = activityTranslations[language];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mainLinks = [
    { label: t.about, href: homePath + "#about" },
    { label: t.gallery, href: homePath + "#gallery" },
    { label: t.testimonials, href: homePath + "#testimonials" },
    { label: t.contact, href: homePath + "#contact" },
  ];

  const tourLinks = [
   { label: activities.pieterBoth, href: localizedRoutes.pieterBoth[language] },
    { label: activities.sevenCascadesTrekking, href: localizedRoutes.sevenCascadesTrekking[language] },
 { label: activities.sevenCascadesCanyoning, href: localizedRoutes.sevenCascadesCanyoning[language] },
    { label: activities.fiveHundredFeetTrekking, href: localizedRoutes.fiveHundredFeetTrekking[language] },
   { label: activities.fiveHundredFeetCanyoning, href: localizedRoutes.fiveHundredFeetCanyoning[language] },
  { label: activities.piton, href: localizedRoutes.pitonPetiteRiviereNoire[language] },
   { label: activities.corpsDeGarde, href: localizedRoutes.corpsDeGarde[language] },
    { label: activities.leMorne, href: localizedRoutes.leMorne[language] },
  ];

  const linkStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.85rem",
    fontWeight: 500,
    color: "#F5F3EB",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    textDecoration: "none",
    whiteSpace: "nowrap" as const,
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setToursOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(23,75,53,0.97)" : "rgba(23,75,53,0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: scrolled
          ? "1px solid rgba(245,243,235,0.08)"
          : "none",
      }}
    >
      <div className="horizon-navbar-row max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href={homePath}
          onClick={closeMenu}
          className="horizon-navbar-brand flex items-center gap-2"
          style={{ textDecoration: "none" }}
        >
          <Mountain className="horizon-navbar-mountain w-6 h-6" style={{ color: "#E58A32" }} />
          <span
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "1.4rem",
              color: "#F5F3EB",
              letterSpacing: "0.08em",
            }}
          >
            HORIZON<span style={{ color: "#E58A32" }}>MRU</span>
          </span>
          <svg
            className="horizon-mauritius-flag"
            width="30"
            height="20"
            viewBox="0 0 60 40"
            role="img"
            aria-label="Mauritius"
            style={{ flexShrink: 0 }}
          >
            <rect width="60" height="10" y="0" fill="#EA2839" />
            <rect width="60" height="10" y="10" fill="#1A206D" />
            <rect width="60" height="10" y="20" fill="#FFD500" />
            <rect width="60" height="10" y="30" fill="#00A551" />
          </svg>
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-5">
<LanguageSelector />
          <a href={homePath + "#about"} style={linkStyle}>
            {t.about}
          </a>

          {/* Tours dropdown */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setToursOpen(true)}
            onMouseLeave={() => setToursOpen(false)}
          >
            <button
              type="button"
              onClick={() => setToursOpen(!toursOpen)}
              aria-expanded={toursOpen}
              style={{
                ...linkStyle,
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              {t.tours}
              <ChevronDown
                size={15}
                style={{
                  transition: "transform 0.2s",
                  transform: toursOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {toursOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "-15px",
                  paddingTop: "15px",
                  width: "290px",
                  zIndex: 60,
                }}
              >
                <div
                  style={{
                    background: "rgba(23,75,53,0.99)",
                    border: "1px solid rgba(245,243,235,0.12)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
                    padding: "10px 0",
                  }}
                >
                  {tourLinks.map((tour) => (
                    <a
                      key={tour.href}
                      href={tour.href}
                      onClick={() => setToursOpen(false)}
                      style={{
                        display: "block",
                        padding: "11px 18px",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.78rem",
                        color: "#F5F3EB",
                        textDecoration: "none",
                        transition: "background 0.2s, color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#E58A32";
                        e.currentTarget.style.background = "rgba(245,243,235,0.06)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#F5F3EB";
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {tour.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {mainLinks.slice(1).map((link) => (
            <a key={link.href} href={link.href} style={linkStyle}>
              {link.label}
            </a>
          ))}

          <a
            href="https://wa.me/23057041742"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              ...linkStyle,
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              background: "#E58A32",
              color: "#263238",
              padding: "10px 18px",
            }}
          >
            {t.bookNow}
          </a>
        </div>

     {/* Mobile language selector and menu toggle */}
<div className="horizon-mobile-controls lg:hidden flex items-center gap-3">
  <LanguageSelector />

  <button
    className="horizon-menu-toggle lg:hidden"
          aria-label={t.toggleMenu}
          aria-expanded={menuOpen}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#F5F3EB",
          }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
                   )}
        </button>
      </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          className="lg:hidden"
          style={{
            background: "rgba(23,75,53,0.98)",
            borderTop: "1px solid rgba(245,243,235,0.08)",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.3rem",
            maxHeight: "75vh",
            overflowY: "auto",
          }}
        >
          <a href={homePath + "#about"} onClick={closeMenu} style={{ ...linkStyle, fontSize: "1rem" }}>
            {t.about}
          </a>

          {/* Mobile Tours dropdown */}
          <div>
            <button
              type="button"
              onClick={() => setToursOpen(!toursOpen)}
              aria-expanded={toursOpen}
              style={{
                ...linkStyle,
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
              }}
            >
              {t.tours}
              <ChevronDown
                size={17}
                style={{
                  transform: toursOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              />
            </button>

            {toursOpen && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  padding: "1rem 0 0 1rem",
                  borderLeft: "2px solid #E58A32",
                  marginTop: "1rem",
                }}
              >
                {tourLinks.map((tour) => (
                  <a
                    key={tour.href}
                    href={tour.href}
                    onClick={closeMenu}
                    style={{
                      ...linkStyle,
                      fontSize: "0.85rem",
                      textTransform: "none",
                      whiteSpace: "normal",
                    }}
                  >
                    {tour.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {mainLinks.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{ ...linkStyle, fontSize: "1rem" }}
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://wa.me/23057041742"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            style={{
              ...linkStyle,
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              background: "#E58A32",
              color: "#263238",
              padding: "14px 24px",
              alignSelf: "flex-start",
            }}
          >
            {t.bookNow}
          </a>
        </div>
      )}
          <style>{`
        .horizon-menu-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          padding: 0;
        }

        .horizon-menu-toggle svg {
          width: 26px;
          height: 26px;
          flex-shrink: 0;
        }

        @media (max-width: 480px) {
          .horizon-navbar-row {
            padding-left: 16px;
            padding-right: 16px;
            padding-top: 10px;
            padding-bottom: 10px;
            gap: 6px;
          }

          .horizon-navbar-brand {
            gap: 4px;
            flex-shrink: 0;
            white-space: nowrap;
          }

          .horizon-navbar-brand > span {
            font-size: 1.05rem !important;
            letter-spacing: 0.02em !important;
          }

          .horizon-navbar-mountain {
            width: 18px;
            height: 18px;
            flex-shrink: 0;
          }

          .horizon-mauritius-flag {
            width: 21px;
            height: 14px;
          }

          .horizon-mobile-controls {
            gap: 4px;
            flex-shrink: 0;
          }

          .horizon-language-selector {
            gap: 6px !important;
          }

          .horizon-language-selector > a {
            font-size: 0.7rem !important;
          }

          .horizon-language-globe {
            display: none;
          }
        }

        @media (max-width: 340px) {
          .horizon-navbar-brand > span {
            font-size: 0.95rem !important;
          }

          .horizon-language-selector {
            gap: 4px !important;
          }
        }
      `}</style>
    </nav>
  );
}





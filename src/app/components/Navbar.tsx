
import { useState, useEffect } from "react";
import { Menu, X, Mountain, ChevronDown } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mainLinks = [
    { label: "About", href: "/#about" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Contact", href: "/#contact" },
  ];

  const tourLinks = [
    { label: "Pieter Both Mountain Trekking", href: "/pieter-both-trekking" },
    { label: "7 Cascades Trekking", href: "/7-cascades-trekking" },
    { label: "7 Cascades Canyoning", href: "/7-cascades-canyoning" },
    { label: "500 Feet Waterfall Trekking", href: "/500-feet-waterfall-trekking" },
    { label: "500 Feet Waterfall Canyoning", href: "/500-feet-waterfall-canyoning" },
  { label: "Piton de la Petite Rivière Noire", href: "/piton-de-la-petite-riviere-noire" },
    { label: "Corps de Garde Sunset", href: "/corps-de-garde-sunset-trekking" },
    { label: "Le Morne Mountain", href: "/le-morne-mountain-trekking" },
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
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
          style={{ textDecoration: "none" }}
        >
          <Mountain className="w-6 h-6" style={{ color: "#E58A32" }} />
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
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-5">
          <a href="/#about" style={linkStyle}>
            About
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
              Tours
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
                      key={tour.label}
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
            <a key={link.label} href={link.href} style={linkStyle}>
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
            Book Now
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden"
          aria-label="Toggle navigation menu"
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
          <a href="/#about" onClick={closeMenu} style={{ ...linkStyle, fontSize: "1rem" }}>
            About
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
              Tours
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
                    key={tour.label}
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
              key={link.label}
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
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}

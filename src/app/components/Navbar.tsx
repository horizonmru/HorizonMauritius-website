
import { useState, useEffect } from "react";
import { Menu, X, Mountain } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "/#about" },
    { label: "Tours", href: "/#tours" },
    { label: "Pieter Both", href: "/pieter-both-trekking" },
    { label: "7 Cascades", href: "/7-cascades-canyoning" },
{ label: "500 Feet Canyoning", href: "/500-feet-waterfall-canyoning" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Contact", href: "/#contact" },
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

  const closeMenu = () => setMenuOpen(false);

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
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={linkStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#E58A32";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#F5F3EB";
              }}
            >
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
          }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              style={{
                ...linkStyle,
                fontSize: "1rem",
              }}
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

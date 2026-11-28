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

  const links = ["About", "Tours", "Gallery", "Testimonials", "Contact"];

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(23,75,53,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,243,235,0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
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
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 500,
                color: "#F5F3EB",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                background: "none",
                border: "none",
                cursor: "pointer",
                opacity: 0.85,
                transition: "opacity 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.opacity = "1";
                (e.target as HTMLElement).style.color = "#E58A32";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.opacity = "0.85";
                (e.target as HTMLElement).style.color = "#F5F3EB";
              }}
            >
              {link}
            </button>
          ))}
          <a
            href="https://wa.me/+23057041742"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "#E58A32",
              color: "#263238",
              border: "none",
              padding: "10px 24px",
              cursor: "pointer",
              transition: "background 0.2s",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.background = "#F2A04B")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.background = "#E58A32")}
          >
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#F5F3EB" }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(23,75,53,0.98)",
            borderTop: "1px solid rgba(245,243,235,0.08)",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1rem",
                fontWeight: 500,
                color: "#F5F3EB",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {link}
            </button>
          ))}
          <a
            href="https://wa.me/+23057041742"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "#E58A32",
              color: "#263238",
              border: "none",
              padding: "14px 24px",
              cursor: "pointer",
              alignSelf: "flex-start",
              textDecoration: "none",
            }}
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}

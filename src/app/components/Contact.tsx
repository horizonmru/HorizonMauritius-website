import { Phone, Mail, MapPin } from "lucide-react";
import finalAdventureVideo from "../../assets/final-adventure-720p.mp4";

export function Contact() {
  return (
    <section id="contact" style={{ background: "#F5F3EB", padding: "0" }}>
      {/* CTA Banner */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <video
          src={finalAdventureVideo}
          aria-label="HorizonMRU outdoor adventure in Mauritius"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "relative",
            padding: "7rem 6vw",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(38,50,56,0.82)",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: "700px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#E58A32",
                marginBottom: "1rem",
              }}
            >
              Ready to Go?
            </div>
            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: "1",
                textTransform: "uppercase",
                color: "#F5F3EB",
                marginBottom: "1.5rem",
              }}
            >
              YOUR NEXT<br />
              <span style={{ color: "#E58A32" }}>EXPEDITION</span><br />
              STARTS HERE
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: "1rem",
                color: "rgba(245,243,235,0.75)",
                lineHeight: "1.75",
              }}
            >
              Contact us directly by WhatsApp or email to start planning your
              next Mauritius adventure.
            </p>
          </div>
        </div>
      </div>

      {/* Contact info */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          padding: "6rem 6vw",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "1.8rem",
              textTransform: "uppercase",
              color: "#174B35",
              marginBottom: "2rem",
              letterSpacing: "0.02em",
            }}
          >
            Get in Touch
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {[
              { Icon: Phone, label: "WhatsApp", value: "+23057041742" },
              { Icon: Mail, label: "Email", value: "horizonmru@gmail.com" },
              { Icon: MapPin, label: "Base Camp", value: "PORT-LOUIS" },
            ].map(({ Icon, label, value }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "rgba(229,138,50,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#E58A32" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.7rem",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "rgba(38,50,56,0.62)",
                      marginBottom: "2px",
                    }}
                  >
                    {label}
                  </div>
                  {label === "WhatsApp" ? (
                    <a
                      href="https://wa.me/+23057041742"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.95rem",
                        color: "#168AAD",
                        textDecoration: "none",
                      }}
                    >
                      {value}
                    </a>
                  ) : (
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.95rem",
                        color: "#263238",
                      }}
                    >
                      {value}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}

import { useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { whyUsTranslations } from "../i18n/whyUs";

import { Shield, Map, Leaf, Award, Radio, Heart } from "lucide-react";

const features = [
  {
    Icon: Shield,
    title: "Safety First",
    desc: "Our guide holds a First Aider certification and is a certified Life Saver with the Royal Life Saving Society. Every route is risk-assessed before departure.",
  },
  {
    Icon: Map,
    title: "Small Groups",
    desc: "A maximum number of participants is determined based on fitness level, ability, and weather conditions. For larger groups, additional guides are brought in to ensure better safety for all.",
  },
  {
    Icon: Award,
    title: "Certified Experts",
    desc: "Our guide holds the Singapore National Climbing Standards (SNCS) certification, with Level 2 in Climbing, Abseiling, and Rigging.",
  },
  {
    Icon: Leaf,
    title: "Leave No Trace",
    desc: "We operate under strict LNT principles. Your adventure shouldn't cost the wilderness anything.",
  },
  {
    Icon: Radio,
    title: "Full Communications",
    desc: "Our guides are fluent in English and French, spoken and written. Network coverage is available island-wide, and for larger groups in the outdoors, Push-to-Talk (PTT) radio communication may be used for enhanced coordination and safety.",
  },
  {
    Icon: Heart,
    title: "Lifetime Community",
    desc: "HorizonMRU promotes a strong commitment and engagement in delivering a quality service — because every adventurer deserves an experience they can trust.",
  },
];

export function WhyUs() {
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = whyUsTranslations[language];
  return (
    <section
      style={{ background: "#263238", padding: "8rem 6vw", borderTop: "1px solid rgba(245,243,235,0.06)" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem", maxWidth: "560px" }}>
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
            {t.eyebrow}
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              lineHeight: "1",
              textTransform: "uppercase",
              color: "#F5F3EB",
            }}
          >
            {t.headingFirst}<br />
            <span style={{ color: "#E58A32" }}>{t.headingSecond}</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "0",
          }}
        >
          {features.map((f, i) => (
            <div
              key={f.title}
              style={{
                padding: "2.5rem",
                borderTop: "1px solid rgba(245,243,235,0.06)",
                borderLeft: i % 3 !== 0 ? "1px solid rgba(245,243,235,0.06)" : "none",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  i % 2 === 0 ? "rgba(229,138,50,0.06)" : "rgba(22,138,173,0.08)")
              }
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
              className="feature-card"
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: i % 2 === 0 ? "rgba(229,138,50,0.14)" : "rgba(22,138,173,0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}
              >
               <f.Icon className="w-5 h-5" style={{ color: i % 2 === 0 ? "#E58A32" : "#65C5DE" }} />
              </div>
              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.15rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "#F5F3EB",
                  marginBottom: "0.75rem",
                }}
              ><f.Icon className="w-5 h-5" style={{ color: i % 2 === 0 ? "#E58A32" : "#65C5DE" }} />
                {t.features[i].title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.88rem",
                  fontWeight: 300,
                  color: "#B0BEC5",
                  lineHeight: "1.75",
                }}
              >
                {t.features[i].desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .feature-card {
            border-left: none !important;
          }
        }
      `}</style>
    </section>
  );
}


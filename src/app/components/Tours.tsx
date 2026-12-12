import { useState } from "react";
import { LazyVideo } from "./LazyVideo";
import { Link, useLocation } from "react-router-dom";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { toursTranslations } from "../i18n/tours";
import { tourDetails } from "../i18n/tourDetails";
import { Clock, Mountain, ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import fiveHundredFeetWaterfall from "../../assets/500-feet-waterfall-final.webp";
import canyonSevenCascadesVideo from "../../assets/canyon-seven-cascades-720p-enhanced.mp4";
import fiveHundredFeetCanyoningVideo from "../../assets/500-feet-waterfall-canyoning-720p.mp4";
import corpsDeGardeSunset from "../../assets/corps-de-garde-sunset.jpg";
import leMorneSummit from "../../assets/le-morne-summit.webp";
import pieterBothSummit from "../../assets/pieter-both-summit.webp";
import pieterBothVideo from "../../assets/pieter-both-peak-720p-enhanced.mp4";
import pitonPetiteRiviereNoireSummit from "../../assets/piton-petite-riviere-noire-summit.webp";
import sevenCascadesTamarinFalls from "../../assets/seven-cascades-tamarin-falls-premium.webp";
import pieterBothVideoPoster from "../../assets/pieter-both-video-poster.webp";
import sevenCascadesCanyoningVideoPoster from "../../assets/seven-cascades-canyoning-video-poster.webp";
import fiveHundredFeetCanyoningVideoPoster from "../../assets/500-feet-canyoning-video-poster.webp";

type Category = "All" | "Trekking" | "Canyoneering" | "Waterfalls";

const tours = [
  {
    id: 1,
    category: "Trekking" as Category,
    tag: "Trekking",
    title: "Pieter Both Mountain",
    subtitle: "Trekking adventure — 820m",
    img: pieterBothVideo,
    imgAlt: "Climbers standing on the rocky summit of Pieter Both Mountain",
    height: "820m",
    difficulty: "Tactical 7/10",
    difficultyColor: "#E58A32",
    startingPoint: "La Laura Parking",
    duration: "3–4 hours",
    provided: ["UIAA Certified Safety Equipment", "Harness & Helmet", "Technical Support"],
    rating: 4.9,
    reviews: 87,
    description:
      "One of the most thrilling trekking experiences on the island. Ascend the rugged flanks of Pieter Both, Mauritius' iconic peaked mountain, with fully certified technical guides. Equipment meets international UIAA standards.",
    featured: false,
  },
  {
    id: 7,
    category: "Waterfalls" as Category,
    tag: "Waterfall",
    title: "7 Cascades — Tamarin Falls",
    subtitle: "The legendary seven-tiered falls",
    img: sevenCascadesTamarinFalls,
    imgAlt: "Hikers overlooking waterfalls and rocky pools at Tamarin Falls",
    height: "7 Tiers",
    difficulty: "Easy–Moderate",
    difficultyColor: "#65C5DE",
    startingPoint: "Henrietta",
    duration: "Half Loop ~3h · Full Loop 3–4h",
    provided: ["Expert Guide", "Safety Equipment", "Jungle Trail Navigation"],
    rating: 4.9,
    reviews: 134,
    description:
      "Tamarin Falls — locally known as 7 Cascades — is a series of seven breathtaking waterfalls deep in the Mauritius highlands. A rewarding jungle hike leads to multiple viewpoints and natural swimming pools.",
    featured: false,
  },
  {
    id: 8,
    category: "Canyoneering" as Category,
    tag: "Canyoneering",
    title: "Canyon 7 Cascades",
    subtitle: "Canyoneering through Tamarin Falls",
    img: canyonSevenCascadesVideo,
    imgAlt: "Adventurer in helmet rappelling beside waterfall",
    height: "7 Cascades",
    difficulty: "Tactical",
    difficultyColor: "#E58A32",
    startingPoint: "Henrietta",
    duration: "4 hours",
    provided: ["UIAA Safety Equipment", "Harness & Helmet", "Certified Guides", "Technical Support"],
    rating: 5.0,
    reviews: 59,
    description:
      "For those seeking maximum thrills — descend through the iconic 7 Cascades via canyoneering. Rappel down live waterfalls, slide through natural chutes, and plunge into crystal-clear pools with expert guide support throughout.",
    featured: true,
  },
  {
    id: 6,
    category: "Waterfalls" as Category,
    tag: "Waterfall",
    title: "500 Feet Waterfall Trekking",
    subtitle: "Cascade 500 Pieds — Guided Waterfall Hike",
    img: fiveHundredFeetWaterfall,
    imgAlt: "Cascade 500 Pieds waterfall in Mauritius surrounded by tropical forest",
    height: "165 m",
    difficulty: "Moderate",
    difficultyColor: "#65C5DE",
    startingPoint: "Alexandra Falls Parking",
    duration: "3–4 hours · 4 km",
    price: "MUR 2,500 / EUR 50",
    provided: ["Expert Guide", "Rope and Ladder Support", "Safety Support"],
    description:
      "Discover Cascade 500 Pieds, one of Mauritius' most spectacular waterfalls, on a guided 4 km hike. Explore the top of the waterfall before following a tropical trail towards its base, with professional guide support and rope or ladder assistance where required. Access to the base depends on authorized access and safe conditions.",
    featured: false,
  },
  {
    id: 9,
    category: "Canyoneering" as Category,
    tag: "Canyoneering",
    title: "500 Feet Waterfall Canyoning",
    subtitle: "Technical canyoning at Mauritius' spectacular waterfall",
    img: fiveHundredFeetCanyoningVideo,
    imgAlt: "Canyoner descending beside the 500 Feet Waterfall",
    height: "~165m",
    difficulty: "Technical",
    difficultyColor: "#E58A32",
    startingPoint: "Guide-led Access",
    duration: "Approximately 5 hours",
    provided: ["UIAA Safety Equipment", "Harness & Helmet", "Technical Guide Support"],
    rating: 4.9,
    reviews: 78,
    description:
      "Discover one of Mauritius' most beautiful waterfalls through a guided canyoning adventure. Descend beside this spectacular waterfall, which falls approximately 165 metres in three steps, with appropriate safety equipment and professional guidance.",
    featured: false,
  },
  {
    id: 5,
    category: "Trekking" as Category,
    tag: "Trekking",
    title: "Piton de la Petite Rivière Noire",
    subtitle: "Highest mountain in Mauritius - 828m",
    img: pitonPetiteRiviereNoireSummit,
    imgAlt: "Panoramic summit view over the mountains and coast of Mauritius",
    height: "828m (Highest Peak)",
    difficulty: "Moderate",
    difficultyColor: "#65C5DE",
    startingPoint: "Plaine Champagne Craft Market Parking",
    duration: "4 hours",
    price: "MUR 2,000 / EUR 42",
    provided: ["Expert Guide", "Safety Supervision"],
    rating: 4.8,
    reviews: 93,
    description:
      "Reach the highest mountain in Mauritius at 828 metres on a guided 8 km return hike. This moderate 4-hour adventure welcomes physically active children aged 8 years and above, with professional guidance and attention to safety. No specialized technical equipment is required.",
    featured: false,
  },

  {
    id: 3,
    category: "Trekking" as Category,
    tag: "Trekking",
    title: "Corps de Garde Sunrise & Sunset",
    subtitle: "Sunrise & sunset hikes — 720m",
    img: corpsDeGardeSunset,
    imgAlt: "Sunset view over the western plains from Corps de Garde",
    height: "720m",
    difficulty: "Moderate",
    difficultyColor: "#65C5DE",
    startingPoint: "Near Corps de Garde Football Pitch",
    duration: "4 hours",
    price: "MUR 1,500 / EUR 32",
    provided: ["Expert Guide", "Headlamp"],
    rating: 5.0,
    reviews: 112,
    description:
      "Discover Corps de Garde on a guided 4-hour sunrise or sunset hike. This moderate 6 km return adventure offers panoramic western coastal views and welcomes physically active participants aged 10 years and above. Headlamps are provided for hiking after dark. Departure times may vary according to seasonal and weather conditions.",
    featured: true,
  },
  {
    id: 4,
    category: "Trekking" as Category,
    tag: "Trekking",
    title: "Le Morne Mountain",
    subtitle: "UNESCO World Heritage Site — 556m",
    img: leMorneSummit,
    imgAlt: "Hikers on Le Morne summit overlooking the turquoise lagoon",
    height: "556m",
    difficulty: "Moderate–Tactical",
    difficultyColor: "#E58A32",
    startingPoint: "Le Morne Village",
    duration: "Half-day",
    provided: ["Expert Guides", "Safety Equipment", "Historical Briefing"],
    rating: 4.9,
    reviews: 156,
    description:
      "Le Morne Brabant is more than a mountain — it's a symbol of Mauritian identity and a UNESCO World Heritage Site of deep historical significance. Sections of the ascent are tactical and require guide assistance.",
    featured: false,
  },
];

const categories: Category[] = ["All", "Trekking", "Canyoneering", "Waterfalls"];

function TourCard({ tour }: { tour: typeof tours[0] }) {
  const [hovered, setHovered] = useState(false);

  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = toursTranslations[language];

  const details =
    language === "en"
      ? tour
      : tourDetails[language][
          tour.id as keyof typeof tourDetails.fr
        ] ?? tour;

  const scrollToContact = () => {
  const message = t.bookingMessage(details.title);

  const whatsappUrl = `https://wa.me/23057041742?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#263238",
        border: `1px solid ${tour.featured ? "rgba(229,138,50,0.4)" : hovered ? "#E58A32" : "rgba(245,243,235,0.08)"}`,
        transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 40px rgba(0,0,0,0.3)" : "none",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {tour.featured && (
        <div
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            zIndex: 10,
            background: "#E58A32",
            color: "#263238",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "4px 10px",
          }}
        >
          ★ {t.featured}
        </div>
      )}

      {/* Tour media */}
      <div style={{ position: "relative", height: "220px", overflow: "hidden", background: "#174B35" }}>
        {(tour.id === 1 || tour.id === 8 || tour.id === 9) ? (
          <LazyVideo
  src={tour.img}
hovered={hovered}
  poster={
    tour.id === 1
      ? pieterBothVideoPoster
      : tour.id === 8
        ? sevenCascadesCanyoningVideoPoster
        : fiveHundredFeetCanyoningVideoPoster
  }
  aria-label={details.imgAlt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
          />
               ) : (
          <img
            src={tour.img}
            alt={details.imgAlt}
            loading="lazy"
            decoding="async"
            style={{
              width: "100%",
              height: "100%",
              objectFit: tour.id === 6 ? "contain" : "cover",
              objectPosition: "center",
              transition: "transform 0.5s",
              transform: tour.id === 6
                ? "scale(1)"
                : (hovered ? "scale(1.06)" : "scale(1)"),
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(38,50,56,0.75) 0%, transparent 60%)",
          }}
        />
        {/* Category tag */}
        <div
          style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            background: tour.category === "Canyoneering" ? "#A95110" : tour.category === "Waterfalls" ? "#096B85" : "#174B35",
            color: "#F5F3EB",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "4px 10px",
          }}
        >
         {t.tags[tour.tag as keyof typeof t.tags]}
        </div>
        {/* Height badge */}
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "1rem",
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "1.3rem",
            color: "#F5F3EB",
            lineHeight: 1,
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {details.height}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {/* Title */}
        <div>
          <h3
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "1.45rem",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              color: "#F5F3EB",
              lineHeight: 1.1,
              marginBottom: "0.2rem",
            }}
          >
  
<Link
  to={({
   1: localizedRoutes.pieterBoth[language],
    7: localizedRoutes.sevenCascadesTrekking[language],
    8: localizedRoutes.sevenCascadesCanyoning[language],
    6: localizedRoutes.fiveHundredFeetTrekking[language],
    9: localizedRoutes.fiveHundredFeetCanyoning[language],
    5: localizedRoutes.pitonPetiteRiviereNoire[language],
    3: localizedRoutes.corpsDeGarde[language],
    4: localizedRoutes.leMorne[language],
  } as Record<number, string>)[tour.id] ?? "/#tours"}
  style={{ color: "inherit", textDecoration: "none" }}
>
  {details.title}
</Link>
  </h3>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#B0BEC5" }}>
            {details.subtitle}
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "rgba(245,243,235,0.68)",
            lineHeight: "1.75",
          }}
        >
          {details.description}
        </p>

        {/* Adventure Pricing */}
        {tour.id === 1 && (
          <div style={{ background: "rgba(229,138,50,0.10)", padding: "12px", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.68rem", color: "#FFB366", fontWeight: 600, marginBottom: "5px" }}>
              {t.price}
            </div>
            <div style={{ color: "#F5F3EB", fontWeight: 700, fontSize: "0.85rem" }}>
              MUR 4,000 / EUR 80
            </div>
          </div>
        )}

        {tour.id === 7 && (
          <div style={{ background: "rgba(229,138,50,0.10)", padding: "12px", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.68rem", color: "#FFB366", fontWeight: 600, marginBottom: "7px" }}>
              {t.hikingPrices}
            </div>
            <div style={{ color: "#F5F3EB", fontSize: "0.82rem", marginBottom: "5px" }}>
            {t.halfLoop}: <strong style={{ fontSize: "0.85rem", fontWeight: 700 }}>MUR 1,800 / EUR 35</strong>
            </div>
            <div style={{ color: "#F5F3EB", fontSize: "0.82rem" }}>
             {t.fullLoop}: <strong style={{ fontSize: "0.85rem", fontWeight: 700 }}>MUR 3,000 / EUR 60</strong>
            </div>
          </div>
        )}

        {tour.id === 8 && (
          <div style={{ background: "rgba(229,138,50,0.10)", padding: "12px", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.68rem", color: "#FFB366", fontWeight: 600, marginBottom: "5px" }}>
              {t.canyoningPrice}
            </div>
            <div style={{ color: "#F5F3EB", fontWeight: 700, fontSize: "0.85rem" }}>
              MUR 4,000 / EUR 85
            </div>
          </div>
        )}
    {tour.id === 9 && (
          <div style={{ background: "rgba(229,138,50,0.10)", padding: "12px", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.68rem", color: "#FFB366", fontWeight: 600, marginBottom: "5px" }}>
              {t.canyoningPrice}
            </div>
            <div style={{ color: "#F5F3EB", fontWeight: 700, fontSize: "0.85rem" }}>
              MUR 6,500 / EUR 140
            </div>
          </div>
  )}
        {tour.id === 4 && (
          <div
            style={{
              background: "rgba(229,138,50,0.10)",
              padding: "12px",
              borderRadius: "8px",
            }}
          >
            <div
              style={{
  fontSize: "0.68rem",
  color: "#FFB366",
  fontWeight: 600,
  marginBottom: "7px",
}}
            >
              {t.leMornePrices}
            </div>

            <div
              style={{
                color: "#F5F3EB",
                fontSize: "0.82rem",
                marginBottom: "5px",
              }}
            >
              {t.standard}: <strong style={{ fontSize: "0.85rem", fontWeight: 700 }}>MUR 2,500 / EUR 55</strong>
            </div>

            <div
              style={{
                color: "#F5F3EB",
                fontSize: "0.82rem",
                marginBottom: "5px",
              }}
            >
              {t.sunrise}: <strong style={{ fontSize: "0.85rem", fontWeight: 700 }}>MUR 3,800 / EUR 75</strong>
            </div>

            <div
              style={{
                color: "#F5F3EB",
                fontSize: "0.82rem",
              }}
            >
              {t.sunset}: <strong style={{ fontSize: "0.85rem", fontWeight: 700 }}>MUR 3,800 / EUR 75</strong>
            </div>

            <div
              style={{
                color: "#B0BEC5",
                fontSize: "0.68rem",
                marginTop: "6px",
              }}
            >
              {t.perPerson}
            </div>
          </div>
       
        )}
        {tour.price && (
  <div style={{
    background: "rgba(229,138,50,0.10)",
    padding: "12px",
    borderRadius: "8px",
  }}>
    <div style={{
      fontSize: "0.68rem",
      color: "#FFB366",
      fontWeight: 600,
      marginBottom: "5px",
    }}>
      {t.trekkingPrice}
    </div>
    <div style={{
      color: "#F5F3EB",
      fontWeight: 700, fontSize: "0.85rem",
    }}>
      {tour.price}
    </div>
  </div>
)}
        {/* Meta grid */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Clock className="w-3.5 h-3.5 mt-0.5" style={{ color: "#E58A32", flexShrink: 0 }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#B0BEC5" }}>
              {details.duration}
            </span>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <MapPin className="w-3.5 h-3.5" style={{ color: "#E58A32", flexShrink: 0 }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#B0BEC5" }}>
              {details.startingPoint}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: tour.difficultyColor, flexShrink: 0 }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: tour.difficultyColor, fontWeight: 500 }}>
              {details.difficulty}
            </span>
          </div>
        </div>

        {/* What's provided */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {details.provided.map((item) => (
            <span
              key={item}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 500,
                color: "#B0BEC5",
                background: "rgba(245,243,235,0.05)",
                border: "1px solid rgba(245,243,235,0.09)",
                padding: "3px 8px",
                letterSpacing: "0.04em",
              }}
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={scrollToContact}
          style={{
            marginTop: "auto",
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 600,
            fontSize: "0.88rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            background: hovered ? "#E58A32" : "transparent",
            color: hovered ? "#263238" : "#E58A32",
            border: "2px solid #E58A32",
            padding: "12px 20px",
            cursor: "pointer",
            transition: "background 0.25s, color 0.25s",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            width: "100%",
            justifyContent: "center",
          }}
        >
          {t.bookAdventure}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function Tours() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const location = useLocation();
  const language = getLanguage(location.pathname);
  const t = toursTranslations[language];
  const filtered = activeCategory === "All" ? tours : tours.filter((t) => t.category === activeCategory);

  return (
    <section
      id="tours"
      style={{
        background: "#F5F3EB",
        padding: "8rem 6vw",
        borderTop: "1px solid rgba(23,75,53,0.12)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#096B85",
              marginBottom: "1rem",
            }}
          >
            {t.eyebrow}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem" }}>
            <h2
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                lineHeight: "1",
                textTransform: "uppercase",
                color: "#174B35",
              }}
            >
{t.headingFirst}<br />
<span style={{ color: "#A95110" }}>
  {t.headingSecond}
</span>
            </h2>

            {/* Filter tabs */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    background: activeCategory === cat ? "#E58A32" : "transparent",
                    color: activeCategory === cat ? "#263238" : "rgba(38,50,56,0.72)",
                    border: `1px solid ${activeCategory === cat ? "#E58A32" : "rgba(38,50,56,0.25)"}`,
                    padding: "9px 18px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {t.categories[cat]}
                  <span
                    style={{
                      marginLeft: "6px",
                      fontSize: "0.7rem",
                      opacity: 0.7,
                    }}
                  >
                    {cat === "All" ? tours.length : tours.filter((t) => t.category === cat).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
}



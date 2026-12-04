
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Tours } from "./components/Tours";
import { WhyUs } from "./components/WhyUs";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

import PieterBothPage from "./pages/PieterBothPage";
import SevenCascadesPage from "./pages/SevenCascadesPage";
import FiveHundredFeetPage from "./pages/FiveHundredFeetPage";
import FiveHundredFeetTrekkingPage from "./pages/FiveHundredFeetTrekkingPage";
import PitonPetiteRiviereNoirePage from "./pages/PitonPetiteRiviereNoirePage";
import SevenCascadesTrekkingPage from "./pages/SevenCascadesTrekkingPage";
import CorpsDeGardeSunsetPage from "./pages/CorpsDeGardeSunsetPage";
import LeMorneMountainPage from "./pages/LeMorneMountainPage";

function HomePage() {
  useEffect(() => {
    document.title =
      "Mauritius Hiking, Trekking & Canyoning | HorizonMRU";

    const description =
      "Explore Mauritius with local guides. Discover mountain hiking, Le Morne, Tamarind Falls (7 Cascades), waterfall trekking and exciting canyoning adventures.";

    let meta = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = "https://www.horizonmru.com/";
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#F5F3EB",
        color: "#263238",
        scrollBehavior: "smooth",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Tours />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  const location = useLocation();


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/pieter-both-trekking"
        element={<PieterBothPage />}
      />
      <Route
        path="/7-cascades-canyoning"
        element={<SevenCascadesPage />}
      />
<Route
  path="/500-feet-waterfall-canyoning"
  element={<FiveHundredFeetPage />}
/>
<Route
  path="/500-feet-waterfall-trekking"
  element={<FiveHundredFeetTrekkingPage />}
/>
<Route
  path="/piton-de-la-petite-riviere-noire"
  element={<PitonPetiteRiviereNoirePage />}
/>
<Route
  path="/7-cascades-trekking"
  element={<SevenCascadesTrekkingPage />}
/>
<Route
  path="/corps-de-garde-sunset-trekking"
  element={<CorpsDeGardeSunsetPage />}
/>
<Route
  path="/le-morne-mountain-trekking"
  element={<LeMorneMountainPage />}
/>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

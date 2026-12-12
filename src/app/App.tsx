import { getLanguage } from "./i18n/getLanguage";
import { localizedRoutes } from "./i18n/routes";
import { homeSeoTranslations } from "./i18n/homeSeo";
import { updateOpenGraph } from "./seo/openGraph";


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
  const location = useLocation();
  const language = getLanguage(location.pathname);
  const seo = homeSeoTranslations[language];
  useEffect(() => {
    document.title = seo.title;

    const description = seo.description;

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

    canonical.href = "https://www.horizonmru.com" + localizedRoutes.home[language];
  }, [language, seo]);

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
  // Global multilingual SEO - hreflang
  useEffect(() => {
    const baseUrl = "https://www.horizonmru.com";

  const multilingualPages = [
  localizedRoutes.home,
  localizedRoutes.leMorne,
  localizedRoutes.sevenCascadesTrekking,
  localizedRoutes.sevenCascadesCanyoning,
  localizedRoutes.pieterBoth,
  localizedRoutes.fiveHundredFeetCanyoning,
  localizedRoutes.fiveHundredFeetTrekking,
  localizedRoutes.pitonPetiteRiviereNoire,
  localizedRoutes.corpsDeGarde,
];
    const normalizePath = (path: string) =>
      path.replace(/\/+$/, "") || "/";

    const currentPath = normalizePath(location.pathname);

    const currentPage = multilingualPages.find((page) =>
      Object.values(page).some(
        (path) => normalizePath(path) === currentPath
      )
    );

    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((link) => link.remove());

    if (!currentPage) return;

    const languages = ["en", "fr", "de", "x-default"] as const;

    languages.forEach((language) => {
      const link = document.createElement("link");

      link.rel = "alternate";
      link.hreflang = language;
      link.href =
        baseUrl +
        currentPage[language === "x-default" ? "en" : language];

      document.head.appendChild(link);
    });

    return () => {
      document.head
        .querySelectorAll('link[rel="alternate"][hreflang]')
        .forEach((link) => link.remove());
    };
  }, [location.pathname]);


  useEffect(() => {
    updateOpenGraph(location.pathname);
    document.documentElement.lang = getLanguage(location.pathname);
    if (location.hash) {
      const frame = window.requestAnimationFrame(() => {
        const id = location.hash.slice(1);
        const section = document.getElementById(id);

        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo(0, 0);
        }
      });

      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <Routes>
      <Route path={localizedRoutes.home.en} element={<HomePage />} />
      <Route path={localizedRoutes.home.fr} element={<HomePage />} />
      <Route path={localizedRoutes.home.de} element={<HomePage />} />
      <Route path={localizedRoutes.pieterBoth.en} element={<PieterBothPage />} />
<Route path={localizedRoutes.pieterBoth.fr} element={<PieterBothPage />} />
<Route path={localizedRoutes.pieterBoth.de} element={<PieterBothPage />} />
      <Route path={localizedRoutes.sevenCascadesCanyoning.en} element={<SevenCascadesPage />} />
<Route path={localizedRoutes.sevenCascadesCanyoning.fr} element={<SevenCascadesPage />} />
<Route path={localizedRoutes.sevenCascadesCanyoning.de} element={<SevenCascadesPage />} />
<Route path={localizedRoutes.fiveHundredFeetCanyoning.en} element={<FiveHundredFeetPage />} />
<Route path={localizedRoutes.fiveHundredFeetCanyoning.fr} element={<FiveHundredFeetPage />} />
<Route path={localizedRoutes.fiveHundredFeetCanyoning.de} element={<FiveHundredFeetPage />} />
<Route path={localizedRoutes.fiveHundredFeetTrekking.en} element={<FiveHundredFeetTrekkingPage />} />
<Route path={localizedRoutes.fiveHundredFeetTrekking.fr} element={<FiveHundredFeetTrekkingPage />} />
<Route path={localizedRoutes.fiveHundredFeetTrekking.de} element={<FiveHundredFeetTrekkingPage />} />
<Route path={localizedRoutes.pitonPetiteRiviereNoire.en} element={<PitonPetiteRiviereNoirePage />} />
<Route path={localizedRoutes.pitonPetiteRiviereNoire.fr} element={<PitonPetiteRiviereNoirePage />} />
<Route path={localizedRoutes.pitonPetiteRiviereNoire.de} element={<PitonPetiteRiviereNoirePage />} />
<Route path={localizedRoutes.sevenCascadesTrekking.en} element={<SevenCascadesTrekkingPage />} />
<Route path={localizedRoutes.sevenCascadesTrekking.fr} element={<SevenCascadesTrekkingPage />} />
<Route path={localizedRoutes.sevenCascadesTrekking.de} element={<SevenCascadesTrekkingPage />} />
<Route path={localizedRoutes.corpsDeGarde.en} element={<CorpsDeGardeSunsetPage />} />
<Route path={localizedRoutes.corpsDeGarde.fr} element={<CorpsDeGardeSunsetPage />} />
<Route path={localizedRoutes.corpsDeGarde.de} element={<CorpsDeGardeSunsetPage />} />
<Route path={localizedRoutes.leMorne.en} element={<LeMorneMountainPage />} />
<Route path={localizedRoutes.leMorne.fr} element={<LeMorneMountainPage />} />
<Route path={localizedRoutes.leMorne.de} element={<LeMorneMountainPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}






import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Tours } from "./components/Tours";
import { WhyUs } from "./components/WhyUs";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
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

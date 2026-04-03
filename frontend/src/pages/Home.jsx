import Hero from "../components/Hero";
import BestSellers from "../components/BestSellers";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="relative w-full">
      {/* Sticky Hero section that stays fixed while the rest scrolls over it */}
      <div className="sticky top-0 z-0 w-full">
        <Hero />
      </div>

      {/* The rest of the content wrapped in a top-layer relative container */}
      <div className="relative z-10 w-full bg-white shadow-[0_-20px_50px_rgba(0,0,0,0.2)]">
        <BestSellers />
        <AboutSection />
        <Footer />
      </div>
    </div>
  );
}

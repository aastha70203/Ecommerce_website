import Hero from "../components/Hero";
import BestSellers from "../components/BestSellers";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>

      <BestSellers />

      <section id="about">
        <AboutSection />
      </section>

      <Footer />
    </>
  );
}

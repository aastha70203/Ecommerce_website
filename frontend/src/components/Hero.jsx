import { Link } from "react-router-dom";
import heroImage from "../assets/hero/hero-main.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen w-full group overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Hover overlay (inactive by default) */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition duration-500 ease-in-out"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 max-w-2xl leading-tight">
            Handmade Crochet,
            <br />
            Crafted With Love
          </h1>

          <p className="text-white/90 text-lg mb-8 max-w-xl">
            Discover thoughtfully handcrafted crochet products designed to bring
            warmth, comfort, and charm into your everyday life.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-pink-200 text-gray-800 px-8 py-4 rounded-lg font-medium transition hover:bg-emerald-200"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import {
  FaInstagram,
  FaShoppingBag,
  FaMale,
  FaFemale,
} from "react-icons/fa";

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-[8px] text-red-500 red-glow-text intro-glow">
            2406
          </h1>

          <div className="hidden md:flex gap-10 uppercase text-sm tracking-[3px]">
            <a href="#male" className="hover:text-red-500 transition">
              Male
            </a>

            <a href="#female" className="hover:text-red-500 transition">
              Female
            </a>

            <a href="#about" className="hover:text-red-500 transition">
              About
            </a>
          </div>

          <FaShoppingBag className="text-2xl hover:text-red-500 cursor-pointer transition" />
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32">

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >

          {/* POSTER */}
          <div className="relative inline-block intro-glow">

            {/* RED BORDER GLOW */}
            <div className="absolute inset-0 rounded-[20px] border border-red-500/40 shadow-[0_0_80px_rgba(255,0,0,0.9)]"></div>

            <img
              src="/poster.jpg"
              alt="2406"
              className="relative w-[250px] md:w-[400px] mx-auto rounded-[20px]"
            />

          </div>

          {/* MAIN TITLE */}
          <h1 className="text-5xl md:text-8xl font-black mt-10 uppercase italic tracking-[8px] text-red-500 red-glow-text intro-glow">
            2406 CLOTHING
          </h1>

          <p className="mt-6 text-zinc-400 text-lg md:text-2xl">
            Gen Z Streetwear Culture
          </p>

          <button className="mt-14 bg-red-500 hover:bg-red-600 px-10 py-4 rounded-full text-lg font-bold transition shadow-[0_0_30px_rgba(255,0,0,0.8)]">
            SHOP NOW
          </button>

        </motion.div>
      </section>

      {/* MALE SECTION */}
      <section id="male" className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex items-center gap-4 mb-16">
          <FaMale className="text-5xl text-blue-400" />

          <h2 className="text-5xl font-black uppercase italic tracking-[6px] text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]">
            Male Collection
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <CategoryCard
            title="Sweat-Shirts"
            image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200"
          />

          <CategoryCard
            title="Oversized Tshirts"
            image="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200"
          />

          <CategoryCard
            title="Bandana"
            image="https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?q=80&w=1200"
          />

        </div>

      </section>

      {/* FEMALE SECTION */}
      <section id="female" className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex items-center gap-4 mb-16">
          <FaFemale className="text-5xl text-pink-400" />

          <h2 className="text-5xl font-black uppercase italic tracking-[8px] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Female Collection
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <CategoryCard
            title="Sweat-Shirts"
            image="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200"
          />

          <CategoryCard
            title="Oversized Tshirts"
            image="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200"
          />

          <CategoryCard
            title="Bandana"
            image="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200"
          />

        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center"
      >

        <div>
          <h2 className="text-5xl font-black uppercase italic tracking-[8px] text-white mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            About Us
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            2406 Clothing is a premium Gen Z streetwear brand inspired by
            modern fashion culture, oversized fits, bold aesthetics, and
            urban energy.
          </p>

          <p className="text-zinc-500 mt-6 leading-relaxed">
            Our mission is to redefine streetwear with confidence,
            creativity, and individuality.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200"
            alt="about"
            className="rounded-3xl"
          />
        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-10">

        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          <div>
            <h3 className="text-3xl font-black uppercase italic tracking-[5px] text-red-500 red-glow-text">
              2406
            </h3>

            <p className="text-zinc-500 mt-2">
              Wear The Culture
            </p>
          </div>

          <FaInstagram className="text-3xl hover:text-red-500 cursor-pointer transition" />

        </div>

      </footer>

    </div>
  );
}

function CategoryCard({ title, image }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative overflow-hidden rounded-3xl h-[400px] group cursor-pointer"
    >

      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

      <div className="absolute bottom-6 left-6">
        <h3 className="text-3xl font-black uppercase italic tracking-[5px] text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
          {title}
        </h3>
      </div>

    </motion.div>
  );
}
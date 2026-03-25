import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Pricing from "./Pricing";
import Services from "./Services";
import JellyfishBackground from "./JellyfishBackground";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const workContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const workItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState(null);

  return (
    <div id="home" className="bg-blue-900 text-white min-h-screen font-sans overflow-x-hidden relative">
      <JellyfishBackground />

      {/* Rest of the content with higher z-index */}
      <div className="relative z-10">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-20 py-6 relative">
        <h1 className="text-lg font-bold text-amber-700">MotionHive</h1>
        <div className="hidden md:flex items-center gap-8 px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm">
          <a href="#home" className="hover:text-amber-600 transition-colors">Home</a>
          <a href="#work" className="hover:text-amber-600 transition-colors">Work</a>
          <a href="#about" className="hover:text-amber-600 transition-colors">About</a>
          <a href="#contact" className="hover:text-amber-600 transition-colors">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span className={`block w-5 h-0.5 bg-white transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
            <span className={`block w-5 h-0.5 bg-white transition-opacity ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-5 h-0.5 bg-white transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
          </div>
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 md:hidden bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 min-w-[200px]"
          >
            <div className="flex flex-col gap-4 text-center">
              <a href="#home" className="hover:text-amber-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#work" className="hover:text-amber-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Work</a>
              <a href="#about" className="hover:text-amber-600 transition-colors" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" className="hover:text-amber-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20">

        <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your Editing <span className="text-amber-700">Sprint Team</span> On Demand
          </h1>
          <p className="mt-6 text-gray-400">
            We create viral reels, cinematic edits and high-performing content for brands and creators.
          </p>

          <div className="mt-8 flex gap-4">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link to="/services" className="bg-amber-800 px-6 py-3 rounded-full hover:bg-amber-900 transition-colors block">
                Explore Services
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link to="/pricing" className="border border-amber-700 px-6 py-3 rounded-full hover:bg-amber-700 hover:text-white transition-colors block">
                View Pricing
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* GLOW ANIMATION */}
        <motion.div
          className="w-72 h-72 md:w-[420px] md:h-[420px] bg-amber-800 rounded-full blur-3xl opacity-60 mt-12 md:mt-0"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: 10 }}
        />
      </section>

      {/* WORK */}
      <section id="work" className="px-6 md:px-20 py-20">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" className="text-3xl font-bold mb-10">
          Our Work
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={workContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[
            "https://drive.google.com/file/d/1Jjkpkdtv7ItCJyhVS0_L6gvnDkOsbO5m/preview",
            "https://drive.google.com/file/d/1ovts_I0O1Kau7mJCEDAzYZGLhSrLvuxj/preview",
            "https://drive.google.com/file/d/1FbUpxCBsqvwRglX9ZyCAb34MoWJ3FCjf/preview",
            "https://drive.google.com/file/d/1VlU4SSuP_OqdSuQhGf4NaoTy7biyFKS8/preview",
            "https://drive.google.com/file/d/1MzeNN7FykbYl9MaoAWaljy0pcPYN8oXg/preview",
            "https://drive.google.com/file/d/1IP9kVElhAwdmwx0CV-HeKHM9j7bC3jxK/preview"
          ].map((videoUrl, i) => (
            <motion.div
              key={i}
              variants={workItem}
              animate={{
                scale: hoveredVideo === i ? 1.1 : 1,
                boxShadow: hoveredVideo === i ? "0 0 25px rgba(184, 134, 11, 0.6)" : "none",
                transition: { duration: 0.3 }
              }}
              onMouseEnter={() => setHoveredVideo(i)}
              onMouseLeave={() => setHoveredVideo(null)}
              className={`bg-zinc-800 rounded-2xl border border-zinc-700 hover:border-amber-700 relative ${hoveredVideo !== null && hoveredVideo !== i ? 'blur-sm' : ''}`}
            >
              <div className="aspect-video">
                <iframe
                  src={videoUrl}
                  title={`Work Video ${i + 1}`}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="autoplay"
                  allowFullScreen
                ></iframe>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: hoveredVideo === i ? 1 : 0,
                  x: hoveredVideo === i ? 0 : 100,
                  transition: { duration: 0.3 }
                }}
                className="absolute top-0 right-0 w-1/2 h-full bg-black/80 flex items-center justify-center text-white p-4 rounded-r-2xl"
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold">Work Video {i + 1}</h3>
                  <p className="text-sm mt-2">High-quality editing showcase</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 md:px-20 py-20">
        <div className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
          <h2 className="text-3xl font-bold mb-6">About MotionHive</h2>
          <p className="text-gray-400">
            We are a creative editing agency helping creators and brands scale with high-quality video content.
          </p>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="px-6 md:px-20 py-20">
        <div className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
          <p className="text-lg">
            "MotionHive completely transformed our content. The edits are insane!"
          </p>
          <h4 className="mt-4 text-amber-700">— Happy Client</h4>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-6">Start a Project</h2>

        <form className="grid md:grid-cols-2 gap-6">
          <input className="p-4 bg-zinc-900 rounded-xl" placeholder="Your Name" />
          <input className="p-4 bg-zinc-900 rounded-xl" placeholder="Email" />
          <textarea className="p-4 bg-zinc-900 rounded-xl md:col-span-2" placeholder="Project Details" />
          <button className="bg-amber-800 px-6 py-3 rounded-full md:col-span-2">Send</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-zinc-800">
        <p className="text-gray-500">© 2026 MotionHive. All rights reserved.</p>
        <p className="text-gray-500">© nihal.</p>
      </footer>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </Router>
  );
}

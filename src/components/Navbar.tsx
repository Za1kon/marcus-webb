"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between py-5">
        <a
          href="#"
          className="font-[family-name:var(--font-jakarta)] font-800 text-lg tracking-tight text-[var(--fg)]"
        >
          Marcus<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["About", "Services", "Testimonials", "Writing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-[family-name:var(--font-dm)] text-sm text-[var(--muted)] hover:text-[var(--fg)] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-[var(--fg)] text-white font-[family-name:var(--font-jakarta)] font-600 text-sm px-5 py-2.5 rounded-full hover:bg-[var(--accent)] transition-colors duration-200"
        >
          Book a call
        </a>

        <button
          className="md:hidden text-[var(--fg)]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4"
          >
            {["About", "Services", "Testimonials", "Writing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-[family-name:var(--font-dm)] text-sm text-[var(--fg)]"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[var(--fg)] text-white font-[family-name:var(--font-jakarta)] font-600 text-sm px-5 py-2.5 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              Book a call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

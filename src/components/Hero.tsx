"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg)]">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #0a0a0a 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span className="font-[family-name:var(--font-dm)] text-sm text-[var(--accent)] font-500">
              Now accepting clients for Q2 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-jakarta)] font-800 text-5xl md:text-6xl leading-[1.05] tracking-tight text-[var(--fg)] mb-6"
          >
            Helping founders{" "}
            <span className="relative inline-block">
              build
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-[var(--accent)] rounded-full" />
            </span>{" "}
            with intention.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-dm)] text-lg text-[var(--muted)] leading-relaxed mb-8 max-w-md"
          >
            Executive coach and leadership advisor to founders, CEOs, and high-performance
            teams. Former McKinsey Director. 400+ clients across 12 countries.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-[var(--fg)] text-white font-[family-name:var(--font-jakarta)] font-700 text-sm px-7 py-3.5 rounded-full hover:bg-[var(--accent)] transition-colors duration-200"
            >
              Book a free call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border border-gray-200 text-[var(--fg)] font-[family-name:var(--font-jakarta)] font-600 text-sm px-7 py-3.5 rounded-full hover:border-[var(--fg)] transition-colors duration-200"
            >
              See services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-6"
          >
            <div className="flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f97316">
                    <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5l3.5-.5L6 1z"/>
                  </svg>
                ))}
              </div>
              <p className="font-[family-name:var(--font-dm)] text-xs text-[var(--muted)]">
                Trusted by 400+ leaders
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1000&fit=crop&crop=face"
              alt="Marcus Webb"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute -left-6 bottom-12 bg-white rounded-xl shadow-xl px-5 py-4 border border-gray-100"
          >
            <p className="font-[family-name:var(--font-jakarta)] font-800 text-2xl text-[var(--fg)]">$2.3B+</p>
            <p className="font-[family-name:var(--font-dm)] text-xs text-[var(--muted)] mt-0.5">in client business outcomes</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute -right-4 top-10 bg-[var(--accent)] text-white rounded-xl shadow-xl px-5 py-4"
          >
            <p className="font-[family-name:var(--font-jakarta)] font-800 text-2xl">12</p>
            <p className="font-[family-name:var(--font-dm)] text-xs opacity-90 mt-0.5">countries served</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";

const logos = [
  { name: "Forbes", svg: `<svg viewBox="0 0 80 24" fill="currentColor"><text x="0" y="18" font-family="Georgia,serif" font-size="20" font-weight="bold">Forbes</text></svg>` },
  { name: "Harvard Business Review", svg: `<svg viewBox="0 0 120 24" fill="currentColor"><text x="0" y="18" font-family="Georgia,serif" font-size="13" font-weight="bold">Harvard Business Review</text></svg>` },
  { name: "TED", svg: `<svg viewBox="0 0 50 24" fill="currentColor"><rect x="0" y="4" width="50" height="16" rx="2"/><text x="8" y="17" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="white">TED</text></svg>` },
  { name: "Inc.", svg: `<svg viewBox="0 0 40 24" fill="currentColor"><text x="0" y="18" font-family="Georgia,serif" font-size="22" font-weight="bold">Inc.</text></svg>` },
  { name: "Fast Company", svg: `<svg viewBox="0 0 110 24" fill="currentColor"><text x="0" y="18" font-family="Arial,sans-serif" font-size="14" font-weight="bold" letter-spacing="1">FAST COMPANY</text></svg>` },
  { name: "Wired", svg: `<svg viewBox="0 0 65 24" fill="currentColor"><text x="0" y="18" font-family="Arial,sans-serif" font-size="18" font-weight="900" letter-spacing="2">WIRED</text></svg>` },
];

export default function FeaturedIn() {
  return (
    <section className="bg-[var(--fg)] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-gray-500 text-center mb-8">
          Featured in
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-10"
        >
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="text-gray-400 hover:text-gray-200 transition-colors duration-200 opacity-60 hover:opacity-100"
              style={{ height: 24 }}
              dangerouslySetInnerHTML={{ __html: logo.svg }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

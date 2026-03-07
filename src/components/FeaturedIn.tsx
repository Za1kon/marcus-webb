"use client";
import { motion } from "framer-motion";

const logos = [
  { name: "Forbes", text: "Forbes", font: "Georgia, serif", size: "text-xl", weight: "font-bold" },
  { name: "HBR", text: "Harvard Business Review", font: "Georgia, serif", size: "text-sm", weight: "font-bold" },
  { name: "TED", text: "TED", font: "Arial, sans-serif", size: "text-xl", weight: "font-black" },
  { name: "Inc", text: "Inc.", font: "Georgia, serif", size: "text-2xl", weight: "font-bold" },
  { name: "Fast Company", text: "FAST COMPANY", font: "Arial, sans-serif", size: "text-sm", weight: "font-black" },
  { name: "Wired", text: "WIRED", font: "Arial, sans-serif", size: "text-xl", weight: "font-black" },
];

export default function FeaturedIn() {
  return (
    <section className="bg-[#0a0a0a] py-10">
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
            <span
              key={logo.name}
              className={`text-gray-500 hover:text-gray-200 transition-colors duration-200 ${logo.size} ${logo.weight} tracking-wide`}
            >
              {logo.text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4 block">
            Let&apos;s talk
          </span>
          <h2 className="font-[family-name:var(--font-jakarta)] font-800 text-4xl md:text-6xl leading-tight tracking-tight text-[var(--fg)] mb-6">
            Ready to lead at your highest level?
          </h2>
          <p className="font-[family-name:var(--font-dm)] text-lg text-[var(--muted)] leading-relaxed mb-10 max-w-xl mx-auto">
            Book a free 30-minute discovery call. No pitch, no pressure — just a
            direct conversation about where you are and where you want to be.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-[var(--fg)] text-white font-[family-name:var(--font-jakarta)] font-700 text-sm px-8 py-4 rounded-full hover:bg-[var(--accent)] transition-colors duration-200"
            >
              Book a free call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="mailto:marcus@marcuswebb.co"
              className="inline-flex items-center justify-center gap-2 border border-gray-200 text-[var(--fg)] font-[family-name:var(--font-jakarta)] font-600 text-sm px-8 py-4 rounded-full hover:border-[var(--fg)] transition-colors duration-200"
            >
              Send an email
            </a>
          </div>

          <p className="font-[family-name:var(--font-dm)] text-xs text-[var(--muted)]">
            Typically responds within 24 hours · Limited spots available each quarter
          </p>
        </motion.div>
      </div>
    </section>
  );
}

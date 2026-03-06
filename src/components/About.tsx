"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "400+", label: "Clients coached" },
  { value: "$2.3B+", label: "Business outcomes" },
  { value: "12", label: "Countries" },
  { value: "8 yrs", label: "Coaching practice" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4 block">
            About Marcus
          </span>
          <h2 className="font-[family-name:var(--font-jakarta)] font-800 text-4xl md:text-5xl leading-tight tracking-tight text-[var(--fg)] mb-6">
            Strategy meets the human side of leadership.
          </h2>
          <div className="space-y-4 font-[family-name:var(--font-dm)] text-[var(--muted)] leading-relaxed">
            <p>
              Before building my coaching practice, I spent a decade at McKinsey & Company advising Fortune 500 CEOs and Series B founders on organizational strategy and leadership transitions.
            </p>
            <p>
              What I kept seeing: brilliant people making decisions from a place of pressure, not clarity. I left to fix that.
            </p>
            <p>
              Today I work with a small, selective group of founders and executives who are ready to operate from their highest level — not just perform at it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <p className="font-[family-name:var(--font-jakarta)] font-800 text-3xl text-[var(--fg)]">
                  {s.value}
                </p>
                <p className="font-[family-name:var(--font-dm)] text-sm text-[var(--muted)] mt-1">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop&crop=face"
              alt="Marcus Webb speaking"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&h=200&fit=crop"
              alt="Marcus Webb on stage"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

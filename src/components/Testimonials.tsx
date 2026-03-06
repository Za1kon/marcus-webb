"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Marcus helped me see the gap between who I was being as a CEO and who the company needed me to be. That distinction changed everything. We went from $4M to $11M ARR in 14 months.",
    name: "Sarah Chen",
    role: "CEO, Pulsar Health",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
  },
  {
    quote:
      "I was burning out building a company I no longer believed in. Three months with Marcus and I had the clarity to restructure the business, realign the team, and find my energy again.",
    name: "James Okafor",
    role: "Founder, Stratum Labs",
    img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=80&h=80&fit=crop&crop=face",
  },
  {
    quote:
      "The ROI of working with Marcus isn't just financial — it's organizational. My team operates differently because I lead differently. That compounds in ways you can't put on a spreadsheet.",
    name: "Lena Brandt",
    role: "COO, Vexa Systems",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
  },
  {
    quote:
      "Marcus is the person I call before every major decision. Not because he tells me what to do — but because after talking to him, I always know exactly what I need to do.",
    name: "Rafael Morales",
    role: "Managing Partner, Alcyone Capital",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[var(--fg)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4 block">
            Client results
          </span>
          <h2 className="font-[family-name:var(--font-jakarta)] font-800 text-4xl md:text-5xl leading-tight tracking-tight text-white">
            Leaders who made the shift
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/8 transition-colors duration-200"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 12 12" fill="#f97316">
                    <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5l3.5-.5L6 1z" />
                  </svg>
                ))}
              </div>
              <p className="font-[family-name:var(--font-dm)] text-gray-300 leading-relaxed mb-6 text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-[family-name:var(--font-jakarta)] font-600 text-white text-sm">
                    {t.name}
                  </p>
                  <p className="font-[family-name:var(--font-dm)] text-gray-500 text-xs">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

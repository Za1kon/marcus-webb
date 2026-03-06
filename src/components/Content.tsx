"use client";
import { motion } from "framer-motion";

const posts = [
  {
    tag: "Leadership",
    title: "The Clarity Gap: Why smart leaders make bad decisions",
    excerpt:
      "Most leadership failures aren't intelligence problems. They're clarity problems. Here's how to close the gap between knowing and deciding.",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  },
  {
    tag: "Podcast",
    title: "How to scale yourself before you scale your company",
    excerpt:
      "Episode 47 of The Intentional Leader. This week I break down the three inner shifts every founder must make before hitting $10M ARR.",
    readTime: "42 min listen",
    img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop",
  },
  {
    tag: "Essay",
    title: "Stop optimizing. Start operating.",
    excerpt:
      "There's a point in every leader's growth where productivity tools become a form of avoidance. This is what comes after the calendar audit.",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
  },
];

export default function Content() {
  return (
    <section id="writing" className="py-24 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4 block">
              Ideas
            </span>
            <h2 className="font-[family-name:var(--font-jakarta)] font-800 text-4xl md:text-5xl leading-tight tracking-tight text-[var(--fg)]">
              Writing & podcast
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 font-[family-name:var(--font-jakarta)] font-600 text-sm text-[var(--fg)] border-b border-[var(--fg)] pb-0.5 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200"
          >
            View all
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="rounded-xl overflow-hidden aspect-[16/10] mb-4">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-[family-name:var(--font-dm)] text-xs font-500 text-[var(--accent)] uppercase tracking-wider">
                  {p.tag}
                </span>
                <span className="text-gray-200">·</span>
                <span className="font-[family-name:var(--font-dm)] text-xs text-[var(--muted)]">
                  {p.readTime}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-jakarta)] font-700 text-lg text-[var(--fg)] mb-2 group-hover:text-[var(--accent)] transition-colors duration-200 leading-snug">
                {p.title}
              </h3>
              <p className="font-[family-name:var(--font-dm)] text-sm text-[var(--muted)] leading-relaxed">
                {p.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

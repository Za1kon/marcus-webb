"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";

const services = [
  {
    tag: "Most popular",
    name: "1:1 Executive Coaching",
    price: "$3,500",
    period: "/month",
    description: "Deep, ongoing coaching for founders and C-suite executives navigating high-stakes transitions, scaling challenges, or leadership gaps.",
    features: ["4 sessions per month (60 min each)", "Unlimited async support via voice notes", "360° leadership assessment", "Custom development roadmap", "Priority scheduling"],
    dark: true,
  },
  {
    tag: "Group cohort",
    name: "Leadership Intensive",
    price: "$1,200",
    period: "/person",
    description: "A 6-week cohort for senior leaders ready to operate with more clarity, influence, and strategic depth. Limited to 12 participants.",
    features: ["6 live group sessions", "Private community access", "Workbooks & frameworks", "Peer accountability pairs", "Recording library"],
    dark: false,
  },
  {
    tag: "Events",
    name: "Keynote Speaking",
    price: "From $8,000",
    period: "",
    description: "Engaging keynotes and workshops on leadership, decision-making, and organizational resilience for conferences and corporate events.",
    features: ["Fully customized to your audience", "Pre-event discovery call", "Post-talk workshop option", "Q&A facilitation", "Follow-up resources for attendees"],
    dark: false,
  },
];

export default function Services() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(services.length - 1, c + 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-[0.2em] text-[#f97316] mb-4 block">
            Services
          </span>
          <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl md:text-5xl leading-tight tracking-tight text-[#0a0a0a]">
            How we work together
          </h2>
        </motion.div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.name} s={s} i={i} />
          ))}
        </div>

        {/* Mobile: slider */}
        <div
          className="md:hidden overflow-x-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {services.map((s, i) => (
              <div key={s.name} className="w-full flex-shrink-0 px-1">
                <ServiceCard s={s} i={i} />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === current ? "bg-[#f97316] w-5" : "bg-gray-300 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, i }: { s: typeof services[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className={`rounded-2xl p-8 flex flex-col h-full ${s.dark ? "bg-[#0a0a0a] text-white" : "bg-white border border-gray-100"}`}
    >
      <span className={`inline-block text-xs font-[family-name:var(--font-dm)] font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-6 w-fit ${s.dark ? "bg-white/10 text-white" : "bg-orange-50 text-[#f97316]"}`}>
        {s.tag}
      </span>
      <h3 className={`font-[family-name:var(--font-jakarta)] font-bold text-xl mb-2 ${s.dark ? "text-white" : "text-[#0a0a0a]"}`}>
        {s.name}
      </h3>
      <div className="mb-4">
        <span className={`font-[family-name:var(--font-jakarta)] font-extrabold text-3xl ${s.dark ? "text-white" : "text-[#0a0a0a]"}`}>
          {s.price}
        </span>
        <span className={`font-[family-name:var(--font-dm)] text-sm ${s.dark ? "text-gray-400" : "text-[#6b7280]"}`}>
          {s.period}
        </span>
      </div>
      <p className={`font-[family-name:var(--font-dm)] text-sm leading-relaxed mb-6 ${s.dark ? "text-gray-300" : "text-[#6b7280]"}`}>
        {s.description}
      </p>
      <ul className="space-y-2 mb-8 flex-1">
        {s.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#f97316]" viewBox="0 0 16 16" fill="none">
              <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`font-[family-name:var(--font-dm)] text-sm ${s.dark ? "text-gray-300" : "text-[#6b7280]"}`}>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`w-full text-center font-[family-name:var(--font-jakarta)] font-semibold text-sm py-3 rounded-full transition-colors duration-200 ${s.dark ? "bg-[#f97316] text-white hover:bg-orange-500" : "bg-[#0a0a0a] text-white hover:bg-[#f97316]"}`}
      >
        Get started
      </a>
    </motion.div>
  );
}
"use client";

import { useEffect, useRef } from "react";

const equipment = [
  {
    title: "Free Weights",
    description: "Dumbbells, barbells, kettlebells",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="18" width="10" height="12" rx="2" fill="#f97316" opacity="0.8" />
        <rect x="34" y="18" width="10" height="12" rx="2" fill="#f97316" opacity="0.8" />
        <rect x="16" y="21" width="16" height="6" rx="1" fill="#f97316" opacity="0.4" />
        <rect x="7" y="14" width="4" height="20" rx="1" stroke="#f97316" strokeWidth="1.5" fill="none" />
        <rect x="37" y="14" width="4" height="20" rx="1" stroke="#f97316" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    title: "Cardio Machines",
    description: "Treadmills, bikes, ellipticals",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="16" cy="34" r="6" stroke="#f97316" strokeWidth="2" fill="none" />
        <circle cx="32" cy="34" r="6" stroke="#f97316" strokeWidth="2" fill="none" />
        <path d="M16 34L24 16L32 34" stroke="#f97316" strokeWidth="2" fill="none" />
        <circle cx="24" cy="16" r="3" fill="#f97316" />
        <path d="M21 16L14 22" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M27 16L34 22" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Cable Systems",
    description: "Functional & adjustable cables",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="10" y="6" width="4" height="36" rx="2" fill="#f97316" opacity="0.6" />
        <rect x="34" y="6" width="4" height="36" rx="2" fill="#f97316" opacity="0.6" />
        <rect x="8" y="4" width="8" height="4" rx="1" fill="#f97316" />
        <rect x="32" y="4" width="8" height="4" rx="1" fill="#f97316" />
        <path d="M14 12L34 24" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M14 20L34 32" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="34" cy="24" r="3" fill="#f97316" opacity="0.4" />
        <circle cx="14" cy="12" r="3" fill="#f97316" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Resistance Machines",
    description: "Plate-loaded & pin-select",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="14" y="8" width="20" height="4" rx="1" fill="#f97316" />
        <rect x="14" y="16" width="20" height="4" rx="1" fill="#f97316" opacity="0.8" />
        <rect x="14" y="24" width="20" height="4" rx="1" fill="#f97316" opacity="0.6" />
        <rect x="14" y="32" width="20" height="4" rx="1" fill="#f97316" opacity="0.4" />
        <rect x="22" y="6" width="4" height="36" rx="1" fill="#f97316" opacity="0.3" />
        <path d="M22 42H26" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Olympic Platforms",
    description: "Deadlift, snatch, clean & jerk",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="36" width="36" height="6" rx="2" fill="#f97316" opacity="0.3" />
        <circle cx="12" cy="24" r="8" stroke="#f97316" strokeWidth="2" fill="none" />
        <circle cx="36" cy="24" r="8" stroke="#f97316" strokeWidth="2" fill="none" />
        <rect x="18" y="22" width="12" height="4" rx="1" fill="#f97316" />
        <circle cx="12" cy="24" r="3" fill="#f97316" opacity="0.4" />
        <circle cx="36" cy="24" r="3" fill="#f97316" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Recovery Zone",
    description: "Foam rollers, massage, sauna",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 8C18 8 14 12 14 17C14 26 24 34 24 34C24 34 34 26 34 17C34 12 30 8 24 8Z"
          fill="#f97316"
          opacity="0.3"
        />
        <path
          d="M24 14C20 14 18 16.5 18 19C18 24 24 28 24 28C24 28 30 24 30 19C30 16.5 28 14 24 14Z"
          fill="#f97316"
          opacity="0.6"
        />
        <path d="M20 38H28" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 42H30" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Equipment() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="equipment"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0a0a0a]"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/30 to-transparent" />
      {/* Ambient glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#f97316]/3 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
            State of the Art
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight">
            HIGH-PERFORMANCE EQUIPMENT
          </h2>
          <div className="w-20 h-1 bg-[#f97316] mx-auto mt-6 rounded-full" />
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {equipment.map((item, i) => (
            <div
              key={item.title}
              className="reveal group bg-[#111111] border border-white/5 rounded-xl p-8 text-center hover:border-[#f97316]/30 transition-all duration-500 hover:bg-[#141414]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="w-20 h-20 rounded-2xl bg-[#f97316]/10 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-[#f97316]/15 group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="font-[var(--font-bebas)] text-xl tracking-wider text-white mb-2 group-hover:text-[#f97316] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

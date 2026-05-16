"use client";

import { useEffect, useRef } from "react";

const programs = [
  {
    title: "Body Transformation",
    description:
      "Complete body overhaul program designed to reshape your physique through strategic training and nutrition protocols.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 4L4 20L20 36L36 20L20 4Z"
          stroke="#f97316"
          strokeWidth="2"
          fill="none"
        />
        <path d="M20 12L12 20L20 28L28 20L20 12Z" fill="#f97316" opacity="0.3" />
        <circle cx="20" cy="20" r="4" fill="#f97316" />
      </svg>
    ),
  },
  {
    title: "Strength & Conditioning",
    description:
      "Build raw power and functional strength with progressive overload training guided by expert coaches.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="4" y="16" width="8" height="8" rx="1" fill="#f97316" />
        <rect x="28" y="16" width="8" height="8" rx="1" fill="#f97316" />
        <rect x="14" y="18" width="12" height="4" rx="1" fill="#f97316" opacity="0.6" />
        <rect x="6" y="12" width="4" height="16" rx="1" stroke="#f97316" strokeWidth="1.5" fill="none" />
        <rect x="30" y="12" width="4" height="16" rx="1" stroke="#f97316" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    title: "Cardio Blast",
    description:
      "High-intensity interval training sessions that torch calories and boost cardiovascular endurance.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 8C14 8 10 12 10 17C10 26 20 34 20 34C20 34 30 26 30 17C30 12 26 8 20 8Z"
          fill="#f97316"
          opacity="0.2"
        />
        <path
          d="M20 12C16 12 13 14.5 13 18C13 24 20 30 20 30C20 30 27 24 27 18C27 14.5 24 12 20 12Z"
          fill="#f97316"
        />
        <path d="M4 20H10M30 20H36" stroke="#f97316" strokeWidth="1.5" />
        <path d="M10 20L14 14L18 24L22 16L26 22L30 20" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Weight Loss",
    description:
      "Science-backed fat loss program combining metabolic training, nutrition coaching, and accountability tracking.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L22 14L30 14L24 19L26 27L20 22L14 27L16 19L10 14L18 14L20 6Z" fill="#f97316" />
        <circle cx="20" cy="20" r="14" stroke="#f97316" strokeWidth="1.5" fill="none" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Muscle Building",
    description:
      "Hypertrophy-focused training with periodized programming to maximize lean muscle growth and definition.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path
          d="M10 28C10 28 8 22 8 18C8 14 12 10 16 10"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M30 28C30 28 32 22 32 18C32 14 28 10 24 10"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M16 10C16 10 18 8 20 8C22 8 24 10 24 10"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="14" cy="20" r="4" fill="#f97316" opacity="0.5" />
        <circle cx="26" cy="20" r="4" fill="#f97316" opacity="0.5" />
        <circle cx="20" cy="18" r="3" fill="#f97316" />
      </svg>
    ),
  },
  {
    title: "Flexibility & Mobility",
    description:
      "Enhance range of motion, prevent injuries, and improve recovery through guided stretching and mobility work.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="10" r="4" fill="#f97316" />
        <path
          d="M20 14V24M20 24L14 32M20 24L26 32"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 18L20 20L26 16"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M8 20C8 13.4 13.4 8 20 8C26.6 8 32 13.4 32 20C32 26.6 26.6 32 20 32C13.4 32 8 26.6 8 20Z"
          stroke="#f97316"
          strokeWidth="1"
          fill="none"
          opacity="0.2"
          strokeDasharray="4 4"
        />
      </svg>
    ),
  },
];

export default function Programs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0a0a0a]"
    >
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
            What We Offer
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight">
            OUR PROGRAMS
          </h2>
          <div className="w-20 h-1 bg-[#f97316] mx-auto mt-6 rounded-full" />
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, i) => (
            <div
              key={program.title}
              className="reveal card-orange-border bg-[#111111] rounded-xl p-8 group cursor-pointer"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-[#f97316]/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-[#f97316]/20 group-hover:scale-110">
                {program.icon}
              </div>
              {/* Title */}
              <h3 className="font-[var(--font-bebas)] text-2xl text-white tracking-wide mb-3 group-hover:text-[#f97316] transition-colors duration-300">
                {program.title}
              </h3>
              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {program.description}
              </p>
              {/* Learn More */}
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[#f97316] text-sm font-semibold tracking-wider uppercase group-hover:gap-3 transition-all duration-300"
              >
                Learn More
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

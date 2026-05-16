"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Marcus Johnson",
    role: "Member for 2 years",
    rating: 5,
    quote:
      "Titan Forge completely transformed my approach to fitness. The trainers are incredible — they pushed me past limits I didn't know I had. Down 40 lbs and stronger than ever.",
    initials: "MJ",
  },
  {
    name: "Sarah Chen",
    role: "Member for 1 year",
    rating: 5,
    quote:
      "The equipment here is world-class and the atmosphere is electric. Every workout feels like an event. The Pro membership nutrition guide changed my relationship with food entirely.",
    initials: "SC",
  },
  {
    name: "David Rodriguez",
    role: "Member for 3 years",
    rating: 5,
    quote:
      "Best gym I've ever been to, hands down. The community is supportive, the facility is pristine, and the personal training program is worth every penny. This is more than a gym — it's a lifestyle.",
    initials: "DR",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={i < count ? "#f97316" : "#333"}
        >
          <path d="M8 1L10.1 5.3L15 6L11.5 9.4L12.3 14.3L8 12L3.7 14.3L4.5 9.4L1 6L5.9 5.3L8 1Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  // Auto-rotate carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0a0a0a]"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
            Success Stories
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight">
            WHAT OUR MEMBERS SAY
          </h2>
          <div className="w-20 h-1 bg-[#f97316] mx-auto mt-6 rounded-full" />
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-[#f97316]/20 transition-all duration-500"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Quote icon */}
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                className="mb-6 opacity-30"
              >
                <path
                  d="M8 24C8 20 10 16 16 12L18 15C14 17 13 19 13 21H18V28H8V24ZM22 24C22 20 24 16 30 12L32 15C28 17 27 19 27 21H32V28H22V24Z"
                  fill="#f97316"
                />
              </svg>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f97316] to-[#ea580c] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
              <div className="mt-4">
                <Stars count={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden reveal">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-[#111111] border border-white/5 rounded-2xl p-8">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 40 40"
                      fill="none"
                      className="mb-4 opacity-30"
                    >
                      <path
                        d="M8 24C8 20 10 16 16 12L18 15C14 17 13 19 13 21H18V28H8V24ZM22 24C22 20 24 16 30 12L32 15C28 17 27 19 27 21H32V28H22V24Z"
                        fill="#f97316"
                      />
                    </svg>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f97316] to-[#ea580c] flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-xs">
                          {t.initials}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {t.name}
                        </p>
                        <p className="text-gray-500 text-xs">{t.role}</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <Stars count={t.rating} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "bg-[#f97316] w-8"
                    : "bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

const features = [
  "Certified trainers with 5+ years experience",
  "Customized workout plans for your goals",
  "1-on-1 coaching and accountability",
  "Nutrition guidance and meal planning",
  "Regular progress assessments and adjustments",
  "Flexible scheduling 7 days a week",
];

export default function PersonalTraining() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="trainers"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#111111] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-[#f97316]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="reveal">
            <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
              Expert Guidance
            </span>
            <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight leading-[0.95]">
              PROFESSIONAL
              <br />
              PERSONAL TRAINING
            </h2>
            <div className="w-20 h-1 bg-[#f97316] mt-6 mb-8 rounded-full" />
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Our elite team of certified personal trainers are dedicated to
              helping you achieve your fitness goals. Whether you&apos;re a
              beginner or competitive athlete, we design customized training
              programs that deliver real, measurable results. Experience
              one-on-one coaching that pushes your limits and transforms your
              body.
            </p>

            {/* Feature List */}
            <ul className="space-y-4 mb-10">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-gray-300"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    className="flex-shrink-0 mt-0.5"
                  >
                    <circle cx="11" cy="11" r="11" fill="#f97316" opacity="0.15" />
                    <path
                      d="M7 11L10 14L15 8"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-primary inline-block text-base">
              Book a Trainer
            </a>
          </div>

          {/* Image Placeholder */}
          <div className="reveal relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* Gradient background simulating a gym image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#222] to-[#111]" />
              {/* Decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Large circle */}
                  <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border-2 border-[#f97316]/20 flex items-center justify-center">
                    <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border border-[#f97316]/30 flex items-center justify-center">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#f97316]/10 flex items-center justify-center">
                        {/* Trainer silhouette */}
                        <svg
                          width="80"
                          height="80"
                          viewBox="0 0 80 80"
                          fill="none"
                          className="opacity-60"
                        >
                          <circle cx="40" cy="20" r="12" fill="#f97316" opacity="0.5" />
                          <path
                            d="M20 70C20 52 28 40 40 40C52 40 60 52 60 70"
                            fill="#f97316"
                            opacity="0.3"
                          />
                          <path
                            d="M25 50L15 45M55 50L65 45"
                            stroke="#f97316"
                            strokeWidth="3"
                            strokeLinecap="round"
                            opacity="0.4"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  {/* Floating badges */}
                  <div className="absolute -top-4 -right-4 bg-[#f97316] rounded-xl px-4 py-2 animate-float">
                    <span className="text-white text-sm font-bold">PRO</span>
                  </div>
                  <div
                    className="absolute -bottom-4 -left-4 bg-[#1a1a1a] border border-[#f97316]/30 rounded-xl px-4 py-2 animate-float"
                    style={{ animationDelay: "1.5s" }}
                  >
                    <span className="text-[#f97316] text-sm font-bold">
                      1-ON-1
                    </span>
                  </div>
                </div>
              </div>
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-[#f97316]/40 rounded-tl-lg" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-[#f97316]/40 rounded-br-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

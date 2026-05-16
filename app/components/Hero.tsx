"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedCounter({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-[#f97316] tracking-wide">
        {count}
        {suffix}
      </div>
      <div className="text-sm sm:text-base text-gray-400 mt-2 tracking-widest uppercase font-semibold">
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        {/* SVG gym pattern background */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.04]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="gym-pattern"
                x="0"
                y="0"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
              >
                {/* Dumbbell icon pattern */}
                <circle cx="15" cy="40" r="8" fill="white" />
                <rect x="23" y="38" width="34" height="4" rx="2" fill="white" />
                <circle cx="65" cy="40" r="8" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gym-pattern)" />
          </svg>
        </div>
        {/* Radial gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        {/* Orange ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#f97316]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#f97316]/3 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center pt-24 pb-12">
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 bg-[#f97316]/10 border border-[#f97316]/20 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse" />
          <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">
            Premium Fitness Facility
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-in-up font-[var(--font-bebas)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight text-white mb-6"
          style={{ animationDelay: "0.15s" }}
        >
          FORGE YOUR BODY.
          <br />
          <span className="gradient-text">FORGE YOUR LIFE.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="animate-fade-in-up max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed mb-10"
          style={{ animationDelay: "0.3s" }}
        >
          Premium fitness facility offering specialized body transformation
          programs, professional personal training, and high-performance
          equipment.
        </p>

        {/* Buttons */}
        <div
          className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          style={{ animationDelay: "0.45s" }}
        >
          <a href="#membership" className="btn-primary text-base px-8 py-4">
            Start Your Journey
          </a>
          <a href="#programs" className="btn-outline text-base px-8 py-4">
            View Programs
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-in-up grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-4xl mx-auto border-t border-white/10 pt-12"
          style={{ animationDelay: "0.6s" }}
        >
          <AnimatedCounter target={500} suffix="+" label="Members" />
          <AnimatedCounter target={20} suffix="+" label="Expert Trainers" />
          <AnimatedCounter target={50} suffix="+" label="Equipment Pieces" />
          <AnimatedCounter target={10} suffix="+" label="Years Experience" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#f97316]"
        >
          <path
            d="M7 13L12 18L17 13M7 6L12 11L17 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

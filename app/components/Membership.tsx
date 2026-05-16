"use client";

import { useEffect, useRef } from "react";

const plans = [
  {
    name: "Basic",
    price: 29,
    popular: false,
    features: [
      "Full gym access",
      "Locker room & showers",
      "Basic group classes",
      "Free Wi-Fi",
      "Standard operating hours",
    ],
  },
  {
    name: "Pro",
    price: 59,
    popular: true,
    features: [
      "Everything in Basic",
      "1 Personal trainer session/week",
      "Nutrition guide & meal tips",
      "Advanced group classes",
      "Extended hours access",
      "Sauna & steam room",
    ],
  },
  {
    name: "Elite",
    price: 99,
    popular: false,
    features: [
      "Everything in Pro",
      "Unlimited PT sessions",
      "Custom meal planning",
      "Priority booking",
      "24/7 gym access",
      "Recovery zone access",
      "Guest passes (2/month)",
    ],
  },
];

export default function Membership() {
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
      id="membership"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#111111] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px] bg-[#f97316]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="reveal text-center mb-16">
          <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
            Invest In Yourself
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight">
            MEMBERSHIP PLANS
          </h2>
          <div className="w-20 h-1 bg-[#f97316] mx-auto mt-6 rounded-full" />
          <p className="text-gray-400 mt-6 max-w-xl mx-auto">
            Choose the plan that fits your goals. All memberships include our
            world-class facilities and supportive community.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-2xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-gradient-to-b from-[#f97316]/20 to-[#1a1a1a] border-2 border-[#f97316] scale-[1.02] md:scale-105 shadow-2xl shadow-[#f97316]/10"
                  : "bg-[#1a1a1a] border border-white/5 hover:border-[#f97316]/30"
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#f97316] text-white text-xs font-bold tracking-widest uppercase px-6 py-1.5 rounded-full shadow-lg shadow-[#f97316]/30">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3
                className={`font-[var(--font-bebas)] text-2xl tracking-wider text-center mb-2 ${
                  plan.popular ? "text-[#f97316]" : "text-white"
                }`}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="text-center mb-8">
                <span className="text-5xl font-bold text-white">
                  ${plan.price}
                </span>
                <span className="text-gray-500 text-sm">/month</span>
              </div>

              {/* Divider */}
              <div
                className={`h-px mb-8 ${
                  plan.popular
                    ? "bg-[#f97316]/30"
                    : "bg-white/10"
                }`}
              />

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      className="flex-shrink-0"
                    >
                      <circle
                        cx="9"
                        cy="9"
                        r="9"
                        fill={plan.popular ? "#f97316" : "#f97316"}
                        opacity={plan.popular ? "0.2" : "0.1"}
                      />
                      <path
                        d="M6 9L8 11L12 7"
                        stroke="#f97316"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-xl font-bold tracking-wider uppercase text-sm transition-all duration-300 cursor-pointer ${
                  plan.popular
                    ? "btn-primary text-center"
                    : "border-2 border-[#f97316]/50 text-[#f97316] hover:bg-[#f97316]/10 hover:border-[#f97316]"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const socialLinks = [
  {
    label: "Instagram",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 2H15C13.3 2 12 3.3 12 5V8H9V12H12V22H16V12H19L20 8H16V5C16 4.4 16.4 4 17 4H20V2H18Z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4L10.5 12.5M20 20L13.5 11.5M10.5 12.5L20 4M13.5 11.5L4 20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="4" />
        <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Equipment", href: "#equipment" },
  { label: "Membership", href: "#membership" },
];

export default function ContactFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.05 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative bg-[#0a0a0a]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f97316]/30 to-transparent" />

      {/* Contact Section */}
      <div className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div className="reveal">
              <span className="text-[#f97316] text-sm font-bold tracking-[0.3em] uppercase">
                Get In Touch
              </span>
              <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl text-white mt-4 tracking-tight">
                CONTACT US
              </h2>
              <div className="w-20 h-1 bg-[#f97316] mt-6 mb-8 rounded-full" />
              <p className="text-gray-400 mb-10">
                Ready to start your transformation? Get in touch with us today.
                We&apos;d love to hear from you and help you begin your fitness
                journey.
              </p>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 5 7 1 12 1C17 1 21 5 21 10Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Address</p>
                    <p className="text-gray-400 text-sm">
                      1250 Iron Way, Forge District
                      <br />
                      Los Angeles, CA 90015
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                      <path d="M22 16.9V19.9C22 20.5 21.5 21 20.9 21C10.5 21 2 12.5 2 2.1C2 1.5 2.5 1 3.1 1H6.1C6.6 1 7 1.4 7.1 1.9L8.1 6.3C8.2 6.7 8 7.1 7.7 7.4L5.5 9.6C7.4 13.4 10.6 16.6 14.4 18.5L16.6 16.3C16.9 16 17.3 15.8 17.7 15.9L22.1 16.9C22.5 17 22.9 17.4 22.9 17.9L22 16.9Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Phone</p>
                    <p className="text-gray-400 text-sm">(310) 555-FORGE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 4L12 13L22 4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Email</p>
                    <p className="text-gray-400 text-sm">
                      info@titanforgegym.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6V12L16 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Hours</p>
                    <p className="text-gray-400 text-sm">
                      Mon–Fri: 5:00 AM – 11:00 PM
                      <br />
                      Sat–Sun: 6:00 AM – 9:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="reveal">
              <form
                onSubmit={handleSubmit}
                className="bg-[#111111] border border-white/5 rounded-2xl p-8 sm:p-10 space-y-6"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-gray-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-gray-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30 transition-all resize-none"
                    placeholder="Tell us about your fitness goals..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full text-center py-4 cursor-pointer"
                >
                  {submitted ? "✓ Message Sent!" : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            {/* Logo & Tagline */}
            <div>
              <Link href="#home" className="flex items-center gap-3 mb-4">
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M20 4C20 4 12 14 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 14 20 4 20 4Z"
                    fill="url(#flame-grad-footer)"
                  />
                  <path
                    d="M20 12C20 12 16 18 16 22C16 24.2091 17.7909 26 20 26C22.2091 26 24 24.2091 24 22C24 18 20 12 20 12Z"
                    fill="#fbbf24"
                  />
                  <rect x="8" y="30" width="24" height="4" rx="1" fill="#f97316" />
                  <rect x="12" y="34" width="16" height="3" rx="1" fill="#ea580c" />
                  <defs>
                    <linearGradient id="flame-grad-footer" x1="20" y1="4" x2="20" y2="30" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#fb923c" />
                      <stop offset="1" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="font-[var(--font-bebas)] text-xl tracking-[0.15em] text-white">
                  TITAN <span className="text-[#f97316]">FORGE</span>
                </span>
              </Link>
              <p className="text-gray-500 text-sm leading-relaxed">
                Premium fitness facility dedicated to forging stronger bodies and
                unstoppable minds since 2014.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-[var(--font-bebas)] text-lg tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-500 hover:text-[#f97316] text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-[var(--font-bebas)] text-lg tracking-wider text-white mb-4">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/5 flex items-center justify-center text-gray-400 hover:text-[#f97316] hover:border-[#f97316]/30 hover:bg-[#f97316]/10 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              © 2024 Titan Forge Gym. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-gray-600 text-sm">
              <a
                href="#"
                className="hover:text-[#f97316] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-[#f97316] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

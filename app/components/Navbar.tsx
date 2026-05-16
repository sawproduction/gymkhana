"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Equipment", href: "#equipment" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-xl shadow-lg shadow-black/30 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 group">
            {/* Anvil/Flame Icon */}
            <div className="relative">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                className="transition-transform duration-300 group-hover:scale-110"
              >
                {/* Flame */}
                <path
                  d="M20 4C20 4 12 14 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 14 20 4 20 4Z"
                  fill="url(#flame-grad)"
                  className="drop-shadow-lg"
                />
                <path
                  d="M20 12C20 12 16 18 16 22C16 24.2091 17.7909 26 20 26C22.2091 26 24 24.2091 24 22C24 18 20 12 20 12Z"
                  fill="#fbbf24"
                />
                {/* Anvil base */}
                <rect x="8" y="30" width="24" height="4" rx="1" fill="#f97316" />
                <rect x="12" y="34" width="16" height="3" rx="1" fill="#ea580c" />
                <defs>
                  <linearGradient
                    id="flame-grad"
                    x1="20"
                    y1="4"
                    x2="20"
                    y2="30"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#fb923c" />
                    <stop offset="1" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="font-[var(--font-bebas)] text-2xl sm:text-3xl tracking-[0.15em] text-white font-bold">
              TITAN{" "}
              <span className="text-[#f97316]">FORGE</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold tracking-widest uppercase text-gray-300 hover:text-[#f97316] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#f97316] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="#membership"
              className="hidden sm:inline-block btn-primary text-sm px-6 py-3"
            >
              Join Now
            </Link>
            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#111111]/95 backdrop-blur-xl border-t border-white/5 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-semibold tracking-widest uppercase text-gray-300 hover:text-[#f97316] transition-colors py-2"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#membership"
            onClick={() => setMobileOpen(false)}
            className="block btn-primary text-center text-sm mt-4"
          >
            Join Now
          </Link>
        </div>
      </div>
    </nav>
  );
}

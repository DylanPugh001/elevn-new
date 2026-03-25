"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [active, setActive] = useState("Features");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div className="relative px-3 py-2 md:px-4 md:py-2 rounded-2xl backdrop-blur-xl bg-black/60 border border-white/10 shadow-lg shadow-black/50 flex items-center justify-between">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />
        <Image
          src="/El (2).png"
          alt="Elevn Logo"
          width={40}
          height={40}
          className="rounded-sm brightness-0 invert"
          loading="eager"
        />
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === link.label
                  ? "bg-red-600/80 text-white shadow-sm"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        
        <a
          href="https://calendly.com/dylan-elevn/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block px-4 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition-colors"
        >
          Book Intro
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white"
        >
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full mt-2 left-0 right-0 rounded-2xl backdrop-blur-xl bg-black/80 border border-white/10 p-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  setActive(link.label);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-full text-sm font-medium transition-all ${
                  active === link.label
                    ? "bg-red-600/80 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://calendly.com/dylan-elevn/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-4 py-3 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition-colors text-center"
            >
              Book Intro
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

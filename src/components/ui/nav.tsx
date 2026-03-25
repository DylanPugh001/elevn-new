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
    <nav className="fixed top-3 left-3 right-3 z-50">
      <div className="relative px-3 py-2 rounded-xl backdrop-blur-xl bg-black/60 border border-white/10 shadow-lg shadow-black/50 flex items-center justify-between gap-2">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />
        <Image
          src="/El (2).png"
          alt="Elevn Logo"
          width={36}
          height={36}
          className="rounded-sm brightness-0 invert flex-shrink-0"
          loading="eager"
        />
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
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
          className="hidden lg:block px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-medium hover:bg-red-500 transition-colors flex-shrink-0"
        >
          Book Intro
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white flex-shrink-0"
        >
          {mobileMenuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full mt-2 left-0 right-0 rounded-xl backdrop-blur-xl bg-black/90 border border-white/10 p-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  setActive(link.label);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-full text-sm font-medium transition-all text-center ${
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

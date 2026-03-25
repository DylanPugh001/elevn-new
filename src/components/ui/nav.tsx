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

  return (
    <nav className="fixed top-4 left-8 right-8 z-50">
      <div className="relative px-4 py-2 rounded-2xl backdrop-blur-xl bg-black/60 border border-white/10 shadow-lg shadow-black/50">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative flex items-center justify-between">
          <Image
            src="/El (2).png"
            alt="Elevn Logo"
            width={48}
            height={48}
            className="rounded-sm brightness-0 invert"
            loading="eager"
          />
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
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
            className="px-6 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition-colors"
          >
            Book Intro
          </a>
        </div>
      </div>
    </nav>
  );
}

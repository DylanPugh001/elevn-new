'use client';

import { useEffect, useRef, useState } from 'react';

interface CarouselCard {
  title: string;
  body: string;
}

interface AutoScrollCarouselProps {
  cards?: CarouselCard[];
}

const defaultCards: CarouselCard[] = [
  {
    title: "AI Employees",
    body: "utonomous systems that think, decide, and act — handling complex tasks across your business without human input.",
  },
  {
    title: "AI Workflows",
    body: "End-to-end automation pipelines that eliminate manual work and connect your tools, data, and processes seamlessly.",
  },
  {
    title: "Platform Devlopment",
    body: "Custom-built platforms engineered with Python, Node.js, and modern web technologies — designed around your business logic and built to scale.",
  },
  {
    title: "AI Audit",
    body: "A deep diagnostic of your operations — identifying exactly where AI can save time, cut costs, and drive growth.",
  },
];

export function AutoScrollCarousel({
  cards = defaultCards,
}: AutoScrollCarouselProps) {
  const [position, setPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setPosition((prev) => {
        const cardWidth = 400 + 24;
        const totalWidth = cardWidth * cards.length;
        const newPos = prev - 50 * deltaTime;

        if (Math.abs(newPos) >= totalWidth) {
          return 0;
        }
        return newPos;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [cards.length]);

  return (
    <section className="w-full py-16 md:py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
          Why Choose Elevn
        </h2>
      </div>

      <div className="relative">
        <div
          ref={containerRef}
          className="flex gap-6"
          style={{
            transform: `translateX(${position}px)`,
            width: 'max-content',
          }}
        >
          {[...cards, ...cards].map((card, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[350px] md:w-[400px] p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm"
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                {card.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

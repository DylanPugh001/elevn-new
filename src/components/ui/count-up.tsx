"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { startTransition } from "react";

interface CountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  resetInterval?: number;
}

export function CountUp({ end, duration = 2000, decimals = 1, suffix = "", prefix = "", resetInterval = 7000 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isVisibleRef = useRef(false);

  const animateCount = useCallback((startValue: number) => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      if (!isVisibleRef.current) return;
      
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = startValue + (end - startValue) * easeOutQuart;
      
      setCount(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [end, duration]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisibleRef.current = true;
            startTransition(() => {
              setIsVisible(true);
            });
          } else {
            isVisibleRef.current = false;
            startTransition(() => {
              setIsVisible(false);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      animateCount(0);
      
      resetTimerRef.current = setInterval(() => {
        if (isVisibleRef.current) {
          animateCount(0);
        }
      }, resetInterval + duration);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (resetTimerRef.current) {
        clearInterval(resetTimerRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (resetTimerRef.current) {
        clearInterval(resetTimerRef.current);
      }
    };
  }, [isVisible, resetInterval, duration, animateCount]);

  return (
    <div ref={ref} className="text-4xl font-bold">
      {prefix}{count.toFixed(decimals)}{suffix}
    </div>
  );
}

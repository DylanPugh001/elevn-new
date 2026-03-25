"use client";

import { useEffect, useState, useRef, useCallback } from "react";

interface AnimatedGraphProps {
  resetInterval?: number;
}

export function AnimatedGraph({ resetInterval = 7000 }: AnimatedGraphProps) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const animationDuration = 3000;

  const pathData = "M0,50 Q20,45 40,35 T80,30 T120,15 T160,20 T200,5";

  const getPointOnPath = (prog: number): { x: number; y: number } => {
    const points = [
      { x: 0, y: 50 },
      { x: 20, y: 45 },
      { x: 40, y: 35 },
      { x: 60, y: 32 },
      { x: 80, y: 30 },
      { x: 100, y: 22 },
      { x: 120, y: 15 },
      { x: 140, y: 17 },
      { x: 160, y: 20 },
      { x: 180, y: 12 },
      { x: 200, y: 5 },
    ];

    if (prog <= 0) return { x: points[0].x, y: points[0].y };
    if (prog >= 1) return { x: points[points.length - 1].x, y: points[points.length - 1].y };

    const totalSegments = points.length - 1;
    const segmentProgress = prog * totalSegments;
    const currentSegment = Math.floor(segmentProgress);
    const segmentFraction = segmentProgress - currentSegment;

    const p1 = points[currentSegment] || points[0];
    const p2 = points[currentSegment + 1] || p1;

    return {
      x: p1.x + (p2.x - p1.x) * segmentFraction,
      y: p1.y + (p2.y - p1.y) * segmentFraction,
    };
  };

  const animate = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setProgress(0);
    
    const startTime = performance.now();

    const doAnimation = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const animProgress = Math.min(elapsed / animationDuration, 1);
      
      setProgress(animProgress);

      if (animProgress < 1) {
        animationRef.current = requestAnimationFrame(doAnimation);
      }
    };

    animationRef.current = requestAnimationFrame(doAnimation);
  }, [animationDuration]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    const intervalId = setInterval(animate, resetInterval + animationDuration);

    return () => {
      observer.disconnect();
      clearInterval(intervalId);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, resetInterval]);

  const point = getPointOnPath(progress);

  return (
    <div ref={ref} className="relative mt-6 flex items-center">
      <svg className="w-full h-24" viewBox="0 0 200 60" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={pathData}
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.2"
        />
        <path
          d={`${pathData} L200,60 L0,60 Z`}
          fill="url(#lineGradient5)"
        />
        <circle
          cx={point.x}
          cy={point.y}
          r="5"
          fill="#dc2626"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

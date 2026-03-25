"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"
import { CountUp } from "@/components/ui/count-up"

const ChartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);
import { AutoScrollCarousel } from "@/components/ui/auto-scroll-carousel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FeatureCard, features } from "@/components/ui/feature-card"
import { MeetTheTeam } from "@/components/ui/meet-the-team"
import { Card, CardContent } from "@/components/ui/card"
import { CTA } from "@/components/ui/cta"
import { Feature } from "@/components/ui/feature"
import { Footer } from "@/components/ui/footer"
import { Nav } from "@/components/ui/nav"

function FloatingPaths({ position }: { position: number }) {
  const paths = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    color: `rgba(15,23,42,${0.1 + i * 0.03})`,
    width: 0.5 + i * 0.03,
    duration: 20 + ((i * 7) % 10),
  })), [position]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-red-600"
        viewBox="0 0 696 316"
        fill="none"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: path.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths({
  title = "Elevn AI",
}: {
  title?: string;
}) {
  const words = title.split(" ");

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black dark:bg-neutral-950">
      {/* Floating Paths - bright red streaks */}
      <div className="absolute inset-0 z-[1]">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 tracking-tighter px-2">
            {words.map((word, wordIndex) => (
              <span
                key={wordIndex}
                className="inline-block mr-4 last:mr-0"
              >
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay:
                        wordIndex * 0.1 +
                        letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-transparent bg-clip-text 
                    bg-gradient-to-r from-neutral-50 to-neutral-400 
                    dark:from-white dark:to-white/80"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-gray-400 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            The agencies winning right now aren&apos;t working harder — they&apos;re automated. We build the systems that get you there.
          </p>

          <a
            href="https://calendly.com/dylan-elevn/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block group relative bg-gradient-to-b from-red-500/10 to-transparent 
            dark:from-red-500/10 dark:to-transparent p-px rounded-2xl backdrop-blur-lg 
            overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Button
              variant="ghost"
              className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md 
              bg-black/90 hover:bg-black/100 dark:bg-black/90 dark:hover:bg-black/100 
              text-white transition-all duration-300 
              group-hover:-translate-y-0.5 border border-red-500/20 dark:border-red-500/20
              hover:shadow-md dark:hover:shadow-red-500/20"
            >
              <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                Discover Excellence
              </span>
              <span
                className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 
                transition-all duration-300"
              >
                →
              </span>
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <>
    <Nav />
    <BackgroundPaths title="AI Transformation that
Delivers Measurable ROI" />

    <section id="features" className="bg-black/50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-red-700/20 text-red-400 border-red-700/50">Why Elevn</Badge>
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Hidden Barriers of AI Success
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Running an AI transformation comes with endless questions about ROI, efficiency and growth.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <Card className="lg:col-span-2 lg:row-span-2">
            <CardContent className="p-6 h-full">
              <div className="relative h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <ChartIcon className="text-white size-6" strokeWidth={1.5} />
                  <h3 className="text-sm md:text-base font-medium text-white">{features[0].title}</h3>
                </div>
                <p className="text-gray-400 text-xs font-light mb-4">{features[0].description}</p>
                <div className="flex-1 relative min-h-[150px]">
                  <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="1" />
                      </linearGradient>
                      <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,80 Q50,70 75,60 T150,40 T225,25 T300,10"
                      fill="none"
                      stroke="url(#lineGradient)"
                      strokeWidth="2"
                      className="drop-shadow-[0_0_6px_rgba(220,38,38,0.6)]"
                    />
                    <path
                      d="M0,80 Q50,70 75,60 T150,40 T225,25 T300,10 L300,100 L0,100 Z"
                      fill="url(#areaGradient)"
                    />
                    <circle
                      r="4"
                      fill="#dc2626"
                      className="drop-shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                    >
                      <animateMotion dur="3s" repeatCount="indefinite" path="M0,80 Q50,70 75,60 T150,40 T225,25 T300,10" />
                    </circle>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardContent className="p-0 h-full">
              <FeatureCard feature={features[1]} className="h-full min-h-[150px] rounded-lg" />
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardContent className="p-0 h-full">
              <FeatureCard feature={features[2]} className="h-full min-h-[150px] rounded-lg" />
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardContent className="p-6 h-full">
              <div className="relative h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <ChartIcon className="text-white size-6" strokeWidth={1.5} />
                  <h3 className="text-sm md:text-base font-medium text-white">{features[3].title}</h3>
                </div>
                <p className="text-gray-400 text-xs font-light mb-4">{features[3].description}</p>
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl font-bold text-white">
                      <CountUp end={31.3} suffix="%" />
                    </div>
                    <p className="text-gray-500 text-sm mt-2">Work Reduction</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardContent className="p-6 h-full">
              <div className="relative h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <ChartIcon className="text-white size-6" strokeWidth={1.5} />
                  <h3 className="text-sm md:text-base font-medium text-white">{features[4].title}</h3>
                </div>
                <p className="text-gray-400 text-xs font-light mb-4">{features[4].description}</p>
                <div className="flex-1 relative min-h-[200px]">
                  <svg className="w-full h-full" viewBox="0 0 300 120" preserveAspectRatio="xMidYMid meet">
                    <defs>
                      <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="#dc2626" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="1" />
                      </linearGradient>
                    </defs>
                    
                    <path
                      d="M10,100 L60,100 L80,70 L110,70 L130,40 L160,40 L180,70 L210,70 L230,40 L260,40 L280,70 L290,70"
                      fill="none"
                      stroke="url(#roadGradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="drop-shadow-[0_0_4px_rgba(220,38,38,0.5)]"
                    />
                    
                    <circle cx="10" cy="100" r="6" fill="#dc2626" className="drop-shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
                    <circle cx="80" cy="70" r="6" fill="#dc2626" className="drop-shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
                    <circle cx="130" cy="40" r="6" fill="#dc2626" className="drop-shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
                    <circle cx="180" cy="70" r="6" fill="#dc2626" className="drop-shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
                    <circle cx="230" cy="40" r="6" fill="#dc2626" className="drop-shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
                    <circle cx="290" cy="70" r="8" fill="#dc2626" className="drop-shadow-[0_0_10px_rgba(220,38,38,1)]" />
                    
                    <circle r="5" fill="#fff">
                      <animateMotion dur="4s" repeatCount="indefinite" path="M10,100 L60,100 L80,70 L110,70 L130,40 L160,40 L180,70 L210,70 L230,40 L260,40 L280,70 L290,70" />
                    </circle>
                    
                    <text x="10" y="115" fill="#666" fontSize="8" textAnchor="middle">Start</text>
                    <text x="80" y="85" fill="#666" fontSize="8" textAnchor="middle">Phase 1</text>
                    <text x="130" y="28" fill="#dc2626" fontSize="8" textAnchor="middle" fontWeight="bold">Growth</text>
                    <text x="180" y="85" fill="#666" fontSize="8" textAnchor="middle">Scale</text>
                    <text x="230" y="28" fill="#dc2626" fontSize="8" textAnchor="middle" fontWeight="bold">Success</text>
                    <text x="290" y="90" fill="#dc2626" fontSize="8" textAnchor="middle" fontWeight="bold">Goal</text>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>

    <section id="case-studies">
      <Feature />
    </section>
    <section className="relative bg-black/50 py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
        <svg className="absolute top-1/2 left-0 w-full h-64 -translate-y-1/2" viewBox="0 0 1200 100" preserveAspectRatio="none">
          {Array.from({ length: 120 }, (_, i) => {
            const x = i * 10;
            const y = Math.round((50 + Math.sin((i * Math.PI) / 12) * 25 + Math.sin((i * Math.PI) / 6) * 12) * 100) / 100;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="2"
                fill="#dc2626"
                className="animate-pulse"
                style={{ animationDelay: `${(i % 20) * 100}ms` }}
              />
            );
          })}
        </svg>
        <svg className="absolute top-1/3 left-0 w-full h-48 -translate-y-1/2" viewBox="0 0 1200 100" preserveAspectRatio="none" style={{ opacity: 0.5 }}>
          {Array.from({ length: 100 }, (_, i) => {
            const x = i * 12 + 5;
            const y = Math.round((50 + Math.cos((i * Math.PI) / 15) * 20 + Math.cos((i * Math.PI) / 8) * 15) * 100) / 100;
            return (
              <circle
                key={`c2-${i}`}
                cx={x}
                cy={y}
                r="1.5"
                fill="#991b1b"
                className="animate-pulse"
                style={{ animationDelay: `${(i % 15) * 150}ms` }}
              />
            );
          })}
        </svg>
      </div>
      <AutoScrollCarousel />
    </section>
    <MeetTheTeam />
    <section id="contact">
      <CTA />
    </section>
    <Footer />
    </>
  )
}

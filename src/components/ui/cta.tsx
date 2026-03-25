"use client";

import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function CTA() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4">
          <a href="https://www.linkedin.com/company/elevn" target="_blank" rel="noopener noreferrer">
            <Badge className="bg-red-700/20 text-red-400 border-red-700/50 hover:bg-red-700/30 transition-colors cursor-pointer">Let&apos;s Connect</Badge>
          </a>
          <div className="relative rounded-md overflow-hidden w-full">
            <div
              className="absolute top-0 right-0 w-24 h-24 lg:w-40 lg:h-40 bg-black/20"
              style={{
                clipPath: "polygon(100% 0, 0 0, 100% 100%)",
              }}
            />
            <div
              className="absolute top-0 right-0 w-24 h-24 lg:w-40 lg:h-40"
              style={{
                background: "linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.1) 50%)",
                clipPath: "polygon(100% 0, 0 0, 100% 100%)",
              }}
            />
            <div className="flex flex-col text-center bg-gradient-to-br from-red-700 via-red-600 to-red-800 rounded-md p-4 lg:p-14 gap-8 items-center">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tighter max-w-xl font-regular text-white">
                   Book a free strategy call and let&apos;s build your AI system.
                </h3>
                <p className="text-base sm:text-lg leading-relaxed tracking-tight text-white/80 max-w-xl">
                  The future of your business isn&apos;t more headcount — it&apos;s smarter systems. Stop losing time to manual work and outdated processes. Let&apos;s build the AI infrastructure that runs your operations, so you can focus on growth.
                </p>
              </div>
              <div className="flex flex-row gap-4">
                <Button
                  className="gap-4 bg-white text-red-700 hover:bg-white/90"
                  onClick={() => window.open("https://calendly.com/dylan-elevn/30min", "_blank")}
                >
                  Book an Intro <Calendar className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CTA };

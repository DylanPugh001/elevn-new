import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const caseStudies = [
  {
    client: "The Email Marketers",
    industry: "Marketing Agency",
    description: "We reduced 4-hour tasks to 15 minutes across 27 automation pipelines — eliminating 100+ hours of weekly manual work for a 30+ client operation through custom AI systems and end-to-end campaign automation.",
    metrics: ["27 pipelines built", "100+ hours saved weekly"],
  },
  {
    client: "Chazemo EV",
    industry: "EV Infrastructure",
    description: "We built a business intelligence platform for EV charging stations in Portugal — automating subscription management for 600+ clients, recovering significant uncollected revenue, and delivering a complete brand identity and market entry strategy from scratch.",
    metrics: ["600+ clients automated", "50+ target developers identified"],
  },
  {
    client: "Diaspo",
    industry: "Financial Services",
    description: "We built a RAG-powered AI chatbot trained on Diaspo's proprietary data and automated their core CRM workflows — cutting manual processing time by 70% and reducing client response times from hours to seconds.",
    metrics: ["70% less manual CRM processing", "Response times cut from hours to seconds"],
  },
];

function Feature() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tighter">Case Studies</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Real agencies, real results</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-12 lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Badge className="bg-red-700/20 text-red-400 border-red-700/50">Our Experience</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl tracking-tighter lg:max-w-xl font-semibold text-left">
              AI Implementation at Scale
            </h2>
            <p className="text-base md:text-lg leading-relaxed tracking-tight text-gray-400 text-left max-w-xl">
              Before founding Elevn, our team spent 3+ years embedded inside Digiton.ai, one of Portugal&apos;s leading AI implementation agencies — building and deploying AI systems for real marketing agency clients across reporting automation, campaign operations, and client workflow design.
            </p>
            <p className="text-base md:text-lg leading-relaxed tracking-tight text-gray-400 text-left max-w-xl">
              The work presented represents projects Dylan and Kundi led or contributed to directly during that time.
            </p>
          </div>
          <div className="w-full">
            <Carousel>
              <CarouselContent>
                {caseStudies.map((study, index) => (
                  <CarouselItem key={index}>
                    <div className="rounded-lg bg-gradient-to-br from-red-700 via-red-600 to-red-800 p-8 min-h-[300px] flex flex-col justify-between">
                      <div className="space-y-4">
                        <Badge className="bg-white/15 text-white border-white/25">{study.industry}</Badge>
                        <h3 className="text-3xl font-semibold text-white">{study.client}</h3>
                        <p className="text-white/85 leading-relaxed text-lg">{study.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-white/20">
                        {study.metrics.map((metric, i) => (
                          <div key={i} className="text-white font-semibold text-lg">
                            {metric}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-4 mt-6">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };

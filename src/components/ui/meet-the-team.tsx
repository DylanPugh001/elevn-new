'use client';

import Image from 'next/image';

interface TeamMember {
  name: string;
  position: string;
  bio: string;
  image?: string;
}

interface MeetTheTeamProps {
  members?: TeamMember[];
}

const defaultMembers: TeamMember[] = [
  {
    name: "Dylan Pugh",
    position: "Co-Founder & AI Architect",
    bio: "The mind behind our intelligent systems — designing the AI infrastructure, model architecture, and technical strategy that powers every solution we build.",
    image: "/image copy.png",
  },
  {
    name: "Kundani Phupheli",
    position: "Co-Founder & Automation Specialist",
    bio: "The engineer behind our automation stack — building the pipelines, workflows, and integrations that eliminate manual work and make operations run themselves.",
    image: "/image.png",
  },
];

export function MeetTheTeam({
  members = defaultMembers,
}: MeetTheTeamProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Meet the Team
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
            The passionate individuals driving innovation at Elevn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-2xl mx-auto">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center"
            >
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-red-900/30 to-red-600/10 border-2 border-red-600/30">
                <Image
                  src={member.image || ''}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {member.name}
              </h3>
              <p className="text-sm text-gray-400 mb-2">
                {member.position}
              </p>
              <p className="text-sm text-gray-500 max-w-xs">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

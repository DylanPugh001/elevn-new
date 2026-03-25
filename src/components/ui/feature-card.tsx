'use client';

import { cn } from '@/lib/utils';
import React from 'react';
import { Users, Shield } from 'lucide-react';

type FeatureType = {
	title: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	description: string;
};

type FeatureCardProps = React.ComponentProps<'div'> & {
	feature: FeatureType;
};

export function FeatureCard({ feature, className, ...props }: FeatureCardProps) {
	const p = genRandomPattern();

	return (
		<div className={cn('relative overflow-hidden p-6 min-h-[200px]', className)} {...props}>
			<div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full [mask-image:linear-gradient(white,transparent)]">
				<div className="from-foreground/5 to-foreground/1 absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] opacity-100">
					<GridPattern
						width={20}
						height={20}
						x="-12"
						y="4"
						squares={p}
						className="fill-foreground/5 stroke-foreground/25 absolute inset-0 h-full w-full mix-blend-overlay"
					/>
				</div>
			</div>
			<feature.icon className="text-white size-6" strokeWidth={1.5} aria-hidden />
			<h3 className="mt-4 text-sm md:text-base font-medium text-white">{feature.title}</h3>
			<p className="text-gray-400 relative z-20 mt-2 text-xs font-light">{feature.description}</p>
		</div>
	);
}

function GridPattern({
	width,
	height,
	x,
	y,
	squares,
	...props
}: React.ComponentProps<'svg'> & { width: number; height: number; x: string; y: string; squares?: number[][] }) {
	const patternId = React.useId();

	return (
		<svg aria-hidden="true" {...props}>
			<defs>
				<pattern id={patternId} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
					<path d={`M.5 ${height}V.5H${width}`} fill="none" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
			{squares && (
				<svg x={x} y={y} className="overflow-visible">
					{squares.map(([x, y], index) => (
						<rect strokeWidth="0" key={index} width={width + 1} height={height + 1} x={x * width} y={y * height} />
					))}
				</svg>
			)}
		</svg>
	);
}

function genRandomPattern(): number[][] {
	return [
		[9, 3],
		[8, 5],
		[10, 2],
		[7, 4],
		[9, 1],
	];
}

const ChartIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
		<path d="M3 3v18h18" />
		<path d="m19 9-5 5-4-4-3 3" />
	</svg>
);

const features: FeatureType[] = [
	{
		title: "ROI Potential",
		icon: ChartIcon,
		description: "Transform your business with AI solutions that deliver measurable returns and 3X growth potential.",
	},
	{
		title: "Private & Secure",
		icon: Shield,
		description: "Your data stays protected with enterprise-grade security measures and private deployments.",
	},
	{
		title: "Seamless Integration",
		icon: Users,
		description: "Works with your existing tools and empowers your team instead of replacing them.",
	},
	{
		title: "Measurable Results",
		icon: ChartIcon,
		description: "Reduce manual workload by up to 31.3% with intelligent automation and real-time analytics.",
	},
	{
		title: "AI-Powered Growth",
		icon: ChartIcon,
		description: "Data-backed roadmap to scale faster and uncover hidden revenue opportunities.",
	},
	{
		title: "24/7 Support",
		icon: ChartIcon,
		description: "Round-the-clock assistance to ensure your AI systems run smoothly and efficiently.",
	},
];

export { features };

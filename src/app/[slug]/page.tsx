import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { TechnologyDot } from "@/components/ui";
import {
	type ProjectCardData,
	resolveProjectCard,
} from "@/lib/projects/card-data";
import { pickSuggestions } from "@/lib/projects/landing";
import {
	getAllProjects,
	getFeaturedProjects,
	getProjectBySlug,
} from "@/lib/sanity/queries";

// Reached at /<slug> when src/proxy.ts found no landing for the slug.
// Existing project without a landing: same look as not-found.tsx, plus a short
// list of other projects to visit. Width matches .max-content-w (50rem + mx-5).

interface Props {
	params: Promise<{ slug: string }>;
}

export const metadata: Metadata = {
	title: "Landing page not available",
	robots: { index: false },
};

export default async function NoLandingPage({ params }: Props) {
	const { slug } = await params;
	const project = await getProjectBySlug(slug);
	if (!project) notFound();
	// The proxy failed to reach Sanity; send the visitor to the landing itself.
	if (project.landingUrl) redirect(project.landingUrl);

	const [all, featured] = await Promise.all([
		getAllProjects(),
		getFeaturedProjects(),
	]);
	const suggestions = await Promise.all(
		pickSuggestions(all, featured, slug).map(async (s) => ({
			card: await resolveProjectCard(s.project),
			landing: s.landing,
		})),
	);
	const onlyLandings =
		suggestions.length > 0 && suggestions.every((s) => s.landing);

	return (
		<main className="min-h-screen flex flex-col justify-center items-center">
			<div className="w-full max-w-[52.5rem] px-5 flex flex-col gap-10 py-16">
				<div className="flex flex-col items-center text-center gap-4">
					<span className="font-dm-serif-display text-7xl text-[var(--color-primary)]">
						Soon
					</span>
					<h1 className="text-2xl">
						{project.title} doesn&apos;t have a landing page yet
					</h1>
					<p className="font-roboto text-[var(--color-gray-400)]">
						Its details, code and screenshots are on the project page.
					</p>
					<div className="flex flex-wrap justify-center gap-4 mt-2">
						<Link
							href={`/projects/${project.slug}`}
							className="button font-roboto font-light px-4 py-1.5 cursor-pointer"
						>
							See {project.title}
						</Link>
					</div>
				</div>

				{suggestions.length > 0 && (
					<section className="flex flex-col gap-3">
						<h2 className="text-sm! font-roboto uppercase tracking-widest text-[var(--color-gray-400)]">
							{onlyLandings ? "Projects with a landing page" : "Other projects"}
						</h2>
						<ul className="flex flex-col border-[1px] border-[var(--color-border)]">
							{suggestions.map((s) => (
								<li
									key={s.card.slug}
									className="border-b-[1px] last:border-b-0 border-[var(--color-border)]"
								>
									<SuggestionRow card={s.card} landing={s.landing} />
								</li>
							))}
						</ul>
					</section>
				)}

				<Link
					href="/projects"
					className="self-center flex items-center gap-1.5 font-roboto font-light underline underline-offset-4 text-[var(--color-link)]"
				>
					See all projects <ArrowRight className="size-4" />
				</Link>
			</div>
		</main>
	);
}

function SuggestionRow({
	card,
	landing,
}: {
	card: ProjectCardData;
	landing: boolean;
}) {
	const technologies = card.technologies.slice(0, 3);
	const className =
		"group flex items-center gap-4 p-3 bg-[var(--color-bg-card)] hover:bg-[var(--color-bg-surface)] transition-colors";
	const content = (
		<>
			<div className="relative w-32 sm:w-48 aspect-video shrink-0 overflow-hidden bg-[var(--color-bg-image)]">
				<Image
					src={card.imageUrl}
					alt={`Preview of ${card.title}`}
					fill
					sizes="192px"
					className="object-cover object-top"
					quality={85}
				/>
			</div>
			<div className="flex flex-col gap-1 flex-1 min-w-0">
				<span className="font-semibold leading-tight group-hover:underline underline-offset-2">
					{card.title}
				</span>
				<span className="text-sm font-roboto text-[var(--color-text-primary)] line-clamp-1 max-sm:hidden">
					{card.description}
				</span>
				{technologies.length > 0 && (
					<span className="flex flex-wrap gap-x-3 text-xs font-roboto text-[var(--color-gray-400)]">
						{technologies.map((tech) => (
							<span key={tech.name} className="flex items-center gap-1">
								<TechnologyDot color={tech.color} />
								{tech.name}
							</span>
						))}
					</span>
				)}
			</div>
			<span className="shrink-0 flex items-center gap-1 text-xs font-medium font-roboto text-[var(--color-link)]">
				<span className="max-sm:hidden">
					{landing ? "Open landing" : "See project"}
				</span>
				<ArrowUpRight className="size-4" />
			</span>
		</>
	);

	// Plain <a> for landings: they are served by src/proxy.ts, not by this app
	return landing ? (
		<a href={`/${card.slug}`} className={className}>
			{content}
		</a>
	) : (
		<Link href={`/projects/${card.slug}`} className={className}>
			{content}
		</Link>
	);
}

// Project landings are separate deployments (e.g. https://padstatus.vercel.app)
// served on this site at /<slug>. The landing keeps its assets in a folder named
// after the slug (./<slug>/style.css), so relative paths resolve the same way at
// /<slug> (no trailing slash) and on the landing's own domain.

const SLUG = /^[a-z0-9][a-z0-9-]*$/;

/** Splits "/padstatus/fonts/a.woff2" into { slug: "padstatus", rest: "fonts/a.woff2" }. */
export function parseLandingPath(
	pathname: string,
): { slug: string; rest: string } | null {
	const [, slug = "", ...rest] = pathname.split("/");
	if (!SLUG.test(slug)) return null;
	return { slug, rest: rest.join("/") };
}

/** Accepts only https URLs; returns the origin plus path, without trailing slash. */
export function normalizeLandingUrl(value: string | null | undefined) {
	if (!value) return null;
	try {
		const url = new URL(value.trim());
		if (url.protocol !== "https:") return null;
		return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
	} catch {
		return null;
	}
}

/** URL on the landing deployment for a path requested on this site. */
export function landingTarget(landingUrl: string, slug: string, rest: string) {
	return rest ? `${landingUrl}/${slug}/${rest}` : `${landingUrl}/`;
}

export const MAX_SUGGESTIONS = 3;

/**
 * Suggestions for the "no landing yet" page: other projects with a landing
 * first, then featured projects, then the rest, up to `max` in total.
 */
export function pickSuggestions<
	T extends { slug: string; landingUrl: string | null },
>(all: T[], featured: T[], currentSlug: string, max = MAX_SUGGESTIONS) {
	const landings = all
		.filter((p) => p.slug !== currentSlug && p.landingUrl)
		.slice(0, max);
	const taken = new Set([currentSlug, ...landings.map((p) => p.slug)]);
	const fillers = [...featured, ...all]
		.filter((p) => !taken.has(p.slug) && taken.add(p.slug))
		.slice(0, max - landings.length);

	return [
		...landings.map((project) => ({ project, landing: true })),
		...fillers.map((project) => ({ project, landing: false })),
	];
}

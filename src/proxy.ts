import { type NextRequest, NextResponse } from "next/server";
import {
	landingTarget,
	normalizeLandingUrl,
	parseLandingPath,
} from "@/lib/projects/landing";
import { apiVersion, dataset, projectId } from "@/sanity/env";

// Serves project landings at /<slug> by rewriting to their own deployment.
// The landing URL comes from the project's `landingUrl` field in Sanity, so a
// new landing goes live without rebuilding this site.

const TTL_MS = 60_000;
const cache = new Map<string, { url: string | null; expires: number }>();

const QUERY = `*[_type == "project" && slug.current == $slug][0].landingUrl`;

async function getLandingUrl(slug: string): Promise<string | null> {
	const hit = cache.get(slug);
	if (hit && hit.expires > Date.now()) return hit.url;

	const params = new URLSearchParams({
		query: QUERY,
		$slug: JSON.stringify(slug),
	});
	const res = await fetch(
		`https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?${params}`,
		{ signal: AbortSignal.timeout(2000) },
	);
	if (!res.ok) throw new Error(`Sanity ${res.status}`);
	const { result } = (await res.json()) as { result?: string | null };

	const url = normalizeLandingUrl(result);
	cache.set(slug, { url, expires: Date.now() + TTL_MS });
	return url;
}

export async function proxy(request: NextRequest) {
	const parsed = parseLandingPath(request.nextUrl.pathname);
	if (!parsed || !projectId) return NextResponse.next();

	let landingUrl: string | null;
	try {
		landingUrl = await getLandingUrl(parsed.slug);
	} catch {
		return NextResponse.next(); // falls through to the "no landing yet" page
	}
	if (!landingUrl) return NextResponse.next();

	const target = new URL(landingTarget(landingUrl, parsed.slug, parsed.rest));
	target.search = request.nextUrl.search;
	return NextResponse.rewrite(target);
}

export const config = {
	// Skip app routes and root files; anything else may be a landing slug.
	matcher: [
		"/((?!api/|_next/|studio|projects|favicon.ico|robots.txt|sitemap.xml|llms).+)",
	],
};

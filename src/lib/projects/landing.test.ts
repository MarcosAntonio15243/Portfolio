import { describe, expect, it } from "vitest";
import {
	landingTarget,
	normalizeLandingUrl,
	parseLandingPath,
	pickSuggestions,
} from "./landing";

describe("parseLandingPath", () => {
	it.each([
		["/padstatus", { slug: "padstatus", rest: "" }],
		["/padstatus/style.css", { slug: "padstatus", rest: "style.css" }],
		["/padstatus/fonts/a.woff2", { slug: "padstatus", rest: "fonts/a.woff2" }],
	])("parses %s", (input, expected) => {
		expect(parseLandingPath(input)).toEqual(expected);
	});

	it.each(["/", "/robots.txt", "/Upper", "/-x", "/a_b"])(
		"returns null for %s",
		(input) => {
			expect(parseLandingPath(input)).toBeNull();
		},
	);
});

describe("normalizeLandingUrl", () => {
	it.each([
		["https://padstatus.vercel.app", "https://padstatus.vercel.app"],
		["https://padstatus.vercel.app/", "https://padstatus.vercel.app"],
		[" https://x.vercel.app/sub/ ", "https://x.vercel.app/sub"],
	])("normalizes %s", (input, expected) => {
		expect(normalizeLandingUrl(input)).toBe(expected);
	});

	it.each([null, "", "http://x.vercel.app", "not a url"])(
		"returns null for %j",
		(input) => {
			expect(normalizeLandingUrl(input)).toBeNull();
		},
	);
});

describe("landingTarget", () => {
	const base = "https://padstatus.vercel.app";

	it("maps the bare slug to the landing root", () => {
		expect(landingTarget(base, "padstatus", "")).toBe(`${base}/`);
	});

	it("keeps the slug folder for assets", () => {
		expect(landingTarget(base, "padstatus", "style.css")).toBe(
			`${base}/padstatus/style.css`,
		);
	});
});

describe("pickSuggestions", () => {
	const p = (slug: string, landing = false) => ({
		slug,
		landingUrl: landing ? `https://${slug}.vercel.app` : null,
	});
	const pick = (
		all: ReturnType<typeof p>[],
		featured: ReturnType<typeof p>[],
	) =>
		pickSuggestions(all, featured, "current").map(
			(s) => `${s.project.slug}${s.landing ? "*" : ""}`,
		);
	const featured = ["f1", "f2", "f3", "f4", "f5"].map((s) => p(s));

	it("shows up to 3 featured projects when no project has a landing", () => {
		expect(pick([p("current"), ...featured], featured)).toEqual([
			"f1",
			"f2",
			"f3",
		]);
	});

	it("puts landings first and fills up to 3 with featured projects", () => {
		expect(pick([p("a", true), p("b", true)], featured)).toEqual([
			"a*",
			"b*",
			"f1",
		]);
	});

	it("fills with other projects when there are not enough featured ones", () => {
		expect(
			pick([p("current"), p("f1"), p("x"), p("y")], [p("current"), p("f1")]),
		).toEqual(["f1", "x", "y"]);
	});

	it("caps landings at 3", () => {
		const all = ["a", "b", "c", "d", "e"].map((s) => p(s, true));
		expect(pick(all, featured)).toEqual(["a*", "b*", "c*"]);
	});

	it("never repeats the current project or a landing", () => {
		expect(
			pick([p("current", true), p("a", true)], [p("current"), p("a"), p("f1")]),
		).toEqual(["a*", "f1"]);
	});
});

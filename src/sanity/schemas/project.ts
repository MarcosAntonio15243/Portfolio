import {
	orderRankField,
	orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineArrayMember, defineField, defineType } from "sanity";
import { normalizeRepo } from "@/lib/projects/helpers";

export const project = defineType({
	name: "project",
	title: "Project",
	type: "document",
	fields: [
		defineField({
			name: "title",
			type: "string",
			validation: (r) => r.required(),
		}),
		defineField({
			name: "slug",
			type: "slug",
			options: { source: "title", maxLength: 80 },
			validation: (r) => r.required(),
		}),
		defineField({
			name: "summary",
			type: "text",
			rows: 3,
			description:
				"Short description for cards and the page header. If empty, the GitHub description is used.",
		}),
		defineField({
			name: "technologies",
			type: "array",
			description:
				"The listing card shows the first 3, so put the most relevant first.",
			of: [
				defineArrayMember({
					type: "reference",
					to: [{ type: "technology" }],
				}),
			],
		}),
		defineField({
			name: "cover",
			type: "image",
			options: { hotspot: true },
			description: "Optional. If empty, the GitHub Open Graph image is used.",
		}),
		defineField({ name: "featured", type: "boolean", initialValue: false }),
		defineField({
			name: "landingUrl",
			title: "Landing URL",
			type: "url",
			description:
				'Optional. Deployment of the project landing, e.g. "https://padstatus.vercel.app". It is served at /<slug> on this site.',
			validation: (r) => r.uri({ scheme: ["https"] }),
		}),
		// Drag and drop order, edited from the Projects list in the Studio
		orderRankField({ type: "project" }),
		defineField({
			name: "repositories",
			type: "array",
			description:
				"The first repository is the main one. Array order is the tab order.",
			validation: (r) => r.required().min(1),
			of: [
				defineArrayMember({
					type: "object",
					name: "repositoryRef",
					fields: [
						defineField({
							name: "label",
							type: "string",
							description: 'For example "Front-end" or "Back-end".',
							validation: (r) => r.required(),
						}),
						defineField({
							name: "repo",
							type: "string",
							description: "owner/name or a GitHub URL.",
							validation: (r) =>
								r
									.required()
									.custom((value) =>
										typeof value === "string" && normalizeRepo(value)
											? true
											: "Use owner/name or a github.com URL",
									),
						}),
					],
					preview: { select: { title: "label", subtitle: "repo" } },
				}),
			],
		}),
	],
	orderings: [orderRankOrdering],
	preview: { select: { title: "title", subtitle: "summary", media: "cover" } },
});

import { publicPages, site } from "../config/site";
import { faqs, routes } from "../content/opportunity";

export function seo(
	title: string,
	description: string,
	path: string,
	noindex = false,
) {
	const canonical = site.url ? new URL(path, site.url).href : undefined;
	const image = site.url
		? new URL("/images/revo-share.png", site.url).href
		: undefined;
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{
				name: "robots",
				content:
					site.indexable && !noindex
						? "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"
						: "noindex,nofollow",
			},
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: site.name },
			{ property: "og:locale", content: "en_GB" },
			...(canonical ? [{ property: "og:url", content: canonical }] : []),
			...(image
				? [
						{ property: "og:image", content: image },
						{ property: "og:image:width", content: "1200" },
						{ property: "og:image:height", content: "630" },
						{ property: "og:image:type", content: "image/png" },
						{
							property: "og:image:alt",
							content:
								"REVO Home Save. Extra income? Start here. Explore the UW Partner and Connector opportunities.",
						},
					]
				: []),
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			...(image ? [{ name: "twitter:image", content: image }] : []),
		],
		links: canonical ? [{ rel: "canonical", href: canonical }] : [],
	};
}

export function homeStructuredData() {
	const baseUrl = site.url ?? undefined;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				...(baseUrl ? { "@id": `${baseUrl}/#website`, url: baseUrl } : {}),
				name: site.name,
				description: site.description,
				inLanguage: "en-GB",
			},
			{
				"@type": ["WebPage", "FAQPage"],
				...(baseUrl
					? {
							"@id": `${baseUrl}/#webpage`,
							url: baseUrl,
							isPartOf: { "@id": `${baseUrl}/#website` },
						}
					: {}),
				name: publicPages[0].title,
				description: site.description,
				inLanguage: "en-GB",
				about: routes.map((route) => ({
					"@type": "Thing",
					name: route.title,
					description: route.description,
				})),
				mentions: [
					{
						"@type": "WebSite",
						name: "REVO Utilities",
						url: site.links.revo,
					},
				],
				mainEntity: faqs.map(([question, answer]) => ({
					"@type": "Question",
					name: question,
					acceptedAnswer: {
						"@type": "Answer",
						text: answer,
					},
				})),
			},
		],
	};
}

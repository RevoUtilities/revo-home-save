const configuredUrl = import.meta.env.VITE_SITE_URL?.trim();
function productionOrigin(value: string | undefined) {
	if (!value) return undefined;
	const url = new URL(value);
	if (
		url.protocol !== "https:" ||
		url.pathname !== "/" ||
		url.search ||
		url.hash
	) {
		throw new Error(
			"VITE_SITE_URL must be an HTTPS origin without a path, query or fragment.",
		);
	}
	return url.origin;
}
export const site = {
	contactEmail: "ryan.hughesfrancis@uw.partners",
	name: "REVO Home Save",
	description:
		"Explore the Business Growth Partner and Business Growth Connector routes with REVO Home Save.",
	url: productionOrigin(configuredUrl),
	indexable:
		import.meta.env.VITE_SITE_INDEXABLE === "true" &&
		Boolean(configuredUrl) &&
		(!import.meta.env.VERCEL_ENV ||
			import.meta.env.VERCEL_ENV === "production"),
	links: {
		youtubeEmbed: "https://www.youtube-nocookie.com/embed",
		youtubeWatch: "https://www.youtube.com/watch?v=",
		partnerVideo: "https://earnuw.co.uk/?video=how_you_earn",
		partner: "https://uw.partners/ryan.hughesfrancis/join",
		connector: "https://uw.co.uk/partner/portal/v2/connectors/AE0319",
		social: "https://linktr.ee/REVOHomeSave",
		revo: "https://www.revo-utilities.com/",
		subBroker: "https://www.revo-utilities.com/partners/sub-brokers",
	},
} as const;
export const publicPages = [
	{
		path: "/",
		title: "UW Partner and Connector Opportunities | REVO Home Save",
		description: site.description,
	},
];

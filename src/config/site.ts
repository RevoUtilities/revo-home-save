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
const connectorEmail = "ryan@revo-utilities.com";
const connectorSubject = encodeURIComponent(
	"REVO Home Save – Connector enquiry",
);
const connectorBody = encodeURIComponent(
	"Hi Ryan,\r\n\r\nI saw the Business Growth Connector opportunity on REVO Home Save. I’m interested in introducing people through my network. Could you let me know how it works and how I can get started?\r\n\r\nThanks,",
);

export const site = {
	connectorEmail,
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
		partner: "https://uw.partners/ryan.hughesfrancis/join",
		connector: `mailto:${connectorEmail}?subject=${connectorSubject}&body=${connectorBody}`,
		social: "https://linktr.ee/REVOHomeSave",
		revo: "https://www.revo-utilities.com/",
		subBroker: "https://www.revo-utilities.com/partners/sub-brokers",
	},
} as const;
export const publicPages = [
	{
		path: "/",
		title: "REVO Home Save | Explore your next opportunity",
		description: site.description,
	},
];

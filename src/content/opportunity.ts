export const routes = [
	{
		id: "partner",
		name: "Partner",
		title: "Business Growth Partner",
		description:
			"Build a side business helping households explore ways to save on their bills.",
	},
	{
		id: "connector",
		name: "Connector",
		title: "Business Growth Connector",
		description:
			"Introduce people in your network who would welcome a conversation about their household bills.",
	},
] as const;

export const steps = [
	[
		"Choose how to get involved",
		"Think about whether you’d like to work with households yourself or introduce someone you know.",
	],
	[
		"Review the details",
		"Read the responsibilities, requirements and current terms. If you’re considering the Connector route, you can ask Ryan your questions by email.",
	],
	[
		"Take your first step",
		"Register on Ryan’s UW page to become a Partner, or email him to get started as a Connector.",
	],
] as const;

export const faqs = [
	[
		"Who is this website for?",
		"It is for people exploring extra income, a secondary income or a new business opportunity. Review the current requirements and terms to decide whether an opportunity suits you.",
	],
	[
		"What should I review before joining?",
		"Review the responsibilities, requirements and current terms for the route that interests you. Take time to understand the opportunity before deciding.",
	],
	[
		"Where do I register?",
		"Partner registration takes place on UW’s website. Use the Partner route link to review the information and continue there.",
	],
	[
		"Will I submit my details on this website?",
		"Partner registration takes place on UW’s website. For a Connector enquiry, the email button opens a draft in your own mail app for you to review and send.",
	],
	[
		"Can I explore a business utilities partnership instead?",
		"Yes. Visit REVO Utilities’ separate sub-broker partnerships page using the link on this website.",
	],
] as const;

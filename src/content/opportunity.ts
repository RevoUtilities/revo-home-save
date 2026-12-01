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
		"Follow the link for your chosen route to get started on Ryan’s UW page.",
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
		"What support does REVO provide?",
		"You’ll have ongoing support throughout your business journey. This includes access to training, monthly invitations to regional events and exclusive access to national events.",
	],
	[
		"Where do I register?",
		"Use the Partner or Connector button to continue to the relevant page on UW’s website.",
	],
	[
		"Will I submit my details on this website?",
		"You enter your registration details on UW’s website. If you have a question, you can email Ryan directly.",
	],
	[
		"Can I explore a business utilities partnership instead?",
		"Yes. Visit REVO Utilities’ separate sub-broker partnerships page using the link on this website.",
	],
] as const;

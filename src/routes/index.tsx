import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "../components/opportunity/faq";
import { Hero } from "../components/opportunity/hero";
import {
	CommercialLink,
	HowItWorks,
} from "../components/opportunity/how-it-works";
import { RouteOptions } from "../components/opportunity/route-options";
import { VideoStories } from "../components/opportunity/video-stories";
import { publicPages, site } from "../config/site";
import { homeStructuredData, seo } from "../lib/seo";

export const Route = createFileRoute("/")({
	head: () => {
		const baseSeo = seo(publicPages[0].title, site.description, "/");
		return {
			...baseSeo,
			scripts: [
				{
					type: "application/ld+json",
					children: JSON.stringify(homeStructuredData()),
				},
			],
		};
	},
	component: Home,
});
function Home() {
	return (
		<>
			<Hero />
			<RouteOptions />
			<HowItWorks />
			<VideoStories />
			<CommercialLink />
			<Faq />
		</>
	);
}

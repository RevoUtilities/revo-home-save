import { createFileRoute } from "@tanstack/react-router";
import { site } from "../config/site";
import { seo } from "../lib/seo";
export const Route = createFileRoute("/accessibility")({
	head: () =>
		seo(
			"Accessibility | REVO Home Save",
			"Accessibility information for REVO Home Save.",
			"/accessibility",
			true,
		),
	component: () => (
		<section className="editorial">
			<h1>Accessibility</h1>
			<p>
				You can explore the opportunities and contact Ryan using a keyboard, a
				screen reader or a touch screen.
			</p>
			<h2>Finding your way around</h2>
			<p>
				Press Tab at the top of the page to reach “Skip to content”. Use Tab to
				move between links and questions. Press Enter or Space on an FAQ to open
				or close its answer. On smaller screens, press Escape to close the
				navigation menu.
			</p>
			<p>
				The layout adjusts when you zoom in. If your device is set to reduce
				motion, the site respects that preference.
			</p>
			<h2>Get help or report a problem</h2>
			<p>
				Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> if
				a page is difficult to use or you need the information in another
				format. Tell Ryan which page or step you were on and what you were
				trying to do.
			</p>
		</section>
	),
});

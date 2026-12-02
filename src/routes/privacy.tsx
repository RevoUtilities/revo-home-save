import { createFileRoute } from "@tanstack/react-router";
import { site } from "../config/site";
import { seo } from "../lib/seo";
export const Route = createFileRoute("/privacy")({
	head: () =>
		seo(
			"Privacy | REVO Home Save",
			"Privacy information for REVO Home Save.",
			"/privacy",
			true,
		),
	component: () => (
		<section className="editorial">
			<h1>Privacy</h1>
			<p>
				REVO Home Save introduces the UW Partner and Connector opportunities.
				For questions about how your information is used on this site, contact
				Ryan Hughes-Francis at{" "}
				<a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
			</p>
			<h2>When you visit</h2>
			<p>
				Vercel hosts this website. To deliver pages and protect the service,
				hosting systems process technical information such as your IP address,
				the page requested and the time of the request. The site has no
				registration form or advertising trackers.
			</p>
			<h2>When you email Ryan</h2>
			<p>
				Your email app opens when you use an email link. If you send a message,
				Ryan receives your email address and whatever details you choose to
				share. He uses them to respond to your enquiry and follow up on the
				opportunity you asked about.
			</p>
			<h2>Watching videos</h2>
			<p>
				Video previews are hosted on this site. When you press play or select a
				story, the YouTube player loads and your browser connects to YouTube to
				stream the video.
			</p>
			<h2>When you leave this site</h2>
			<p>
				Both joining buttons take you to UW. You give your registration details
				directly to UW under its privacy notice. The video and social links also
				open external services with their own privacy information.
			</p>
			<h2>Your information</h2>
			<p>
				You can email Ryan to ask about information held about you, request a
				copy or correction, or ask for deletion. You can also{" "}
				<a href="https://ico.org.uk/make-a-complaint/">
					raise a concern with the Information Commissioner’s Office
				</a>
				.
			</p>
		</section>
	),
});

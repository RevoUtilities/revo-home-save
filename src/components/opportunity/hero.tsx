import { ArrowRight, ArrowUpRight, Info, Mail } from "lucide-react";
import { site } from "../../config/site";

export function Hero() {
	return (
		<section
			className="hero section"
			id="opportunity"
			tabIndex={-1}
			aria-labelledby="hero-title"
		>
			<div className="hero-main">
				<h1 id="hero-title">
					Extra income?
					<br />
					<span>Start here.</span>
				</h1>
				<p className="hero-description">
					Explore two ways to get involved with REVO Home Save, from building a
					side business to making introductions through your network.
				</p>
				<div className="hero-actions">
					<a className="button lime" href={site.links.partner}>
						Join as a Partner <ArrowUpRight size={18} aria-hidden="true" />
					</a>
					<a className="button" href={site.links.connector}>
						Email Ryan about connecting <Mail size={18} aria-hidden="true" />
					</a>
				</div>
				<a className="text-link hero-compare" href="#compare-routes">
					Compare the two routes <ArrowRight size={18} aria-hidden="true" />
				</a>
				<p className="fine inline-note">
					<Info size={17} aria-hidden="true" />
					Earnings vary and are not guaranteed.
				</p>
			</div>
			<div className="hero-image">
				<img
					src="/images/bg-uk-street.jpg"
					alt=""
					width={1200}
					height={1800}
					fetchPriority="high"
				/>
			</div>
		</section>
	);
}

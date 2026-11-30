import { ArrowDown, ArrowRight, Info } from "lucide-react";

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
					<a className="button lime" href="#route-partner">
						Explore Partner <ArrowDown size={18} aria-hidden="true" />
					</a>
					<a className="button" href="#route-connector">
						Explore Connector <ArrowDown size={18} aria-hidden="true" />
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

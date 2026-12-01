import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site } from "../../config/site";
import { steps } from "../../content/opportunity";

export function HowItWorks() {
	return (
		<section
			id="how-it-works"
			tabIndex={-1}
			className="section process-panel"
			aria-labelledby="steps-title"
		>
			<h2 id="steps-title">How it works</h2>
			<ol className="process-list">
				{steps.map(([title, body], index) => (
					<li key={title}>
						<span className="process-number" aria-hidden="true">
							{String(index + 1).padStart(2, "0")}
						</span>
						<div>
							<h3>{title}</h3>
							<p>{body}</p>
						</div>
					</li>
				))}
			</ol>
			<div className="registration-note">
				<MessageCircle size={21} aria-hidden="true" />
				<div>
					<h3>Support after you join</h3>
					<p>
						Once you’ve registered with UW, REVO will support you throughout
						your business journey.{" "}
						<a className="underline" href="#routes">
							Your options
						</a>
					</p>
				</div>
			</div>
		</section>
	);
}

export function CommercialLink() {
	return (
		<section
			className="section commercial-feature"
			aria-labelledby="commercial-title"
		>
			<div className="commercial-image">
				<img
					src="/images/bg-commercial.jpg"
					width={1200}
					height={1600}
					alt=""
					loading="lazy"
				/>
			</div>
			<div className="commercial-copy">
				<p className="eyebrow">REVO UTILITIES</p>
				<h2 id="commercial-title">Working with businesses?</h2>
				<p>
					REVO Utilities helps UK businesses with energy, water and telecoms. If
					you advise businesses on their bills, explore the separate sub-broker
					partnership.
				</p>
				<div className="commercial-links">
					<a className="text-link" href={site.links.subBroker}>
						Explore sub-broker partnerships{" "}
						<ArrowUpRight size={19} aria-hidden="true" />
					</a>
					<a className="text-link" href={site.links.revo}>
						Visit REVO Utilities <ArrowUpRight size={17} aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
}

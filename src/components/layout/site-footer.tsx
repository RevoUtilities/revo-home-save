import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "../../config/site";
import { Brand } from "./brand";

export function SiteFooter() {
	const isHome = useLocation({
		select: (location) => location.pathname === "/",
	});
	return (
		<footer id="site-footer" className="site-footer">
			<div className="footer-inner">
				{isHome && (
					<section className="footer-poster" aria-labelledby="footer-title">
						<h2 id="footer-title">
							Your next <span>move.</span>
						</h2>
						<div className="footer-action">
							<a className="button" href="#compare-routes">
								Compare Partner and Connector{" "}
								<ArrowUp size={18} aria-hidden="true" />
							</a>
							<p>
								Earnings vary and are not guaranteed. Review the current
								opportunity terms before joining.
							</p>
						</div>
						<div className="footer-photo">
							<img
								src="/images/bg-london-houses.jpg"
								width={1200}
								height={1600}
								alt=""
								loading="lazy"
							/>
						</div>
					</section>
				)}
				<div className="footer-directory">
					<div className="footer-identity">
						<Link to="/" className="brand" aria-label="REVO Home Save home">
							<Brand />
						</Link>
						<a className="footer-social" href={site.links.social}>
							Follow REVO on social{" "}
							<ArrowUpRight size={15} aria-hidden="true" />
						</a>
					</div>
					<nav aria-labelledby="footer-explore">
						<h2 id="footer-explore">Explore</h2>
						<a href="/#opportunity">The opportunity</a>
						<a href="/#routes">Choose your route</a>
						<a href="/#how-it-works">How it works</a>
						<a href="/#faqs">FAQs</a>
					</nav>
					<nav aria-labelledby="footer-business">
						<h2 id="footer-business">For businesses</h2>
						<a href={site.links.revo}>
							REVO Utilities <ArrowUpRight size={15} aria-hidden="true" />
						</a>
						<a href={site.links.subBroker}>
							Sub-broker partnerships{" "}
							<ArrowUpRight size={15} aria-hidden="true" />
						</a>
					</nav>
				</div>
				<div className="footer-colophon">
					<p>
						© {new Date().getFullYear()} {site.name}. All rights reserved.
					</p>
					<nav aria-label="Site information">
						<Link to="/privacy">Privacy</Link>
						<Link to="/accessibility">Accessibility</Link>
					</nav>
					<a className="footer-top-link" href="#main-content">
						Back to top <ArrowUp size={16} aria-hidden="true" />
					</a>
				</div>
			</div>
		</footer>
	);
}

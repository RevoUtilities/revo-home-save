import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../../config/site";
import { routes } from "../../content/opportunity";

export function RouteOptions() {
	return (
		<section
			id="routes"
			tabIndex={-1}
			className="section"
			aria-labelledby="routes-title"
		>
			<h2 id="routes-title" className="spread-heading">
				Choose your route
			</h2>
			<div className="route-spread">
				{routes.map((route) => {
					const isPartner = route.id === "partner";
					return (
						<article
							key={route.id}
							id={`route-${route.id}`}
							tabIndex={-1}
							className="route-page"
						>
							<div className="route-masthead">
								<h3>
									<span>Business Growth </span>
									{route.name}
								</h3>
								<span
									className={`route-mark mark-${route.id}`}
									aria-hidden="true"
								/>
							</div>
							<p className="route-description">{route.description}</p>
							{isPartner && (
								<a
									className="text-link mb-5 self-start"
									href="#meet-the-partners"
								>
									Watch how you earn as a UW Partner{" "}
									<ArrowDown size={16} aria-hidden="true" />
								</a>
							)}
							<div className="route-action">
								<a className="button" href={site.links[route.id]}>
									{isPartner ? "Join as a Partner" : "Join as a Connector"}
									<ArrowUpRight size={18} aria-hidden="true" />
								</a>
								<p>
									{isPartner ? (
										"Registration on UW’s website"
									) : (
										<a
											className="underline"
											href={`mailto:${site.contactEmail}`}
										>
											{site.contactEmail}
										</a>
									)}
								</p>
							</div>
						</article>
					);
				})}
			</div>
			<section
				id="compare-routes"
				tabIndex={-1}
				className="route-comparison"
				aria-labelledby="comparison-title"
			>
				<h3 id="comparison-title">At a glance</h3>
				<table aria-labelledby="comparison-title">
					<thead>
						<tr>
							<th scope="col">The route</th>
							<th scope="col">Your focus</th>
							<th scope="col">First step</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Partner</th>
							<td>Work with households</td>
							<td>
								<a href={site.links.partner}>
									Join with UW <ArrowUpRight size={15} aria-hidden="true" />
								</a>
							</td>
						</tr>
						<tr>
							<th scope="row">Connector</th>
							<td>Introduce people</td>
							<td>
								<a href={site.links.connector}>
									Join with UW <ArrowUpRight size={15} aria-hidden="true" />
								</a>
							</td>
						</tr>
					</tbody>
				</table>
			</section>
		</section>
	);
}

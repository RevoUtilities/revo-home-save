import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "../../config/site";
import { Brand } from "./brand";

const routeOptionsHref = "/#routes";

const navigation = [
	["The opportunity", "opportunity"],
	["Choose your route", "routes"],
	["How it works", "how-it-works"],
	["FAQs", "faqs"],
] as const;

let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay() {
	if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
	if (
		typeof window === "undefined" ||
		!window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
		!document.body
	) {
		return false;
	}
	const probe = document.createElement("div");
	probe.style.cssText =
		"transition: display 1s allow-discrete !important; display: block;";
	document.body.appendChild(probe);
	getComputedStyle(probe).display;
	probe.style.display = "none";
	supportsDisplayTransition = getComputedStyle(probe).display === "block";
	probe.remove();
	return supportsDisplayTransition;
}

function supportsTopLayerExit() {
	return (
		typeof window !== "undefined" &&
		Boolean(window.CSS?.supports?.("overlay", "auto")) &&
		canTransitionDisplay()
	);
}

export function SiteHeader() {
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const progressRef = useRef<HTMLDivElement>(null);
	const navRef = useRef<HTMLElement>(null);

	function openMenu() {
		const dialog = dialogRef.current;
		if (!dialog || dialog.open) return;
		dialog.removeAttribute("data-closing");
		dialog.showModal();
		setOpen(true);
	}

	async function closeMenu() {
		const dialog = dialogRef.current;
		if (!dialog || !dialog.open) {
			setOpen(false);
			return;
		}
		if (!supportsTopLayerExit()) {
			dialog.setAttribute("data-closing", "");
			const animations = dialog.getAnimations({ subtree: true });
			if (animations.length > 0) {
				await Promise.race([
					Promise.allSettled(animations.map((a) => a.finished)),
					new Promise((r) => setTimeout(r, 400)),
				]);
			}
			if (!dialog.hasAttribute("data-closing")) return;
			dialog.removeAttribute("data-closing");
		}
		dialog.close();
		setOpen(false);
	}

	useEffect(() => {
		if (typeof window === "undefined" || typeof CSS === "undefined") return;

		const cleanups: Array<() => void> = [];

		// Close modal menu if viewport crosses desktop breakpoint (>1100px)
		const mq = window.matchMedia("(min-width: 1101px)");
		const handleBreakpoint = (e: MediaQueryListEvent) => {
			if (e.matches && dialogRef.current?.open) {
				dialogRef.current.close();
				setOpen(false);
			}
		};
		mq.addEventListener("change", handleBreakpoint);
		cleanups.push(() => mq.removeEventListener("change", handleBreakpoint));

		// 1. Scroll progress bar fallback for browsers without animation-timeline: scroll()
		if (
			!CSS.supports("animation-timeline", "scroll()") &&
			window.matchMedia("(prefers-reduced-motion: no-preference)").matches
		) {
			const updateProgress = () => {
				const progress = progressRef.current;
				if (!progress) return;
				const scrollable =
					document.documentElement.scrollHeight - window.innerHeight;
				const ratio =
					scrollable > 0
						? Math.min(1, Math.max(0, window.scrollY / scrollable))
						: 0;
				progress.style.transform = `scaleX(${ratio})`;
			};
			updateProgress();
			window.addEventListener("scroll", updateProgress, { passive: true });
			cleanups.push(() => window.removeEventListener("scroll", updateProgress));
		}

		// 2. Scrollspy: sync aria-current with native CSS :target-current or fallback to IntersectionObserver
		const navEl = navRef.current;
		if (navEl) {
			const navLinks = Array.from(
				navEl.querySelectorAll<HTMLAnchorElement>("a[data-section-link]"),
			);
			const supportsScrollTargetGroup =
				CSS.supports("scroll-target-group: auto") &&
				CSS.supports("selector(:target-current)");

			if (supportsScrollTargetGroup) {
				const styleEl = document.createElement("style");
				styleEl.textContent = `.nav-section-links a:target-current { background: var(--pale); border-color: var(--ink); font-weight: 700; box-shadow: 2px 2px 0 var(--ink); text-decoration: none; }`;
				document.head.appendChild(styleEl);
				cleanups.push(() => styleEl.remove());

				const syncAriaCurrent = () => {
					const currentLink = navEl.querySelector("a:target-current");
					for (const link of navLinks) {
						if (link === currentLink) {
							link.setAttribute("aria-current", "true");
						} else {
							link.removeAttribute("aria-current");
						}
					}
				};
				syncAriaCurrent();
				document.addEventListener("scrollend", syncAriaCurrent, {
					passive: true,
				});
				cleanups.push(() =>
					document.removeEventListener("scrollend", syncAriaCurrent),
				);
			} else if ("IntersectionObserver" in window) {
				const sections = navigation
					.map(([, id]) => document.getElementById(id))
					.filter((el): el is HTMLElement => el !== null);

				const observer = new IntersectionObserver(
					(entries) => {
						for (const entry of entries) {
							if (entry.isIntersecting) {
								const activeId = entry.target.getAttribute("id");
								for (const link of navLinks) {
									const isActive =
										link.getAttribute("data-section-link") === activeId;
									link.classList.toggle("target-current", isActive);
									if (isActive) {
										link.setAttribute("aria-current", "true");
									} else {
										link.removeAttribute("aria-current");
									}
								}
							}
						}
					},
					{ rootMargin: "-35% 0px -55% 0px", threshold: 0 },
				);

				for (const section of sections) {
					observer.observe(section);
				}
				cleanups.push(() => observer.disconnect());
			}
		}

		// 3. View-timeline reveal fallback for browsers without native animation-timeline: view()
		if (
			!CSS.supports(
				"(animation-timeline: view()) and (animation-range: entry)",
			) &&
			window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
			"IntersectionObserver" in window
		) {
			const revealTargets =
				document.querySelectorAll<HTMLElement>(".scroll-reveal");
			const revealObserver = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) {
							entry.target.classList.add("is-revealed");
							revealObserver.unobserve(entry.target);
						}
					}
				},
				{ rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
			);
			for (const el of revealTargets) {
				el.classList.add("reveal-pending");
				revealObserver.observe(el);
			}
			cleanups.push(() => revealObserver.disconnect());
		}

		return () => {
			for (const fn of cleanups) fn();
		};
	}, []);

	return (
		<header className="site-header">
			<div ref={progressRef} className="scroll-progress" aria-hidden="true" />
			<div className="header-inner">
				<Link
					to="/"
					className="brand"
					onClick={() => {
						if (open) closeMenu();
					}}
					aria-label="REVO Home Save home"
				>
					<Brand />
				</Link>
				<nav ref={navRef} aria-label="Main navigation" className="desktop-nav">
					<div className="nav-section-links">
						{navigation.map(([label, id]) => (
							<a key={id} href={`/#${id}`} data-section-link={id}>
								{label}
							</a>
						))}
					</div>
					<a className="nav-external" href={site.links.revo} rel="noopener">
						REVO Utilities <ArrowUpRight size={15} aria-hidden="true" />
					</a>
				</nav>
				<a className="button lime header-cta" href={routeOptionsHref}>
					Choose your route
				</a>
				<button
					ref={toggle}
					type="button"
					className="menu-toggle"
					aria-expanded={open}
					aria-controls="mobile-navigation"
					aria-label={open ? "Close navigation" : "Open navigation"}
					onClick={() => (open ? closeMenu() : openMenu())}
				>
					{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
				</button>
			</div>

			<dialog
				ref={dialogRef}
				id="mobile-navigation"
				className="mobile-menu-dialog"
				aria-label="Mobile navigation"
				onCancel={(event) => {
					if (event.cancelable) {
						event.preventDefault();
						closeMenu();
					} else {
						setOpen(false);
					}
				}}
				onClose={() => setOpen(false)}
			>
				<div className="mobile-menu-sheet">
					<div className="mobile-menu-header">
						<Link
							to="/"
							className="brand"
							onClick={closeMenu}
							aria-label="REVO Home Save home"
						>
							<Brand />
						</Link>
						<button
							type="button"
							className="menu-toggle"
							aria-label="Close navigation"
							onClick={closeMenu}
						>
							<X aria-hidden="true" />
						</button>
					</div>

					<nav aria-label="Mobile navigation" className="mobile-menu-body">
						<p className="eyebrow">NAVIGATION</p>
						<div className="mobile-menu-links">
							{navigation.map(([label, id], index) => (
								<a
									key={id}
									href={`/#${id}`}
									className="mobile-nav-item"
									onClick={() => dialogRef.current?.close()}
								>
									<span className="mobile-nav-num">0{index + 1}</span>
									<span className="mobile-nav-label">{label}</span>
									<ArrowRight size={18} aria-hidden="true" />
								</a>
							))}
						</div>
						<a
							className="button lime full mobile-menu-cta"
							href={routeOptionsHref}
							onClick={() => dialogRef.current?.close()}
						>
							Choose your route <ArrowRight size={18} aria-hidden="true" />
						</a>
					</nav>

					<div className="mobile-menu-footer">
						<p className="mobile-partner-note">
							In partnership with{" "}
							<a href={site.links.revo} rel="noopener">
								Revo Utilities <ArrowUpRight size={15} aria-hidden="true" />
							</a>
						</p>
					</div>
				</div>
			</dialog>
		</header>
	);
}

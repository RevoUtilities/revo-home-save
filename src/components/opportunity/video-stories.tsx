import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { site } from "../../config/site";

const partnerStories = [
	{ id: "QFW_QRQEFNE", title: "Meet UW Partners in the service industry" },
	{ id: "TDiuwsJj7ns", title: "How UW changed life for young Partners" },
	{ id: "1ejgzwh0lKc", title: "Young people getting ahead" },
];
const savingsStories = [
	{ id: "xQk1kHY6v2g", title: "Sarah’s journey to free energy" },
	{ id: "DmKVq9o-F2k", title: "Meet Cat Deeley: Chancellor of her own home" },
];

function StoryPlayer({
	household = false,
	playing,
	onPlay,
}: {
	household?: boolean;
	playing: string | null;
	onPlay: (id: string | null) => void;
}) {
	const stories = household ? savingsStories : partnerStories;
	const [selected, setSelected] = useState(stories[0]);
	const active = playing === selected.id;
	const heading = household ? "household-savings" : "meet-the-partners";
	return (
		<section
			id={heading}
			className={`section stories ${household ? "household-stories" : ""}`}
			aria-labelledby={`${heading}-title`}
		>
			<h2 className="spread-heading" id={`${heading}-title`}>
				{household ? "Household savings" : "Meet the Partners"}
			</h2>
			<div className="stories-layout">
				<div className="story-screen">
					{active ? (
						<iframe
							src={`${site.links.youtubeEmbed}/${selected.id}?autoplay=1&playsinline=1`}
							title={selected.title}
							allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
						/>
					) : (
						<button
							type="button"
							className="story-poster"
							onClick={() => onPlay(selected.id)}
							aria-label={`Play ${selected.title}`}
						>
							<img
								src={`/images/stories/${selected.id}.jpg`}
								alt=""
								loading="lazy"
								width="640"
								height="360"
							/>
							<span className="poster-play">
								<Play fill="currentColor" aria-hidden="true" />
							</span>
						</button>
					)}
				</div>
				<div className="story-choices">
					{stories.map((story) => (
						<button
							type="button"
							key={story.id}
							aria-pressed={selected.id === story.id}
							onClick={() => {
								setSelected(story);
								onPlay(story.id);
							}}
						>
							<span className="choice-play">
								<Play size={15} fill="currentColor" aria-hidden="true" />
							</span>
							{story.title}
						</button>
					))}
					<a
						className="story-external"
						href={`${site.links.youtubeWatch}${selected.id}`}
						aria-label={`Watch ${selected.title} on YouTube`}
					>
						Watch on YouTube <ArrowUpRight size={15} aria-hidden="true" />
					</a>
				</div>
			</div>
		</section>
	);
}

export function VideoStories() {
	const [playing, setPlaying] = useState<string | null>(null);
	return (
		<>
			<StoryPlayer playing={playing} onPlay={setPlaying} />
			<StoryPlayer household playing={playing} onPlay={setPlaying} />
		</>
	);
}

import { Link } from "react-router-dom";
import "./NewsEvents.css";

import newsImageOne from "../../../assets/images/0I0A2365.jpg";
import newsImageTwo from "../../../assets/images/0I0A2982.jpg";
import newsImageThree from "../../../assets/images/0I0A7834.jpg";

const newsItems = [
	{
		id: 1,
		image: newsImageOne,
		title: "3-step glow routine: cleanse, hydrate, protect—keep it consistent for best results.",
		tags: ["Routine", "Skincare"],
		author: "GlamCare Team",
		link: "/news/glow-routine",
	},
	{
		id: 2,
		image: newsImageTwo,
		title: "Before your appointment: prep your skin gently—avoid harsh actives 24–48 hours prior.",
		tags: ["Aftercare", "Safety"],
		author: "Founder",
		link: "/news/appointment-preparation",
	},
	{
		id: 3,
		image: newsImageThree,
		title: "Trade buyers: stock the essentials that move—SPF, cleanser, moisturizer, and trusted formulas.",
		tags: ["Wholesale", "Inventory"],
		author: "Trade Desk",
		link: "/news/trade-buyers-guide",
	},
];

export default function NewsEvents() {
	return (
		<section
			className="
				news-events
				px-5 py-16
				md:px-8 md:py-20
				lg:px-6 lg:py-24
			"
		>
			<div className="news-events-container">
				<div className="news-events-heading">
					<h2>News &amp; Events</h2>

					<p>Short posts with practical guidance.</p>
				</div>

				<div
					className="
						news-events-grid
						grid grid-cols-1
						md:grid-cols-2
						lg:grid-cols-3
					"
				>
					{newsItems.map((item) => (
						<article className="news-card" key={item.id}>
							<Link to={item.link} className="news-card-image-wrap">
								<img src={item.image} alt={item.title} className="news-card-image" />

								<div className="news-card-image-indicator">
									<span />
									<span className="active" />
									<span />
								</div>
							</Link>

							<div className="news-card-body">
								<Link to={item.link} className="news-card-title">
									{item.title}
								</Link>

								<div className="news-card-tags">
									{item.tags.map((tag) => (
										<span key={tag}>{tag}</span>
									))}
								</div>

								<div className="news-card-author">
									<span className="news-card-avatar" />
									<span>{item.author}</span>
								</div>
							</div>
						</article>
					))}
				</div>

				<div className="news-events-pagination">
					<button type="button" className="news-events-dot active" aria-label="News slide 1" />

					<button type="button" className="news-events-dot" aria-label="News slide 2" />

					<button type="button" className="news-events-dot" aria-label="News slide 3" />
				</div>
			</div>
		</section>
	);
}

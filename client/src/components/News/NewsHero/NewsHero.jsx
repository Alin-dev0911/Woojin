import "./NewsHero.css";
import imgBlog from "../../../assets/images/blog.webp";

export default function NewsHero() {
	return (
		<section className="news-hero">
			<img src={imgBlog} alt="WooJin Global News" className="news-hero__image" />

			<div className="news-hero__overlay" />

			<div className="container news-hero__container">
				<div className="news-hero__content">
					<span className="news-hero__eyebrow">WOOJIN INSIGHTS</span>

					<h1>
						News & Global
						<br />
						Market Insights
					</h1>

					<p>
						Explore the latest updates, market trends, business insights, and global opportunities from
						WooJin Global.
					</p>
				</div>
			</div>
		</section>
	);
}

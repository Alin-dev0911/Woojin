import "./NewsHero.css";
import imgBlog from "../../../assets/images/blog.webp";

export default function NewsHero() {
	return (
		<section className="news-hero">
			<img src={imgBlog} alt="WooJin Global News" className="news-hero__image" />

			<div className="news-hero__overlay" />

			<div
				className="
					news-hero__container
					w-full
					px-4
					sm:px-5
					md:px-6
					lg:px-8
				"
			>
				<div className="news-hero__content">
					<span className="news-hero__eyebrow">WOOJIN INSIGHTS</span>

					<h1
						className="
							text-[36px]
							sm:text-[42px]
							md:text-[50px]
							lg:text-[58px]
							xl:text-[64px]
						"
					>
						News &amp; Global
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

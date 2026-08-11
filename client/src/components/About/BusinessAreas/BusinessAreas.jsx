import { Link } from "react-router-dom";
import img1 from "../../../assets/images/about/DSC06078.jpg";
import img2 from "../../../assets/images/about/DSC06078.jpg";
import img3 from "../../../assets/images/about/DSC06078.jpg";
import "./BusinessAreas.css";

const businessAreas = [
	{
		number: "01",
		title: "Beauty Solutions",
		description:
			"We support beauty brands through OEM/ODM development, product sourcing, distribution, and market expansion.",
		image: img1,
		link: "/beauty",
	},
	{
		number: "02",
		title: "Medical & Service",
		description:
			"We connect trusted healthcare products and professional services with international partners and customers.",
		image: img2,
		link: "/medical-service",
	},
	{
		number: "03",
		title: "Trade & Global Market",
		description:
			"We provide strategic trade, localization, distribution, and market-entry solutions between Korea and global markets.",
		image: img3,
		link: "/trade",
	},
];

export default function BusinessAreas() {
	return (
		<section className="business-areas">
			<div className="business-areas__container">
				<div className="business-areas__heading">
					<div>
						<p className="business-areas__eyebrow">OUR BUSINESS</p>

						<h2 className="business-areas__title">
							WHAT WE <span>DO</span>
						</h2>
					</div>

					<p className="business-areas__intro">
						From beauty and healthcare to international trade, WOOJIN GLOBAL provides practical solutions
						that help brands enter new markets, operate effectively, and grow sustainably.
					</p>
				</div>

				<div className="business-areas__grid">
					{businessAreas.map((item) => (
						<article className="business-card" key={item.number}>
							<div className="business-card__image">
								<img src={item.image} alt={item.title} />

								<div className="business-card__overlay"></div>

								<span className="business-card__number">{item.number}</span>
							</div>

							<div className="business-card__content">
								<h3>{item.title}</h3>

								<p>{item.description}</p>

								<Link to={item.link} className="business-card__link">
									<span>Explore More</span>
									<span aria-hidden="true">↗</span>
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

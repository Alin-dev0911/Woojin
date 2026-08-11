import { Link } from "react-router-dom";
import "./BeautySolutions.css";

import beautyThumb from "../../../assets/images/beauty-thumb.png";
import beautyOem from "../../../assets/images/DSC04012-편집.jpg";
import beautyPrivateLabel from "../../../assets/images/DSC04796.jpg";
import beautyDistribution from "../../../assets/images/DSC08914.jpg";

const beautyServices = [
	{
		id: 1,
		label: "OEM / ODM",
		image: beautyOem,
		eyebrow: "Product Manufacturing",
		title: "Custom cosmetic production",
		description: "Develop formulas, packaging and production workflows tailored to your target market.",
	},
	{
		id: 2,
		label: "Private Label",
		image: beautyPrivateLabel,
		eyebrow: "Brand Development",
		title: "From concept to packaging",
		description: "Build a complete K-beauty brand with product strategy, identity and market-ready packaging.",
	},
	{
		id: 3,
		label: "Global Distribution",
		image: beautyDistribution,
		eyebrow: "Market Expansion",
		title: "Launch and scale globally",
		description: "Expand your products through WooJin’s international trade and distribution network.",
	},
];

export default function BeautySolutions() {
	return (
		<section className="beauty-solutions">
			<div className="beauty-solutions__container">
				<div className="beauty-solutions__header">
					<div className="beauty-solutions__intro-image">
						<img src={beautyThumb} alt="WooJin beauty products" />
					</div>

					<div className="beauty-solutions__intro-content">
						<span className="beauty-solutions__label">WooJin Beauty Division</span>

						<h2 className="beauty-solutions__title">Beauty Business Solutions</h2>

						<p className="beauty-solutions__description">
							End-to-end K-beauty business solutions from concept development to global distribution.
						</p>

						<div className="beauty-solutions__actions flex-col sm:flex-row">
							<Link to="/contact" className="beauty-solutions__button beauty-solutions__button--outline">
								Start Your Brand
							</Link>

							<Link to="/contact" className="beauty-solutions__button beauty-solutions__button--gold">
								Consult Our Experts
							</Link>
						</div>
					</div>
				</div>

				<div className="beauty-solutions__grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
					{beautyServices.map((service) => (
						<article className="beauty-solutions__card" key={service.id}>
							<div className="beauty-solutions__card-image">
								<span className="beauty-solutions__card-label">{service.label}</span>

								<img src={service.image} alt={service.title} />
							</div>

							<div className="beauty-solutions__card-content">
								<span className="beauty-solutions__card-eyebrow">{service.eyebrow}</span>

								<h3>{service.title}</h3>

								<p>{service.description}</p>

								<Link to="/beauty" className="beauty-solutions__card-link">
									Learn More
									<span aria-hidden="true">→</span>
								</Link>
							</div>
						</article>
					))}
				</div>

				<div className="beauty-solutions__pagination">
					<button
						type="button"
						className="beauty-solutions__pagination-dot beauty-solutions__pagination-dot--active"
						aria-label="Slide 1"
					/>
					<button type="button" className="beauty-solutions__pagination-dot" aria-label="Slide 2" />
					<button type="button" className="beauty-solutions__pagination-dot" aria-label="Slide 3" />
				</div>
			</div>
		</section>
	);
}

import "./WhyWoojin.css";

import whyWoojinImage from "../../../assets/images/why-woojin-lab.png";

const strengths = [
	{
		number: "01.",
		title: "Korean Network",
		description: "Strong industry connections across Korea’s beauty, medical and trade sectors.",
	},
	{
		number: "02.",
		title: "End to End Execution",
		description: "From concept development to production, branding and global distribution.",
	},
	{
		number: "03.",
		title: "Premium Positioning",
		description: "Elevating brands with high-end identity, strategy and storytelling.",
	},
];

export default function WhyWoojin() {
	return (
		<section className="why-woojin">
			<div className="why-woojin-container">
				<div
					className="
						why-woojin-top
						grid grid-cols-1
						lg:grid-cols-[0.9fr_1.1fr]
					"
				>
					<div className="why-woojin-content">
						<p className="why-woojin-eyebrow">Why Woojin</p>

						<h2 className="why-woojin-title">
							<span>Korean</span> Science.
							<br />
							Global <span>Standards.</span>
						</h2>

						<p className="why-woojin-description">
							We partner with leading Korean laboratories and manufacturers to develop innovative,
							high-quality products that meet international market standards.
						</p>
					</div>

					<div className="why-woojin-image-wrap">
						<div className="why-woojin-image-blur" />

						<img src={whyWoojinImage} alt="Woojin Korean laboratory" className="why-woojin-image" />
					</div>
				</div>
			</div>

			<div className="why-woojin-strengths">
				<div
					className="
						why-woojin-strengths-container
						grid grid-cols-1
						md:grid-cols-3
					"
				>
					{strengths.map((item) => (
						<article className="why-strength-card" key={item.number}>
							<span className="why-strength-number">{item.number}</span>

							<h3>{item.title}</h3>

							<p>{item.description}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

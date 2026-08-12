import { BadgeCheck, FlaskConical, HeartHandshake, Globe2 } from "lucide-react";

import "./BeautyCommitment.css";

const commitments = [
	{
		icon: BadgeCheck,
		title: "Premium Quality",
		description: "We source only high-quality ingredients and products from verified partners.",
	},
	{
		icon: FlaskConical,
		title: "Safe & Effective",
		description: "All products undergo strict quality control to ensure safety and effectiveness.",
	},
	{
		icon: HeartHandshake,
		title: "Skin-friendly",
		description: "Formulated with safe ingredients suitable for various skin types.",
	},
	{
		icon: Globe2,
		title: "Global Standards",
		description: "Our products comply with international regulations and industry standards.",
	},
];

export default function BeautyCommitment() {
	return (
		<section className="beauty-commitment">
			<div
				className="
					beauty-commitment__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div className="beauty-commitment__heading">
					<span className="beauty-commitment__eyebrow">OUR COMMITMENT</span>

					<h2
						className="
							text-[42px]
							max-lg:text-[36px]
							max-md:text-[32px]
							max-sm:text-[28px]
						"
					>
						Quality. Safety. Trust.
					</h2>

					<p className="max-sm:text-sm">
						We partner with trusted manufacturers and laboratories to ensure every product meets the highest
						standards of quality and safety.
					</p>
				</div>

				<div
					className="
						beauty-commitment__grid
						grid
						grid-cols-4
						max-lg:grid-cols-2
						max-sm:grid-cols-1
					"
				>
					{commitments.map((item) => {
						const Icon = item.icon;

						return (
							<div key={item.title} className="beauty-commitment__item">
								<div className="beauty-commitment__icon">
									<Icon size={34} strokeWidth={1.6} />
								</div>

								<h3>{item.title}</h3>

								<p>{item.description}</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}

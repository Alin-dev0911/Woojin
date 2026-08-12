import { ShieldCheck, Stethoscope, BadgeCheck, Globe2 } from "lucide-react";

import "./MedicalCommitment.css";

const commitments = [
	{
		icon: ShieldCheck,
		title: "Certified Quality",
		description: "Medical products sourced from trusted and verified partners.",
	},
	{
		icon: Stethoscope,
		title: "Professional Solutions",
		description: "Healthcare solutions designed for practical and professional use.",
	},
	{
		icon: BadgeCheck,
		title: "Reliable Standards",
		description: "Strict standards help ensure safety, consistency, and reliability.",
	},
	{
		icon: Globe2,
		title: "Global Partnership",
		description: "Connecting Korean medical expertise with international markets.",
	},
];

export default function MedicalCommitment() {
	return (
		<section className="medical-commitment">
			<div
				className="
					medical-commitment__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div className="medical-commitment__heading">
					<span>OUR COMMITMENT</span>

					<h2
						className="
							text-[42px]
							max-lg:text-[36px]
							max-md:text-[32px]
							max-sm:text-[28px]
						"
					>
						Professional. Reliable. Trusted.
					</h2>

					<p>
						We provide medical solutions built around quality, safety, and trusted international
						partnerships.
					</p>
				</div>

				<div
					className="
						medical-commitment__grid
						grid
						grid-cols-4
						max-lg:grid-cols-2
						max-sm:grid-cols-1
					"
				>
					{commitments.map((item) => {
						const Icon = item.icon;

						return (
							<div key={item.title} className="medical-commitment__item">
								<Icon size={34} strokeWidth={1.6} />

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

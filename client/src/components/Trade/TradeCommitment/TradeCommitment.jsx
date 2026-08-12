import { Globe, Briefcase, Handshake, User } from "lucide-react";

import "./TradeCommitment.css";

const commitments = [
	{
		icon: Globe,
		title: "Market Expertise",
		description: "Deep understanding of Korean products, manufacturers, and business environments.",
	},
	{
		icon: Briefcase,
		title: "Professional Solutions",
		description: "Healthcare solutions designed for practical and professional use.",
	},
	{
		icon: Handshake,
		title: "Reliable Coordination",
		description: "Clear communication and professional coordination throughout the trade process.",
	},
	{
		icon: User,
		title: "Long-Term Partnership",
		description: "We focus on building sustainable relationships rather than one-time transactions.",
	},
];

export default function TradeCommitment() {
	return (
		<section className="trade-commitment">
			<div
				className="
					trade-commitment__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div className="trade-commitment__heading">
					<span>WHY WOOJIN GLOBAL</span>

					<h2
						className="
							text-[42px]
							max-lg:text-[36px]
							max-md:text-[32px]
							max-sm:text-[28px]
						"
					>
						A Reliable Partner for Business
					</h2>

					<p>
						Based in Korea and connected to international markets, WooJin Global creates bridges between
						manufacturers, brands, distributors, and buyers around the world.
					</p>
				</div>

				<div
					className="
						trade-commitment__grid
						grid
						grid-cols-4
						max-lg:grid-cols-2
						max-sm:grid-cols-1
					"
				>
					{commitments.map((item) => {
						const Icon = item.icon;

						return (
							<div key={item.title} className="trade-commitment__item">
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

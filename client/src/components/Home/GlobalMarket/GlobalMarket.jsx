import { Link } from "react-router-dom";
import globalMarketBg from "../../../assets/images/global-market-bg.png";
import logoGold from "/logo.png";
import "./GlobalMarket.css";

export default function GlobalMarket() {
	return (
		<section
			className="
				global-market
				min-h-[560px]
				md:min-h-[620px]
				lg:min-h-[720px]
			"
		>
			<img src={globalMarketBg} alt="" aria-hidden="true" className="global-market-background" />

			<div className="global-market-overlay" />

			<div
				className="
					global-market-content
					px-5 py-16
					sm:px-8
					md:px-12
					lg:px-16
				"
			>
				<img
					src={logoGold}
					alt="Woojin Global"
					className="
						global-market-logo
						w-[76px]
						md:w-[92px]
						lg:w-[108px]
					"
				/>


				<h2
					className="
						global-market-title
						text-[32px]
						sm:text-[40px]
						md:text-[52px]
						lg:text-[64px]
					"
				>
					Bridging Korea
					<br />
					to Global Markets
				</h2>

				<div className="global-market-divider">
					<span />
				</div>

				<p
					className="
						global-market-description
						text-sm
						md:text-base
						lg:text-[17px]
					"
				>
					Woojin Global bridges Korean beauty, healthcare, and trade industries with global markets. Through
					trusted partnerships, strategic sourcing, and end-to-end business solutions, we help brands expand
					internationally with confidence and efficiency.
				</p>

				<Link to="/about" className="global-market-button">
					Learn More
				</Link>
			</div>
		</section>
	);
}

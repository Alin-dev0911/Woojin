import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./TradeCTA.css";

export default function TradeCTA() {
	return (
		<section className="trade-cta">
			<div
				className="
					trade-cta__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div
					className="
						trade-cta__inner
						max-lg:flex-col
						max-lg:items-start
						max-lg:gap-8
					"
				>
					<div className="trade-cta__content">
						<span>LET'S WORK TOGETHER</span>

						<h2
							className="
								text-[46px]
								max-xl:text-[42px]
								max-lg:text-[36px]
								max-md:text-[32px]
								max-sm:text-[28px]
							"
						>
							Looking for reliable
							<br className="max-md:hidden" />
							Trade solutions?
						</h2>

						<p>
							WooJin Global connects partners with trusted Korean trade products, healthcare solutions,
							and professional services.
						</p>
					</div>

					<Link to="/contact" className="trade-cta__button">
						Contact Us
						<ArrowRight size={18} />
					</Link>
				</div>
			</div>
		</section>
	);
}

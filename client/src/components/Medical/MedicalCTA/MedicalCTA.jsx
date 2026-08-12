import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./MedicalCTA.css";

export default function MedicalCTA() {
	return (
		<section className="medical-cta">
			<div
				className="
					medical-cta__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div
					className="
						medical-cta__inner
						max-lg:flex-col
						max-lg:items-start
						max-lg:gap-8
					"
				>
					<div className="medical-cta__content">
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
							medical solutions?
						</h2>

						<p>
							WooJin Global connects partners with trusted Korean medical products, healthcare solutions,
							and professional services.
						</p>
					</div>

					<Link to="/contact" className="medical-cta__button">
						Contact Us
						<ArrowRight size={18} />
					</Link>
				</div>
			</div>
		</section>
	);
}

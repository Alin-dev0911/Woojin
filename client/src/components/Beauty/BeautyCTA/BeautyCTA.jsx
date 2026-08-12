import { ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";

import "./BeautyCTA.css";

export default function BeautyCTA() {
	return (
		<section className="beauty-cta">
			<div
				className="
					beauty-cta__container
					max-xl:px-8
					max-lg:px-6
					max-md:px-5
					max-sm:px-4
				"
			>
				<div
					className="
						beauty-cta__inner
						max-lg:flex-col
						max-lg:items-start
						max-lg:gap-8
					"
				>
					<div className="beauty-cta__content">
						<span className="beauty-cta__eyebrow">LET'S WORK TOGETHER</span>

						<h2
							className="
								text-[46px]
								max-xl:text-[42px]
								max-lg:text-[36px]
								max-md:text-[32px]
								max-sm:text-[28px]
							"
						>
							Looking for the right
							<br className="max-md:hidden" />
							beauty products for your market?
						</h2>

						<p
							className="
								max-w-[640px]
								max-md:max-w-full
								max-sm:text-sm
							"
						>
							WooJin Global helps partners discover reliable beauty products, build the right product
							portfolio, and connect with trusted Korean brands and manufacturers.
						</p>
					</div>

					<Link
						to="/contact"
						className="
							beauty-cta__button
							max-sm:w-full
							max-sm:max-w-[260px]
						"
					>
						<span>Contact Us</span>

						<ArrowRight size={18} />
					</Link>
				</div>
			</div>
		</section>
	);
}
